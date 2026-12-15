# RelayWatch report

Generated 2026-12-15T01:34:39.843Z from 324 raw observations over 5 day(s) (2026-12-11 → 2026-12-15). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-15T01:34:33.442Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 85.9 h old.
  - relay3 (advertises 30 days): test message still present at 85.9 h old.
  - relay4 (advertises 30 days): test message still present at 85.9 h old.
  - relay5 (advertises 30 days): test message still present at 85.9 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-15T01:34:33.439Z · evidence 865863b034c95bea26f6730c, 90a1fb9452131757d6332926, 9b0ba69c2b59d227d4328175, 398d7b24dbcfdcf923da7f1a, 6d4b924218a92cf6ed0ea43b

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 30 | 30 | 100.0% | 0.563 | 0.711 |
| relay1:443 | 29 | 29 | 100.0% | 0.522 | 0.674 |
| relay2:4246 | 30 | 30 | 100.0% | 0.736 | 0.813 |
| relay2:443 | 29 | 29 | 100.0% | 0.735 | 0.819 |
| relay3:4246 | 30 | 30 | 100.0% | 0.76 | 0.826 |
| relay3:443 | 29 | 29 | 100.0% | 0.762 | 0.846 |
| relay4:4246 | 30 | 30 | 100.0% | 0.839 | 0.945 |
| relay4:443 | 29 | 29 | 100.0% | 0.835 | 0.942 |
| relay5:4246 | 30 | 30 | 100.0% | 0.874 | 0.961 |
| relay5:443 | 29 | 29 | 100.0% | 0.874 | 0.952 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
