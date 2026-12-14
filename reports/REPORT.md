# RelayWatch report

Generated 2026-12-14T09:00:39.867Z from 258 raw observations over 4 day(s) (2026-12-11 → 2026-12-14). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-14T09:00:34.659Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 69.3 h old.
  - relay2 (advertises 30 days): test message still present at 69.3 h old.
  - relay3 (advertises 30 days): test message still present at 69.3 h old.
  - relay4 (advertises 30 days): test message still present at 69.3 h old.
  - relay5 (advertises 30 days): test message still present at 69.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-14T09:00:34.657Z · evidence db1b5223c7d729dae4795646, 6460326f53a9f87074e7749e, 1770150f8a2fbe049e98bc9d, 6a27189ae6a7487f52f339fc, 9b4a2bea752c0fb4c5e3ab17

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 24 | 24 | 100.0% | 0.563 | 0.633 |
| relay1:443 | 23 | 23 | 100.0% | 0.518 | 0.594 |
| relay2:4246 | 24 | 24 | 100.0% | 0.731 | 0.813 |
| relay2:443 | 23 | 23 | 100.0% | 0.719 | 0.809 |
| relay3:4246 | 24 | 24 | 100.0% | 0.748 | 0.821 |
| relay3:443 | 23 | 23 | 100.0% | 0.748 | 0.816 |
| relay4:4246 | 24 | 24 | 100.0% | 0.836 | 0.939 |
| relay4:443 | 23 | 23 | 100.0% | 0.832 | 0.928 |
| relay5:4246 | 24 | 24 | 100.0% | 0.869 | 0.957 |
| relay5:443 | 23 | 23 | 100.0% | 0.871 | 0.952 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
