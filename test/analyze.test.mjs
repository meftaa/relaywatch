import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyze } from '../src/analyze.js';
import { parseInfo, diff, flatten } from '../src/normalize.js';
import { observe } from '../src/collect.js';

const info = (n, over = {}) => JSON.stringify({
  protocol: 'taperelay', versions: ['1'], servers: [`relay${n}.taperelay.com:4246`], operator: { name: `TapeRelay_${n}`, ids: { 'eip155:196': String(n) } },
  quota: { storageBytes: 5368709120 }, retention: { afterLastReferenceDays: 30, inboxDays: 30, uploadDays: 30 }, acceptsEncrypted: true, features: ['push', 'self-id'], ...over,
});
let seq = 0;
const ob = (node, t, body, extra = {}) => ({ id: `o${++seq}`, observedAt: t, observer: 'test', node, port: 4246, url: `https://${node}/v1/info`, ok: true, http: 200, seconds: 0.3, error: null, body, ...extra });
const round = (t, overrides = {}) => [1, 2, 3, 4, 5].map((n) => ob(`relay${n}`, t, info(n, overrides[n] || {})));

test('identical shared config on all nodes: no drift, no events', () => {
  const r = analyze(round('2026-12-11T00:00:00Z'));
  assert.deepEqual(r.events, []);
});
test('per-node fields (operator, servers) never count as drift', () => {
  const r = analyze(round('2026-12-11T00:00:00Z'));
  assert.equal(r.events.filter((e) => e.type === 'config-drift').length, 0);
});
test('one node advertising a different inboxDays is reported as drift with the outlier and evidence', () => {
  const r = analyze(round('2026-12-11T10:21:29Z', { 1: { retention: { afterLastReferenceDays: 30, inboxDays: 3, uploadDays: 30 } } }));
  const d = r.events.find((e) => e.type === 'config-drift' && e.field === 'retention.inboxDays');
  assert.ok(d);
  assert.deepEqual(d.outliers, ['relay1']);
  assert.equal(d.majority, 30);
  assert.equal(d.evidence.length, 5);
});
test('a field missing on one node is drift ("absent")', () => {
  const r = analyze(round('2026-12-11T00:00:00Z', { 2: { retention: { afterLastReferenceDays: 30, uploadDays: 30 } } }));
  const d = r.events.find((e) => e.field === 'retention.inboxDays');
  assert.equal(d.values.relay2, '(absent)');
  assert.deepEqual(d.outliers, ['relay2']);
});
test('config change over time is a dated event with before/after', () => {
  const r = analyze([...round('2026-12-10T00:00:00Z'), ...round('2026-12-11T00:00:00Z', { 1: { retention: { afterLastReferenceDays: 30, inboxDays: 3, uploadDays: 30 } } })]);
  const c = r.events.find((e) => e.type === 'config-change');
  assert.equal(c.node, 'relay1');
  assert.deepEqual(c.changes, [{ field: 'retention.inboxDays', change: 'changed', before: 30, after: 3 }]);
  assert.equal(c.previousAt, '2026-12-10T00:00:00Z');
});
test('a single failed check does NOT open an outage (no false positive)', () => {
  const r = analyze([ob('relay3', 't1', info(3)), ob('relay3', 't2', '', { ok: false, http: 0, error: 'timeout' }), ob('relay3', 't3', info(3))]);
  assert.equal(r.events.filter((e) => e.type === 'outage').length, 0);
});
test('two consecutive failures open an outage; the next success closes it', () => {
  const r = analyze([ob('relay3', '2026-01-01T00', info(3)), ob('relay3', '2026-01-01T01', '', { ok: false, error: 'timeout' }), ob('relay3', '2026-01-01T02', '', { ok: false, error: 'ECONNREFUSED' }), ob('relay3', '2026-01-01T03', info(3))]);
  const o = r.events.find((e) => e.type === 'outage');
  assert.equal(o.start, '2026-01-01T01'); assert.equal(o.end, '2026-01-01T03'); assert.equal(o.reason, 'ECONNREFUSED');
  assert.equal(o.evidence.length, 3);
});
test('an ongoing outage stays open (end = null)', () => {
  const r = analyze([ob('relay4', 'a', '', { ok: false, error: 'timeout' }), ob('relay4', 'b', '', { ok: false, error: 'timeout' })]);
  assert.equal(r.events[0].end, null);
});
test('HTTP 500 and non-TapeRelay bodies count as failures', () => {
  const r = analyze([ob('relay2', 'a', 'oops', { http: 500 }), ob('relay2', 'b', '<html>maintenance</html>')]);
  assert.equal(r.events.filter((e) => e.type === 'outage').length, 1);
});
test('different observers are never merged into one outage', () => {
  const r = analyze([ob('relay5', 'a', '', { ok: false, error: 'x', observer: 'A' }), ob('relay5', 'b', '', { ok: false, error: 'x', observer: 'B' })]);
  assert.equal(r.events.length, 0);
});
test('duplicate observations are ignored and reported', () => {
  const x = ob('relay1', 'a', info(1));
  const r = analyze([x, { ...x }]);
  assert.equal(r.warnings[0].type, 'duplicate-observation');
  assert.equal(r.nodes['relay1:4246'].checks, 1);
});
test('observer clock skew vs the server Date header is flagged', () => {
  const ok = ob('relay1', '2026-12-11T10:00:00.000Z', info(1), { headers: { date: 'Fri, 11 Dec 2026 10:00:30 GMT' } });
  const skewed = ob('relay1', '2026-12-11T10:10:00.000Z', info(1), { headers: { date: 'Fri, 11 Dec 2026 10:00:00 GMT' } });
  const r = analyze([ok, skewed]);
  const w = r.warnings.filter((x) => x.type === 'clock-skew');
  assert.equal(w.length, 1); assert.equal(w[0].id, skewed.id); assert.equal(w[0].seconds, 600);
});
test('every event carries evidence ids that exist in the input', () => {
  const input = [...round('2026-12-10T00:00:00Z'), ...round('2026-12-11T00:00:00Z', { 1: { retention: { inboxDays: 3 } } })];
  const ids = new Set(input.map((x) => x.id));
  for (const e of analyze(input).events) for (const id of e.evidence) assert.ok(ids.has(id), `${e.type} -> ${id}`);
});
test('parseInfo never throws on junk', () => {
  for (const b of ['', 'null', '[]', '{"protocol":"other"}', '<html>']) assert.equal(parseInfo(b).ok, false);
});
test('diff reports added, removed, changed', () => {
  assert.deepEqual(diff(flatten({ a: 1, b: { c: 2 } }), flatten({ a: 1, b: { d: 3 } })), [{ field: 'b.c', change: 'removed', before: 2 }, { field: 'b.d', change: 'added', after: 3 }]);
});
test('observe(): timeout and network errors become observations, not crashes', async () => {
  const hang = () => new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error('aborted'), { name: 'AbortError' })), 5));
  const r = await observe({ url: 'https://x', node: 'relay1', port: 4246, observer: 't', fetchImpl: hang, timeoutMs: 1 });
  assert.equal(r.ok, false); assert.equal(r.error, 'timeout'); assert.ok(r.id);
  const refused = async () => { throw Object.assign(new Error('fetch failed'), { cause: { code: 'ECONNREFUSED' } }); };
  assert.equal((await observe({ url: 'https://x', node: 'relay1', port: 4246, observer: 't', fetchImpl: refused })).error, 'ECONNREFUSED');
});
test('observe(): oversized bodies are truncated and flagged', async () => {
  const big = async () => ({ status: 200, headers: new Map(), text: async () => 'x'.repeat(70000) });
  const r = await observe({ url: 'https://x', node: 'relay1', port: 4246, observer: 't', fetchImpl: big });
  assert.equal(r.body.length, 65536); assert.equal(r.truncated, true);
});
