# RelayWatch report

Generated 2026-12-19T00:28:36.180Z from 797 raw observations over 9 day(s) (2026-12-11 → 2026-12-19). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-19T00:28:29.108Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 180.8 h old.
  - relay3 (advertises 30 days): test message still present at 180.8 h old.
  - relay4 (advertises 30 days): test message still present at 180.8 h old.
  - relay5 (advertises 30 days): test message still present at 180.8 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-19T00:28:29.106Z · evidence 23439f04dfba1715dc726969, ad9dcc100e5d10926f8e4de9, aef2c283aac247971f9d0e7b, 5b87e9b8e0d911b97b1dbb3a, 0e79a020e9aeb38ad1adb6dc

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 73 | 73 | 100.0% | 0.559 | 0.675 |
| relay1:443 | 72 | 72 | 100.0% | 0.524 | 0.638 |
| relay2:4246 | 73 | 73 | 100.0% | 0.739 | 0.813 |
| relay2:443 | 72 | 72 | 100.0% | 0.74 | 0.819 |
| relay3:4246 | 73 | 73 | 100.0% | 0.765 | 0.826 |
| relay3:443 | 72 | 72 | 100.0% | 0.762 | 0.832 |
| relay4:4246 | 73 | 73 | 100.0% | 0.857 | 0.939 |
| relay4:443 | 72 | 72 | 100.0% | 0.853 | 0.931 |
| relay5:4246 | 73 | 73 | 100.0% | 0.884 | 0.995 |
| relay5:443 | 72 | 72 | 100.0% | 0.886 | 0.987 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
