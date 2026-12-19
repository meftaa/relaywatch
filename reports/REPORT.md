# RelayWatch report

Generated 2026-12-19T09:09:29.275Z from 841 raw observations over 9 day(s) (2026-12-11 → 2026-12-19). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-19T09:09:21.350Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 189.5 h old.
  - relay3 (advertises 30 days): test message still present at 189.5 h old.
  - relay4 (advertises 30 days): test message still present at 189.5 h old.
  - relay5 (advertises 30 days): test message still present at 189.5 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-19T09:09:21.348Z · evidence ae42c1c7882a8c5c2fae8867, f90c85313ab74446596d9611, b8c7a371fd2da07bc7e6f4c2, 70168b02a93cb63de6447a1d, 7dde4a231d088c7061e1bef2

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 77 | 77 | 100.0% | 0.56 | 0.675 |
| relay1:443 | 76 | 76 | 100.0% | 0.525 | 0.638 |
| relay2:4246 | 77 | 77 | 100.0% | 0.738 | 0.813 |
| relay2:443 | 76 | 76 | 100.0% | 0.74 | 0.819 |
| relay3:4246 | 77 | 77 | 100.0% | 0.76 | 0.826 |
| relay3:443 | 76 | 76 | 100.0% | 0.762 | 0.832 |
| relay4:4246 | 77 | 77 | 100.0% | 0.855 | 0.939 |
| relay4:443 | 76 | 76 | 100.0% | 0.853 | 0.931 |
| relay5:4246 | 77 | 77 | 100.0% | 0.884 | 0.995 |
| relay5:443 | 76 | 76 | 100.0% | 0.884 | 0.987 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
