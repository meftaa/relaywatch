// One-off: turns the manual 2026-12-11 evidence files into observations (observer "manual-pc").
import { readdir, readFile, appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { sha256 } from '../src/normalize.js';
const base = join(import.meta.dirname, '..');
const dir = join(base, 'evidence', '2026-12-11');
await mkdir(join(base, 'data', 'observations'), { recursive: true });
const out = [];
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.json')).sort()) {
  const r = JSON.parse(await readFile(join(dir, f), 'utf8'));
  const node = f.split('-')[0];
  const rec = { observedAt: new Date(r.observedAt).toISOString(), observer: 'manual-pc', node, port: 4246, url: r.url, ok: r.http > 0, http: r.http, seconds: r.seconds, error: null,
    headers: Object.fromEntries(r.headers.map((h) => [h.split(':')[0].toLowerCase(), h.split(':').slice(1).join(':').trim()])), body: r.body, bodySha256: r.bodySha256, source: `evidence/2026-12-11/${f}` };
  if (sha256(rec.body) !== r.bodySha256) throw new Error(`hash mismatch in ${f}`);
  rec.id = sha256(`${rec.observer}|${rec.url}|${rec.observedAt}|${rec.bodySha256}`).slice(0, 24);
  out.push(rec);
}
await appendFile(join(base, 'data', 'observations', '2026-12-11.jsonl'), out.map((r) => JSON.stringify(r)).join('\n') + '\n');
console.log(`imported ${out.length} evidence records (hashes verified)`);
