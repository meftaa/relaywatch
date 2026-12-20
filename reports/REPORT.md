# RelayWatch report

Generated 2026-12-20T21:00:44.631Z from 1039 raw observations over 10 day(s) (2026-12-11 → 2026-12-20). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-20T21:00:38.264Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 225.3 h old.
  - relay3 (advertises 30 days): test message still present at 225.3 h old.
  - relay4 (advertises 30 days): test message still present at 225.3 h old.
  - relay5 (advertises 30 days): test message still present at 225.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-20T21:00:38.260Z · evidence f3c63a243a628192e37932c9, 1e3a07e21435fe1f73baa587, 86b22e8c3810b9a98b8e0739, 84b446e8956c9c314de2bb6f, 86651ad2753249225cd8afd2

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 95 | 95 | 100.0% | 0.565 | 0.678 |
| relay1:443 | 94 | 94 | 100.0% | 0.539 | 0.64 |
| relay2:4246 | 95 | 95 | 100.0% | 0.741 | 0.822 |
| relay2:443 | 94 | 94 | 100.0% | 0.744 | 0.823 |
| relay3:4246 | 95 | 95 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 94 | 94 | 100.0% | 0.768 | 0.832 |
| relay4:4246 | 95 | 95 | 100.0% | 0.862 | 0.934 |
| relay4:443 | 94 | 94 | 100.0% | 0.869 | 0.931 |
| relay5:4246 | 95 | 95 | 100.0% | 0.894 | 0.99 |
| relay5:443 | 94 | 94 | 100.0% | 0.894 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
