# RelayWatch report

Generated 2026-12-11T11:41:56.391Z from 38 raw observations over 1 day(s) (2026-12-11 → 2026-12-11). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-11T11:16:54.664Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 0 h old.
  - relay2 (advertises 30 days): test message still present at 0 h old.
  - relay3 (advertises 30 days): test message still present at 0 h old.
  - relay4 (advertises 30 days): test message still present at 0 h old.
  - relay5 (advertises 30 days): test message still present at 0 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-11T11:16:54.662Z · evidence d70c960390e496a134e9cf6c, 0f37f9b80947f04a715ab209, 8a6a7a2552418f9f4d072611, 638b5974df393c01d28dd53f, 1f82e4245d3b014bdf0cd40c

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 4 | 4 | 100.0% | 0.563 | 0.579 |
| relay1:443 | 3 | 3 | 100.0% | 0.549 | 0.586 |
| relay2:4246 | 4 | 4 | 100.0% | 0.694 | 0.731 |
| relay2:443 | 3 | 3 | 100.0% | 0.694 | 0.713 |
| relay3:4246 | 4 | 4 | 100.0% | 0.741 | 0.766 |
| relay3:443 | 3 | 3 | 100.0% | 0.741 | 0.762 |
| relay4:4246 | 4 | 4 | 100.0% | 0.754 | 0.81 |
| relay4:443 | 3 | 3 | 100.0% | 0.751 | 0.77 |
| relay5:4246 | 4 | 4 | 100.0% | 0.828 | 0.84 |
| relay5:443 | 3 | 3 | 100.0% | 0.816 | 0.83 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
