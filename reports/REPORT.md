# RelayWatch report

Generated 2026-12-14T06:00:39.336Z from 247 raw observations over 4 day(s) (2026-12-11 → 2026-12-14). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-14T06:00:31.365Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 66.3 h old.
  - relay2 (advertises 30 days): test message still present at 66.3 h old.
  - relay3 (advertises 30 days): test message still present at 66.3 h old.
  - relay4 (advertises 30 days): test message still present at 66.3 h old.
  - relay5 (advertises 30 days): test message still present at 66.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-14T06:00:31.363Z · evidence 6d45706138fe860ad545ac21, 31e93d2b91fb469908e555f8, 774d7c8fb51fa5e64cd7d1b1, 40f31c870df1732499b3b92f, bff7c53c545d88db8556085e

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 23 | 23 | 100.0% | 0.563 | 0.633 |
| relay1:443 | 22 | 22 | 100.0% | 0.524 | 0.594 |
| relay2:4246 | 23 | 23 | 100.0% | 0.731 | 0.813 |
| relay2:443 | 22 | 22 | 100.0% | 0.735 | 0.809 |
| relay3:4246 | 23 | 23 | 100.0% | 0.748 | 0.821 |
| relay3:443 | 22 | 22 | 100.0% | 0.762 | 0.816 |
| relay4:4246 | 23 | 23 | 100.0% | 0.835 | 0.939 |
| relay4:443 | 22 | 22 | 100.0% | 0.835 | 0.928 |
| relay5:4246 | 23 | 23 | 100.0% | 0.84 | 0.957 |
| relay5:443 | 22 | 22 | 100.0% | 0.871 | 0.952 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
