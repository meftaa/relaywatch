# RelayWatch report

Generated 2026-12-23T12:00:46.046Z from 1358 raw observations over 13 day(s) (2026-12-11 → 2026-12-23). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-23T12:00:40.266Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 288.3 h old.
  - relay3 (advertises 30 days): test message still present at 288.3 h old.
  - relay4 (advertises 30 days): test message still present at 288.3 h old.
  - relay5 (advertises 30 days): test message still present at 288.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-23T12:00:40.265Z · evidence a2a50676c16860b90a2c294c, c395d47a89fc37aa6c19a6f8, 0ac8929916d031abc90ada47, d05a85997779a3866e58c44e, 3eed15ac0b999f9593ea14cb

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 124 | 124 | 100.0% | 0.572 | 0.675 |
| relay1:443 | 123 | 123 | 100.0% | 0.544 | 0.638 |
| relay2:4246 | 124 | 124 | 100.0% | 0.742 | 0.822 |
| relay2:443 | 123 | 123 | 100.0% | 0.742 | 0.823 |
| relay3:4246 | 124 | 124 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 123 | 123 | 100.0% | 0.764 | 0.83 |
| relay4:4246 | 124 | 124 | 100.0% | 0.865 | 0.939 |
| relay4:443 | 123 | 123 | 100.0% | 0.865 | 0.938 |
| relay5:4246 | 124 | 124 | 100.0% | 0.902 | 0.986 |
| relay5:443 | 123 | 123 | 100.0% | 0.901 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
