# Decisions

1. **Build RelayWatch first** (brief default, confirmed by evidence). TapeRelay's `api/network` is a current snapshot only — no history, config, or incident record (checked 2026-12-11). The drift finding on day one shows the gap is real, not hypothetical.
2. **`/v1/info` on both ports.** 4246 is canonical for config history; 443 is checked too because browsers and firewalls use it.
3. **Outage needs 2 consecutive failures** from one observer. One failed check from one laptop is not an incident.
4. **Per-node fields excluded from drift.** Operators, server names and payment IDs are supposed to differ. `mirrors` is per-node too (only relay1 has it) — listed as a known difference, revisit if it matters.
5. **Git as the database** for the MVP. Append-only JSONL is diffable and auditable by anyone; move to SQLite only if volume demands it.
6. **No dependencies.** Node built-ins only (`fetch`, `crypto`, `node:test`).
7. **Not done without approval:** creating/pushing a GitHub repo, enabling the scheduled workflow, posting the finding publicly or reporting it to TapeRelay.
