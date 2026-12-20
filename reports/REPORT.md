# RelayWatch report

Generated 2026-12-20T04:56:15.532Z from 951 raw observations over 10 day(s) (2026-12-11 → 2026-12-20). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-20T04:56:09.729Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 209.3 h old.
  - relay3 (advertises 30 days): test message still present at 209.3 h old.
  - relay4 (advertises 30 days): test message still present at 209.3 h old.
  - relay5 (advertises 30 days): test message still present at 209.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-20T04:56:09.726Z · evidence b57a6db2f10f1d23f05667e0, 7c769318f90c8a39d49e0075, d332a23e249d8536842c9f55, 8ed3a0969b8b2ba89be574d1, a0dbd15e85cf4eb9f8c61fbe

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 87 | 87 | 100.0% | 0.563 | 0.675 |
| relay1:443 | 86 | 86 | 100.0% | 0.535 | 0.638 |
| relay2:4246 | 87 | 87 | 100.0% | 0.739 | 0.815 |
| relay2:443 | 86 | 86 | 100.0% | 0.742 | 0.819 |
| relay3:4246 | 87 | 87 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 86 | 86 | 100.0% | 0.763 | 0.83 |
| relay4:4246 | 87 | 87 | 100.0% | 0.859 | 0.933 |
| relay4:443 | 86 | 86 | 100.0% | 0.863 | 0.928 |
| relay5:4246 | 87 | 87 | 100.0% | 0.889 | 0.99 |
| relay5:443 | 86 | 86 | 100.0% | 0.888 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
