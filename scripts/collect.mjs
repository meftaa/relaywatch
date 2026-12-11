// Usage: node scripts/collect.mjs   (env RELAYWATCH_OBSERVER names this vantage point)
// Appends raw observations to data/observations/YYYY-MM-DD.jsonl. Append-only: never rewrites history.
import { appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { collectRound } from '../src/collect.js';

const observer = process.env.RELAYWATCH_OBSERVER || 'local';
const root = join(import.meta.dirname, '..', 'data', 'observations');
await mkdir(root, { recursive: true });
const recs = await collectRound({ observer });
const file = join(root, recs[0].observedAt.slice(0, 10) + '.jsonl');
await appendFile(file, recs.map((r) => JSON.stringify(r)).join('\n') + '\n');
for (const r of recs) console.log(`${r.node}:${r.port}`.padEnd(24), r.ok ? `http ${r.http}` : `ERROR ${r.error}`, `${r.seconds}s`);
console.log(`appended ${recs.length} observations to ${file}`);
