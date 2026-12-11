import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retentionStatus, describe } from '../src/retention.js';

const start = { startedAt: '2026-12-11T12:00:00Z', nodes: [
  { node: 'relay1', advertisedInboxDays: 3, sentAt: '2026-12-11T12:00:00Z' },
  { node: 'relay2', advertisedInboxDays: 30, sentAt: '2026-12-11T12:00:00Z' }] };
const c = (node, t, present, ok = true) => ({ node, observedAt: t, present, ok });

test('no checks: no-data, and says so', () => {
  const [s] = retentionStatus(start, []);
  assert.equal(s.state, 'no-data');
  assert.match(describe(s), /no successful check yet/);
});
test('message still there: present with age', () => {
  const [s] = retentionStatus(start, [c('relay1', '2026-12-12T12:00:00Z', true)]);
  assert.equal(s.state, 'present'); assert.equal(s.lastSeenAgeHours, 24);
});
test('deletion is bracketed between last seen and first absent', () => {
  const s = retentionStatus(start, [c('relay1', '2026-12-14T09:00:00Z', true), c('relay1', '2026-12-14T15:00:00Z', false), c('relay2', '2026-12-14T15:00:00Z', true)]);
  assert.equal(s[0].state, 'gone'); assert.equal(s[0].lastSeenAgeHours, 69); assert.equal(s[0].goneByAgeHours, 75);
  assert.match(describe(s[0]), /between 69 h and 75 h/);
  assert.equal(s[1].state, 'present');
});
test('failed checks never count as "gone"', () => {
  const [s] = retentionStatus(start, [c('relay1', '2026-12-12T00:00:00Z', true), c('relay1', '2026-12-15T00:00:00Z', false, false)]);
  assert.equal(s.state, 'present'); assert.equal(s.failedChecks, 1);
});
test('a message that reappears is flagged', () => {
  const [s] = retentionStatus(start, [c('relay1', '2026-12-12T00:00:00Z', false), c('relay1', '2026-12-12T03:00:00Z', true)]);
  assert.equal(s.reappeared, true);
});
