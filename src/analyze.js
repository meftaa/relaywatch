// Pure analysis over stored observations. Every event lists the observation ids
// it is based on, so each alert can be traced to a raw response.
import { parseInfo, diff, isPerNode } from './normalize.js';

export const DEFAULTS = { failuresToOpen: 2, successesToClose: 1, maxSkewMs: 120000 };

/**
 * observations: [{ id, observedAt, observer, node, port, url, ok, http, seconds, error, body }]
 * Returns { events, nodes, warnings }.
 */
export function analyze(observations, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const events = [], warnings = [];
  const seen = new Set();
  const obs = [];
  for (const x of observations) {
    if (seen.has(x.id)) { warnings.push({ type: 'duplicate-observation', id: x.id }); continue; }
    seen.add(x.id); obs.push(x);
  }
  obs.sort((a, b) => a.observedAt.localeCompare(b.observedAt) || a.id.localeCompare(b.id));

  // 1. availability incidents, per node+port, per observer (never mix vantage points)
  const streams = new Map();
  for (const x of obs) {
    const key = `${x.observer}|${x.node}:${x.port}`;
    if (!streams.has(key)) streams.set(key, []);
    streams.get(key).push(x);
  }
  for (const [key, list] of streams) {
    let fails = [], open = null, okRun = [];
    let last = null;
    for (const x of list) {
      last = x.observedAt;
      const served = Date.parse(x.headers?.date || '');
      if (!Number.isNaN(served) && Math.abs(served - Date.parse(x.observedAt)) > o.maxSkewMs)
        warnings.push({ type: 'clock-skew', id: x.id, stream: key, seconds: Math.round((Date.parse(x.observedAt) - served) / 1000) });
      const up = x.ok && x.http === 200 && parseInfo(x.body).ok;
      if (!up) {
        okRun = [];
        fails.push(x);
        if (!open && fails.length >= o.failuresToOpen) {
          open = { type: 'outage', stream: key, node: x.node, port: x.port, observer: x.observer, start: fails[0].observedAt, end: null,
            reason: fails.map((f) => f.error || `http ${f.http}` || 'invalid body').at(-1), evidence: fails.map((f) => f.id) };
          events.push(open);
        } else if (open) open.evidence.push(x.id);
      } else {
        fails = [];
        if (open) {
          okRun.push(x);
          if (okRun.length >= o.successesToClose) { open.end = x.observedAt; open.evidence.push(x.id); open = null; okRun = []; }
        }
      }
    }
  }

  // 2. config changes over time, per node (port 4246 is the canonical endpoint)
  const byNode = new Map();
  for (const x of obs) {
    if (x.port !== 4246 || !x.ok) continue;
    const p = parseInfo(x.body);
    if (!p.ok) continue;
    if (!byNode.has(x.node)) byNode.set(x.node, []);
    byNode.get(x.node).push({ x, p });
  }
  const latest = {};
  for (const [node, list] of byNode) {
    for (let i = 1; i < list.length; i++) {
      const a = list[i - 1], b = list[i];
      if (a.p.configHash === b.p.configHash) continue;
      events.push({ type: 'config-change', node, at: b.x.observedAt, previousAt: a.x.observedAt,
        changes: diff(a.p.config, b.p.config), evidence: [a.x.id, b.x.id] });
    }
    latest[node] = list.at(-1);
  }

  // 3. cross-node drift at the latest snapshot: shared fields that are not identical everywhere
  const nodes = Object.keys(latest).sort();
  if (nodes.length >= 2) {
    const fields = new Set(nodes.flatMap((n) => Object.keys(latest[n].p.config)).filter((k) => !isPerNode(k)));
    for (const f of [...fields].sort()) {
      const values = Object.fromEntries(nodes.map((n) => [n, f in latest[n].p.config ? latest[n].p.config[f] : '(absent)']));
      const distinct = new Set(Object.values(values).map((v) => JSON.stringify(v)));
      if (distinct.size > 1) {
        const counts = {};
        for (const v of Object.values(values)) counts[JSON.stringify(v)] = (counts[JSON.stringify(v)] || 0) + 1;
        const majority = JSON.parse(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
        events.push({ type: 'config-drift', field: f, values, majority,
          outliers: nodes.filter((n) => JSON.stringify(values[n]) !== JSON.stringify(majority)),
          at: nodes.map((n) => latest[n].x.observedAt).sort().at(-1), evidence: nodes.map((n) => latest[n].x.id) });
      }
    }
  }

  // per-node summary
  const summary = {};
  for (const x of obs) {
    const s = (summary[`${x.node}:${x.port}`] ||= { checks: 0, up: 0, seconds: [] });
    s.checks++;
    if (x.ok && x.http === 200 && parseInfo(x.body).ok) { s.up++; if (typeof x.seconds === 'number') s.seconds.push(x.seconds); }
  }
  for (const s of Object.values(summary)) {
    const t = s.seconds.sort((a, b) => a - b);
    s.availability = s.checks ? s.up / s.checks : null;
    s.p50 = t.length ? t[Math.floor(t.length / 2)] : null;
    s.p95 = t.length ? t[Math.min(t.length - 1, Math.floor(t.length * 0.95))] : null;
    delete s.seconds;
  }
  return { events, nodes: summary, warnings };
}
