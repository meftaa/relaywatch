# RelayWatch report

Generated 2026-12-13T03:00:44.524Z from 126 raw observations over 3 day(s) (2026-12-11 → 2026-12-13). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-13T03:00:36.000Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 39.3 h old.
  - relay2 (advertises 30 days): test message still present at 39.3 h old.
  - relay3 (advertises 30 days): test message still present at 39.3 h old.
  - relay4 (advertises 30 days): test message still present at 39.3 h old.
  - relay5 (advertises 30 days): test message still present at 39.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-13T03:00:35.999Z · evidence 0e6c97a707a8b2ab5a1d9f06, 1ee21dd01040abce74507876, 2fe4d9294fa12927d8637736, a01d4dbec4e6434d5dda4c3a, 36c05560f7a91beb77615cd9

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 12 | 12 | 100.0% | 0.563 | 0.66 |
| relay1:443 | 11 | 11 | 100.0% | 0.524 | 0.638 |
| relay2:4246 | 12 | 12 | 100.0% | 0.7 | 0.869 |
| relay2:443 | 11 | 11 | 100.0% | 0.707 | 0.827 |
| relay3:4246 | 12 | 12 | 100.0% | 0.741 | 0.821 |
| relay3:443 | 11 | 11 | 100.0% | 0.741 | 0.816 |
| relay4:4246 | 12 | 12 | 100.0% | 0.828 | 0.953 |
| relay4:443 | 11 | 11 | 100.0% | 0.823 | 0.949 |
| relay5:4246 | 12 | 12 | 100.0% | 0.883 | 1.029 |
| relay5:443 | 11 | 11 | 100.0% | 0.862 | 1.025 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
