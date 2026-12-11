// One collection round: query every node on every port plus the network's own
// directory, and return raw observations. Network errors become observations too.
import { sha256 } from './normalize.js';
import { NODES, PORTS, NETWORK_URL } from './targets.js';

const MAX_BODY = 65536;
const KEEP_HEADERS = ['date', 'server', 'content-type', 'cache-control', 'etag', 'last-modified', 'access-control-allow-origin'];

export async function observe({ url, node, port, observer, fetchImpl = fetch, now = () => new Date(), timeoutMs = 15000 }) {
  const observedAt = now().toISOString();
  const started = performance.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const rec = { observedAt, observer, node, port, url, ok: false, http: 0, seconds: null, error: null, headers: {}, body: '' };
  try {
    const res = await fetchImpl(url, { signal: ctrl.signal, headers: { 'user-agent': 'RelayWatch/0.1 (+independent read-only monitor)' }, redirect: 'manual' });
    rec.http = res.status;
    for (const h of KEEP_HEADERS) { const v = res.headers?.get?.(h); if (v) rec.headers[h] = v; }
    const text = await res.text();
    rec.body = text.slice(0, MAX_BODY);
    rec.truncated = text.length > MAX_BODY;
    rec.ok = true;
  } catch (e) {
    rec.error = e.name === 'AbortError' ? 'timeout' : String(e.cause?.code || e.message || e.name).slice(0, 80);
  } finally {
    clearTimeout(timer);
    rec.seconds = Math.round(performance.now() - started) / 1000;
  }
  rec.bodySha256 = sha256(rec.body);
  rec.id = sha256(`${observer}|${url}|${observedAt}|${rec.bodySha256}`).slice(0, 24);
  return rec;
}

export async function collectRound({ observer, fetchImpl, now } = {}) {
  const jobs = [];
  for (const n of NODES) for (const port of PORTS)
    jobs.push(observe({ url: `https://${n.host}:${port}/v1/info`, node: n.id, port, observer, fetchImpl, now }));
  jobs.push(observe({ url: NETWORK_URL, node: 'network-directory', port: 443, observer, fetchImpl, now }));
  return Promise.all(jobs);
}
