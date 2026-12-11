# RelayWatch

Independent, evidence-first records for the five official TapeRelay nodes:
**history, config drift, and incidents** — the three things TapeRelay's own *Live network* view does not keep.

TapeRelay's `api/network` answers "is each node up right now?". RelayWatch answers:

- **What did each node advertise last Tuesday, and when did it change?** (config history)
- **Do the five "identically configured" nodes actually advertise the same settings?** (cross-node drift)
- **When was a node unreachable, for how long, and from where?** (incidents, per vantage point)

Every event names the raw observations it came from. No wallet, no keys, no transactions — it only makes public `GET` requests.

## First finding (2026-12-11)

`relay1` advertises `retention.inboxDays: 3`; `relay2`–`relay5` advertise `30`.
TapeRelay's own docs say the official nodes are configured identically and keep inbox messages up to 30 days.
Evidence: `evidence/2026-12-11/relay*-20261211T102206Z.json` (raw bodies + SHA-256), re-observed at 10:24 UTC in `data/observations/2026-12-11.jsonl`.
What this does **not** show: whether relay1 actually deletes inbox messages after 3 days. `/v1/info` is what a node *advertises*.

## Use

```
npm test                 # 17 tests, no network
npm run collect          # one round: 5 nodes × 2 ports + the network directory → data/observations/DAY.jsonl
npm run analyze          # → reports/REPORT.md, reports/events.json
```
Node 20+. No dependencies.

## How it decides

| Event | Rule |
|---|---|
| Outage | ≥2 consecutive failed checks from the **same** observer on the same node:port; closes on the next success. A failure is a network error, timeout (15 s), non-200, or a body that is not a TapeRelay `/v1/info`. |
| Config change | a node's flattened `/v1/info` differs from its previous observation; lists every field added / removed / changed. |
| Config drift | in the latest snapshot, a shared field differs between nodes. Per-node fields (`operator.*`, `servers`, `pricing.payments`, `mirrors`) are excluded. |

See `docs/ARCHITECTURE.md` and `docs/DECISIONS.md`.
