// Usage: node scripts/analyze.mjs  -> reports/events.json, reports/REPORT.md
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { analyze } from '../src/analyze.js';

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
await writeFile(join(base, 'reports', 'events.json'), JSON.stringify({ generatedAt: new Date().toISOString(), observations: obs.length, days: days.length, ...res }, null, 1));
const md = [`# RelayWatch report`, ``, `Generated ${new Date().toISOString()} from ${obs.length} raw observations over ${days.length} day(s) (${days[0]} → ${days.at(-1)}). Observers: ${[...new Set(obs.map((o) => o.observer))].join(', ')}.`, ``,
  `Every event below lists the ids of the raw observations it is based on; the full responses are in the listed files.`, ``, `## Events`, ``];
if (!res.events.length) md.push('None.');
for (const e of res.events) {
  if (e.type === 'config-drift') md.push(`- **Config drift** · \`${e.field}\` · majority ${JSON.stringify(e.majority)}, outliers: ${e.outliers.map((n) => `${n} = ${JSON.stringify(e.values[n])}`).join(', ')} · seen ${e.at} · evidence ${e.evidence.join(', ')}`);
  if (e.type === 'config-change') md.push(`- **Config change** · ${e.node} · between ${e.previousAt} and ${e.at}: ${e.changes.map((c) => `\`${c.field}\` ${c.change} ${c.before ?? ''} → ${c.after ?? ''}`).join('; ')} · evidence ${e.evidence.join(', ')}`);
  if (e.type === 'outage') md.push(`- **Outage** · ${e.node}:${e.port} from ${e.observer} · ${e.start} → ${e.end ?? 'ongoing'} · last error ${e.reason} · evidence ${e.evidence.join(', ')}`);
}
md.push('', '## Availability (this observer only)', '', '| Endpoint | Checks | Up | Availability | p50 s | p95 s |', '|---|---|---|---|---|---|');
for (const [k, s] of Object.entries(res.nodes).sort()) md.push(`| ${k} | ${s.checks} | ${s.up} | ${(s.availability * 100).toFixed(1)}% | ${s.p50 ?? '-'} | ${s.p95 ?? '-'} |`);
md.push('', '## Measurement limits', '', '- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.', '- Response times include the observer\'s own network path.', '- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.');
if (res.warnings.length) md.push('', `## Warnings`, '', ...res.warnings.map((w) => `- ${w.type} · ${w.id}`));
await writeFile(join(base, 'reports', 'REPORT.md'), md.join('\n') + '\n');
console.log(`${obs.length} observations, ${res.events.length} events, ${res.warnings.length} warnings`);
for (const e of res.events) console.log(' -', e.type, e.field || e.node || '', e.outliers ? 'outliers=' + e.outliers.join(',') : '');
