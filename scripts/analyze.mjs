// Usage: node scripts/analyze.mjs  -> reports/events.json, reports/REPORT.md
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { analyze } from '../src/analyze.js';
import { retentionStatus, describe as describeRetention } from '../src/retention.js';

const base = join(import.meta.dirname, '..');
const dir = join(base, 'data', 'observations');
const obs = [];
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.jsonl')).sort())
  for (const line of (await readFile(join(dir, f), 'utf8')).split('\n')) if (line.trim()) obs.push({ ...JSON.parse(line), file: `data/observations/${f}` });
const nodeObs = obs.filter((o) => o.node !== 'network-directory');
const res = analyze(nodeObs);
const where = Object.fromEntries(obs.map((o) => [o.id, o.file]));
for (const e of res.events) e.evidenceFiles = [...new Set(e.evidence.map((id) => where[id]))];
await mkdir(join(base, 'reports'), { recursive: true });
const days = [...new Set(obs.map((o) => o.observedAt.slice(0, 10)))];
const drift = res.events.filter((e) => e.type === 'config-drift');
const openOutages = res.events.filter((e) => e.type === 'outage' && !e.end);
const latestAt = obs.map((o) => o.observedAt).sort().at(-1);
const nodeIds = [...new Set(nodeObs.map((o) => o.node))].sort();
const md = [`# RelayWatch report`, ``,
  `Generated ${new Date().toISOString()} from ${obs.length} raw observations over ${days.length} day(s) (${days[0]} → ${days.at(-1)}). Observers: ${[...new Set(obs.map((o) => o.observer))].join(', ')}.`, ``,
  `## Summary (latest snapshot, ${latestAt})`, ``];
if (drift.length) for (const e of drift) {
  const others = nodeIds.filter((n) => !e.outliers.includes(n));
  md.push(`- **Config drift:** ${e.outliers.map((n) => `${n} advertises \`${e.field} = ${JSON.stringify(e.values[n])}\``).join('; ')}, while ${others.join(', ')} advertise \`${JSON.stringify(e.majority)}\`. This is what each node's \`/v1/info\` states; whether a node actually applies it is checked by the retention test below.`);
}
else md.push('- **Config drift:** none — all nodes advertise the same shared settings.');
md.push(openOutages.length ? `- **Ongoing outages:** ${openOutages.map((e) => `${e.node}:${e.port} since ${e.start} (from ${e.observer})`).join('; ')}.` : '- **Ongoing outages:** none.');
let retention = null;
try {
  const start = JSON.parse(await readFile(join(base, 'data', 'retention', 'start.json'), 'utf8'));
  const checks = (await readFile(join(base, 'data', 'retention', 'checks.jsonl'), 'utf8').catch(() => '')).split('\n').filter(Boolean).map((l) => JSON.parse(l));
  retention = { startedAt: start.startedAt, nodes: retentionStatus(start, checks) };
} catch {}
if (retention) {
  md.push(`- **Retention test** (started ${retention.startedAt}; one test message per node, inbox listed every 3 h without marking read; data in \`data/retention/\`):`);
  for (const s of retention.nodes) md.push(`  - ${describeRetention(s)}`);
}
md.push(`- **Events in full history:** ${res.events.length} (details below).`, ``,
  `## How to read this`, ``,
  `- Each check is one line in \`data/observations/YYYY-MM-DD.jsonl\`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.`,
  `- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for \`"id":"<id>"\` to see the raw response it came from.`,
  `- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.`, ``,
  `## Events`, ``);
if (!res.events.length) md.push('None.');
for (const e of res.events) {
  if (e.type === 'config-drift') md.push(`- **Config drift** · \`${e.field}\` · majority ${JSON.stringify(e.majority)}, outliers: ${e.outliers.map((n) => `${n} = ${JSON.stringify(e.values[n])}`).join(', ')} · seen ${e.at} · evidence ${e.evidence.join(', ')}`);
  if (e.type === 'config-change') md.push(`- **Config change** · ${e.node} · between ${e.previousAt} and ${e.at}: ${e.changes.map((c) => `\`${c.field}\` ${c.change} ${c.before ?? ''} → ${c.after ?? ''}`).join('; ')} · evidence ${e.evidence.join(', ')}`);
  if (e.type === 'outage') md.push(`- **Outage** · ${e.node}:${e.port} from ${e.observer} · ${e.start} → ${e.end ?? 'ongoing'} · last error ${e.reason} · evidence ${e.evidence.join(', ')}`);
}
md.push('', '## Availability (all observers combined)', '', '| Endpoint | Checks | Up | Availability | p50 s | p95 s |', '|---|---|---|---|---|---|');
for (const [k, s] of Object.entries(res.nodes).sort()) md.push(`| ${k} | ${s.checks} | ${s.up} | ${(s.availability * 100).toFixed(1)}% | ${s.p50 ?? '-'} | ${s.p95 ?? '-'} |`);
md.push('', '## Measurement limits', '', '- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.', '- Response times include the observer\'s own network path.', '- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.');
if (res.warnings.length) md.push('', `## Warnings`, '', ...res.warnings.map((w) => `- ${w.type} · ${w.id}`));
await writeFile(join(base, 'reports', 'events.json'), JSON.stringify({ generatedAt: new Date().toISOString(), observations: obs.length, days: days.length, retention, ...res }, null, 1));
await writeFile(join(base, 'reports', 'REPORT.md'), md.join('\n') + '\n');
console.log(`${obs.length} observations, ${res.events.length} events, ${res.warnings.length} warnings`);
for (const e of res.events) console.log(' -', e.type, e.field || e.node || '', e.outliers ? 'outliers=' + e.outliers.join(',') : '');
