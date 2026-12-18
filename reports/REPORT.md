# RelayWatch report

Generated 2026-12-18T09:00:44.604Z from 709 raw observations over 8 day(s) (2026-12-11 → 2026-12-18). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-18T09:00:39.454Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 165.3 h old.
  - relay3 (advertises 30 days): test message still present at 165.3 h old.
  - relay4 (advertises 30 days): test message still present at 165.3 h old.
  - relay5 (advertises 30 days): test message still present at 165.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-18T09:00:39.452Z · evidence a527ae7f18e489d2f926c605, 0e8b719c0e5674b688587d84, 6884768a8b9fabf1d46bb6ea, 34b965e06fcfec1778320c77, d597ce968920f44c91446a7d

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 65 | 65 | 100.0% | 0.559 | 0.675 |
| relay1:443 | 64 | 64 | 100.0% | 0.525 | 0.638 |
| relay2:4246 | 65 | 65 | 100.0% | 0.736 | 0.813 |
| relay2:443 | 64 | 64 | 100.0% | 0.739 | 0.809 |
| relay3:4246 | 65 | 65 | 100.0% | 0.76 | 0.826 |
| relay3:443 | 64 | 64 | 100.0% | 0.762 | 0.832 |
| relay4:4246 | 65 | 65 | 100.0% | 0.862 | 0.939 |
| relay4:443 | 64 | 64 | 100.0% | 0.865 | 0.931 |
| relay5:4246 | 65 | 65 | 100.0% | 0.889 | 0.995 |
| relay5:443 | 64 | 64 | 100.0% | 0.888 | 0.98 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
