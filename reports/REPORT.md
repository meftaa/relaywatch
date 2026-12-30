# RelayWatch report

Generated 2026-12-30T06:18:17.392Z from 2194 raw observations over 20 day(s) (2026-12-11 → 2026-12-30). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-30T06:18:10.936Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 450.6 h old.
  - relay3 (advertises 30 days): test message still present at 450.6 h old.
  - relay4 (advertises 30 days): test message still present at 450.6 h old.
  - relay5 (advertises 30 days): test message still present at 450.6 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-30T06:18:10.934Z · evidence 3966290b683a16c0bc6a2d14, a6d15f419e5cab65b0dee63b, f43932643163714653f624c3, 3d4f5da294da4a8515b96d44, 70e8c7f89904ab9e880987cd

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 200 | 200 | 100.0% | 0.571 | 0.711 |
| relay1:443 | 199 | 199 | 100.0% | 0.541 | 0.659 |
| relay2:4246 | 200 | 200 | 100.0% | 0.741 | 0.822 |
| relay2:443 | 199 | 199 | 100.0% | 0.742 | 0.823 |
| relay3:4246 | 200 | 200 | 100.0% | 0.763 | 0.826 |
| relay3:443 | 199 | 199 | 100.0% | 0.763 | 0.83 |
| relay4:4246 | 200 | 200 | 100.0% | 0.862 | 0.945 |
| relay4:443 | 199 | 199 | 100.0% | 0.862 | 0.949 |
| relay5:4246 | 200 | 200 | 100.0% | 0.9 | 0.999 |
| relay5:443 | 199 | 199 | 100.0% | 0.899 | 0.992 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
