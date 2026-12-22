# RelayWatch report

Generated 2026-12-22T23:03:11.308Z from 1292 raw observations over 12 day(s) (2026-12-11 → 2026-12-22). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-22T23:03:05.389Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 275.4 h old.
  - relay3 (advertises 30 days): test message still present at 275.4 h old.
  - relay4 (advertises 30 days): test message still present at 275.4 h old.
  - relay5 (advertises 30 days): test message still present at 275.4 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-22T23:03:05.387Z · evidence 929e14238cb73379a003f8cc, 16cf7ffadeaa67a63ac5c6cf, c544fab520352c517d34512a, e9427373772fb59e8062249e, c5cfa4a3bbced26e910b94f9

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 118 | 118 | 100.0% | 0.572 | 0.678 |
| relay1:443 | 117 | 117 | 100.0% | 0.543 | 0.64 |
| relay2:4246 | 118 | 118 | 100.0% | 0.742 | 0.826 |
| relay2:443 | 117 | 117 | 100.0% | 0.742 | 0.827 |
| relay3:4246 | 118 | 118 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 117 | 117 | 100.0% | 0.763 | 0.832 |
| relay4:4246 | 118 | 118 | 100.0% | 0.862 | 0.944 |
| relay4:443 | 117 | 117 | 100.0% | 0.865 | 0.942 |
| relay5:4246 | 118 | 118 | 100.0% | 0.902 | 0.99 |
| relay5:443 | 117 | 117 | 100.0% | 0.901 | 0.987 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
