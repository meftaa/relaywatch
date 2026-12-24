# RelayWatch report

Generated 2026-12-24T21:00:46.394Z from 1534 raw observations over 14 day(s) (2026-12-11 → 2026-12-24). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-24T21:00:40.389Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 321.3 h old.
  - relay3 (advertises 30 days): test message still present at 321.3 h old.
  - relay4 (advertises 30 days): test message still present at 321.3 h old.
  - relay5 (advertises 30 days): test message still present at 321.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-24T21:00:40.386Z · evidence adfc6903d5d69d3fe99c5350, 15e9920a415f44b08fdc04a5, 520781a35664f792c07f0b8a, fc1fa1d91c52d44f4f5e3ae9, c0535e216ca8b45fed157d99

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 140 | 140 | 100.0% | 0.572 | 0.696 |
| relay1:443 | 139 | 139 | 100.0% | 0.543 | 0.655 |
| relay2:4246 | 140 | 140 | 100.0% | 0.745 | 0.826 |
| relay2:443 | 139 | 139 | 100.0% | 0.745 | 0.827 |
| relay3:4246 | 140 | 140 | 100.0% | 0.767 | 0.827 |
| relay3:443 | 139 | 139 | 100.0% | 0.768 | 0.832 |
| relay4:4246 | 140 | 140 | 100.0% | 0.867 | 0.944 |
| relay4:443 | 139 | 139 | 100.0% | 0.865 | 0.942 |
| relay5:4246 | 140 | 140 | 100.0% | 0.902 | 0.99 |
| relay5:443 | 139 | 139 | 100.0% | 0.903 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
