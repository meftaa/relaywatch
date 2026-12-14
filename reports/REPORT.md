# RelayWatch report

Generated 2026-12-14T05:40:41.745Z from 236 raw observations over 4 day(s) (2026-12-11 → 2026-12-14). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-14T05:40:34.046Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 66 h old.
  - relay2 (advertises 30 days): test message still present at 66 h old.
  - relay3 (advertises 30 days): test message still present at 66 h old.
  - relay4 (advertises 30 days): test message still present at 66 h old.
  - relay5 (advertises 30 days): test message still present at 66 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-14T05:40:34.043Z · evidence d3de21fcb989570b9a182601, 0050ad5fc223707b4eb695e2, 6b594a687061c644b81a453a, 4b5f58c2ee395383a7321ca3, b48de62537b318b96b6dd813

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 22 | 22 | 100.0% | 0.563 | 0.633 |
| relay1:443 | 21 | 21 | 100.0% | 0.518 | 0.594 |
| relay2:4246 | 22 | 22 | 100.0% | 0.731 | 0.804 |
| relay2:443 | 21 | 21 | 100.0% | 0.719 | 0.807 |
| relay3:4246 | 22 | 22 | 100.0% | 0.748 | 0.821 |
| relay3:443 | 21 | 21 | 100.0% | 0.748 | 0.816 |
| relay4:4246 | 22 | 22 | 100.0% | 0.835 | 0.918 |
| relay4:443 | 21 | 21 | 100.0% | 0.832 | 0.915 |
| relay5:4246 | 22 | 22 | 100.0% | 0.84 | 0.957 |
| relay5:443 | 21 | 21 | 100.0% | 0.862 | 0.952 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
