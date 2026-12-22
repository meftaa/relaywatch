# RelayWatch report

Generated 2026-12-22T12:00:56.429Z from 1237 raw observations over 12 day(s) (2026-12-11 → 2026-12-22). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-22T12:00:42.400Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 264.3 h old.
  - relay3 (advertises 30 days): test message still present at 264.3 h old.
  - relay4 (advertises 30 days): test message still present at 264.3 h old.
  - relay5 (advertises 30 days): test message still present at 264.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-22T12:00:42.398Z · evidence ed17247c7aacfedfb326b181, 4c84fb93bc0989a6a7b7b05b, b69dc4e1dc75935dd61e8afe, b8933a093b7e47d8f1139017, d980d404ccee2d72c70155aa

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 113 | 113 | 100.0% | 0.571 | 0.675 |
| relay1:443 | 112 | 112 | 100.0% | 0.541 | 0.638 |
| relay2:4246 | 113 | 113 | 100.0% | 0.743 | 0.822 |
| relay2:443 | 112 | 112 | 100.0% | 0.745 | 0.823 |
| relay3:4246 | 113 | 113 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 112 | 112 | 100.0% | 0.768 | 0.83 |
| relay4:4246 | 113 | 113 | 100.0% | 0.865 | 0.939 |
| relay4:443 | 112 | 112 | 100.0% | 0.869 | 0.938 |
| relay5:4246 | 113 | 113 | 100.0% | 0.9 | 0.986 |
| relay5:443 | 112 | 112 | 100.0% | 0.901 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
