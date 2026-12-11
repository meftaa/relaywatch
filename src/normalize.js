// Pure functions: raw /v1/info JSON -> flat, comparable config.
import { createHash } from 'node:crypto';
import { PER_NODE_FIELDS } from './targets.js';

export const sha256 = (s) => createHash('sha256').update(s).digest('hex');

/** Flatten nested objects to dotted keys. Arrays are kept whole (JSON-encoded) so order changes count as changes. */
export function flatten(obj, prefix = '', out = {}) {
  for (const [k, v] of Object.entries(obj ?? {})) {
    const key = prefix + k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key + '.', out);
    else out[key] = Array.isArray(v) ? JSON.stringify(v) : v;
  }
  return out;
}
export const isPerNode = (key) => PER_NODE_FIELDS.some((re) => re.test(key));

/** Parse a raw body. Never throws: returns { ok, config, configHash } or { ok:false, reason }. */
export function parseInfo(body) {
  let j;
  try { j = JSON.parse(body); } catch { return { ok: false, reason: 'not-json' }; }
  if (!j || typeof j !== 'object' || Array.isArray(j)) return { ok: false, reason: 'not-object' };
  if (j.protocol !== 'taperelay') return { ok: false, reason: 'not-taperelay' };
  const config = flatten(j);
  const shared = Object.fromEntries(Object.entries(config).filter(([k]) => !isPerNode(k)).sort(([a], [b]) => a.localeCompare(b)));
  return { ok: true, config, sharedHash: sha256(JSON.stringify(shared)), configHash: sha256(JSON.stringify(Object.entries(config).sort(([a], [b]) => a.localeCompare(b)))) };
}

/** Key-by-key difference between two flat configs. */
export function diff(a, b) {
  const out = [];
  for (const k of [...new Set([...Object.keys(a), ...Object.keys(b)])].sort()) {
    if (!(k in a)) out.push({ field: k, change: 'added', after: b[k] });
    else if (!(k in b)) out.push({ field: k, change: 'removed', before: a[k] });
    else if (a[k] !== b[k]) out.push({ field: k, change: 'changed', before: a[k], after: b[k] });
  }
  return out;
}
