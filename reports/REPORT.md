# RelayWatch report

Generated 2026-12-22T16:43:37.379Z from 1259 raw observations over 12 day(s) (2026-12-11 → 2026-12-22). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-22T16:43:31.022Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 269 h old.
  - relay3 (advertises 30 days): test message still present at 269 h old.
  - relay4 (advertises 30 days): test message still present at 269 h old.
  - relay5 (advertises 30 days): test message still present at 269 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-22T16:43:31.019Z · evidence 49d51d3bc9c25d9b363ce42c, 0f649b3acde10f520004d785, 44924cf87ea907da93cb4598, f1c3e594bbae38725ef48a95, cf7f35ad3f00cf4590e7bd2f

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 115 | 115 | 100.0% | 0.571 | 0.675 |
| relay1:443 | 114 | 114 | 100.0% | 0.541 | 0.638 |
| relay2:4246 | 115 | 115 | 100.0% | 0.742 | 0.822 |
| relay2:443 | 114 | 114 | 100.0% | 0.744 | 0.823 |
| relay3:4246 | 115 | 115 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 114 | 114 | 100.0% | 0.764 | 0.83 |
| relay4:4246 | 115 | 115 | 100.0% | 0.862 | 0.939 |
| relay4:443 | 114 | 114 | 100.0% | 0.869 | 0.938 |
| relay5:4246 | 115 | 115 | 100.0% | 0.9 | 0.986 |
| relay5:443 | 114 | 114 | 100.0% | 0.9 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
