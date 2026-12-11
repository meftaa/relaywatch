// Retention test: does each node really keep inbox messages as long as it advertises?
//
//   node scripts/retention-probe.mjs start   one fresh inbox per node, one test message each.
//        Writes the PUBLIC record to data/retention/start.json and the inbox keys to
//        retention-keys.json (gitignored). Put that file's content in the repo secret RETENTION_KEYS.
//   node scripts/retention-probe.mjs check   (needs env RETENTION_KEYS) lists each inbox WITHOUT
//        marking anything read, and appends one line per node to data/retention/checks.jsonl.
//
// The test identities are throw-away: no funds, no wallet, used for nothing else. Keys are never printed.
import { readFile, writeFile, appendFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createIdentity, publishKey, sendOnce, listInbox } from '../src/relay.js';
import { NODES } from '../src/targets.js';

const base = join(import.meta.dirname, '..');
const dir = join(base, 'data', 'retention');
const cmd = process.argv[2];
const short = (a) => a.replace(/^key:0x(\w{6})\w+(\w{4})@/, 'key:0x$1…$2@');

if (cmd === 'start') {
  await mkdir(dir, { recursive: true });
  try { await readFile(join(dir, 'start.json')); console.error('data/retention/start.json exists: a test is already running.'); process.exit(1); } catch {}
  const startedAt = new Date().toISOString();
  const nodes = [], keys = {};
  for (const n of NODES) {
    const info = await (await fetch(`https://${n.host}:4246/v1/info`)).json();
    const owner = createIdentity(`${n.host}:4246`);
    await publishKey(owner);
    const marker = `relaywatch retention test ${n.id} ${startedAt}`;
    const sent = await sendOnce(owner.account, marker);
    const sentAt = new Date().toISOString();
    nodes.push({ node: n.id, account: owner.account, advertisedInboxDays: info.retention?.inboxDays ?? null, messageId: sent.id, marker, sentAt });
    keys[n.id] = owner;
    console.log(`${n.id}  inbox ${short(owner.account)}  message ${sent.id}  (advertises ${info.retention?.inboxDays} days)`);
  }
  await writeFile(join(dir, 'start.json'), JSON.stringify({ startedAt, nodes }, null, 1) + '\n');
  await writeFile(join(base, 'retention-keys.json'), JSON.stringify(keys), { mode: 0o600 });
  console.log('wrote data/retention/start.json (public) and retention-keys.json (SECRET, gitignored)');
} else if (cmd === 'check') {
  if (!process.env.RETENTION_KEYS) { console.log('RETENTION_KEYS not set: retention check skipped'); process.exit(0); }
  const keys = JSON.parse(process.env.RETENTION_KEYS);
  const start = JSON.parse(await readFile(join(dir, 'start.json'), 'utf8'));
  const observer = process.env.RELAYWATCH_OBSERVER || 'local';
  const lines = [];
  for (const n of start.nodes) {
    const rec = { observedAt: new Date().toISOString(), observer, node: n.node, messageId: n.messageId, ok: false, present: null, inboxItems: null, error: null };
    try {
      const items = await listInbox(keys[n.node]);
      rec.ok = true; rec.inboxItems = items.length;
      rec.present = items.some((i) => i.id === n.messageId || i.text === n.marker);
    } catch (e) { rec.error = String(e.code || e.message).slice(0, 80); }
    lines.push(rec);
    console.log(n.node.padEnd(8), rec.ok ? (rec.present ? 'present' : 'GONE') : `ERROR ${rec.error}`);
  }
  await appendFile(join(dir, 'checks.jsonl'), lines.map((l) => JSON.stringify(l)).join('\n') + '\n');
} else { console.error('usage: retention-probe.mjs start|check'); process.exit(2); }
