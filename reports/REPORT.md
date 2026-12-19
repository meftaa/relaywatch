# RelayWatch report

Generated 2026-12-19T19:06:30.348Z from 896 raw observations over 9 day(s) (2026-12-11 → 2026-12-19). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-19T19:06:24.152Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 199.4 h old.
  - relay3 (advertises 30 days): test message still present at 199.4 h old.
  - relay4 (advertises 30 days): test message still present at 199.4 h old.
  - relay5 (advertises 30 days): test message still present at 199.4 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-19T19:06:24.150Z · evidence 09db083b0dcfc45d36a89526, 3a2ed2dbb7f52063f05e62b9, 0e0d8d91588e9f250fab4ff8, 5bbd1e5775f2cc6928b49bbe, 22ecbbfba7b858a7274da09e

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 82 | 82 | 100.0% | 0.56 | 0.668 |
| relay1:443 | 81 | 81 | 100.0% | 0.524 | 0.618 |
| relay2:4246 | 82 | 82 | 100.0% | 0.738 | 0.813 |
| relay2:443 | 81 | 81 | 100.0% | 0.74 | 0.819 |
| relay3:4246 | 82 | 82 | 100.0% | 0.765 | 0.826 |
| relay3:443 | 81 | 81 | 100.0% | 0.762 | 0.83 |
| relay4:4246 | 82 | 82 | 100.0% | 0.857 | 0.933 |
| relay4:443 | 81 | 81 | 100.0% | 0.853 | 0.928 |
| relay5:4246 | 82 | 82 | 100.0% | 0.884 | 0.99 |
| relay5:443 | 81 | 81 | 100.0% | 0.884 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
