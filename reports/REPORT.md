# RelayWatch report

Generated 2026-12-27T13:11:43.951Z from 1864 raw observations over 17 day(s) (2026-12-11 → 2026-12-27). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-27T13:11:34.858Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 385.5 h old.
  - relay3 (advertises 30 days): test message still present at 385.5 h old.
  - relay4 (advertises 30 days): test message still present at 385.5 h old.
  - relay5 (advertises 30 days): test message still present at 385.5 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-27T13:11:34.855Z · evidence 8dae5bdc154dab9fd1801bb5, 0ae5dd9d53d100032146aa58, f7428c17a5e3e2aaa0915b6a, 6741702cc816f0b97cbfd34b, 64bd70ae025ee6db48ff79cd

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 170 | 170 | 100.0% | 0.571 | 0.696 |
| relay1:443 | 169 | 169 | 100.0% | 0.541 | 0.64 |
| relay2:4246 | 170 | 170 | 100.0% | 0.743 | 0.822 |
| relay2:443 | 169 | 169 | 100.0% | 0.744 | 0.823 |
| relay3:4246 | 170 | 170 | 100.0% | 0.765 | 0.826 |
| relay3:443 | 169 | 169 | 100.0% | 0.766 | 0.827 |
| relay4:4246 | 170 | 170 | 100.0% | 0.866 | 0.939 |
| relay4:443 | 169 | 169 | 100.0% | 0.864 | 0.938 |
| relay5:4246 | 170 | 170 | 100.0% | 0.9 | 0.99 |
| relay5:443 | 169 | 169 | 100.0% | 0.899 | 0.989 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
