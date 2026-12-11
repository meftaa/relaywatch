// Pure: summarise the retention test from its public start record and its checks.
// start:  { startedAt, nodes: [{ node, account, advertisedInboxDays, messageId, marker, sentAt }] }
// checks: [{ observedAt, node, ok, present, error }]
export function retentionStatus(start, checks) {
  const H = 3600e3;
  return start.nodes.map((n) => {
    const mine = checks.filter((c) => c.node === n.node).sort((a, b) => a.observedAt.localeCompare(b.observedAt));
    const good = mine.filter((c) => c.ok);
    const lastPresent = good.filter((c) => c.present).at(-1) || null;
    const firstAbsent = good.find((c) => !c.present && (!lastPresent || c.observedAt > lastPresent.observedAt)) || null;
    const latest = good.at(-1) || null;
    const ageH = (t) => (Date.parse(t) - Date.parse(n.sentAt)) / H;
    let state = 'no-data';
    if (latest) state = latest.present ? 'present' : 'gone';
    // a message that reappears after being absent is reported, not hidden
    const reappeared = good.some((c, i) => c.present && good.slice(0, i).some((x) => !x.present));
    return {
      node: n.node, advertisedInboxDays: n.advertisedInboxDays, sentAt: n.sentAt, state,
      checks: mine.length, failedChecks: mine.length - good.length,
      lastSeenAgeHours: lastPresent ? +ageH(lastPresent.observedAt).toFixed(1) : null,
      goneByAgeHours: state === 'gone' && firstAbsent ? +ageH(firstAbsent.observedAt).toFixed(1) : null,
      reappeared,
    };
  });
}
/** One plain sentence per node, for the report. Never claims more than the checks show. */
export function describe(s) {
  const adv = `advertises ${s.advertisedInboxDays} days`;
  if (s.state === 'no-data') return `${s.node} (${adv}): no successful check yet.`;
  if (s.state === 'present') return `${s.node} (${adv}): test message still present at ${s.lastSeenAgeHours} h old.`;
  const window = s.lastSeenAgeHours == null ? `before ${s.goneByAgeHours} h` : `between ${s.lastSeenAgeHours} h and ${s.goneByAgeHours} h`;
  return `${s.node} (${adv}): test message gone ${window} after sending${s.reappeared ? ' (it was absent once and reappeared — inconsistent)' : ''}.`;
}
