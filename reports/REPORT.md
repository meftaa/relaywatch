# RelayWatch report

Generated 2026-12-24T10:17:10.574Z from 1479 raw observations over 14 day(s) (2026-12-11 → 2026-12-24). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-24T10:17:04.397Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 310.6 h old.
  - relay3 (advertises 30 days): test message still present at 310.6 h old.
  - relay4 (advertises 30 days): test message still present at 310.6 h old.
  - relay5 (advertises 30 days): test message still present at 310.6 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-24T10:17:04.395Z · evidence 93cf87e5e7bacc74ec322a1c, 1757a0b65d88fa0a4ce4c76f, 2e59b68bdf5a1a3a1d1a0b6b, 8560f9e3075ada1b929ce5b9, 1ff29071209c5a2e77dfb73d

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 135 | 135 | 100.0% | 0.572 | 0.696 |
| relay1:443 | 134 | 134 | 100.0% | 0.544 | 0.655 |
| relay2:4246 | 135 | 135 | 100.0% | 0.745 | 0.826 |
| relay2:443 | 134 | 134 | 100.0% | 0.745 | 0.827 |
| relay3:4246 | 135 | 135 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 134 | 134 | 100.0% | 0.766 | 0.832 |
| relay4:4246 | 135 | 135 | 100.0% | 0.866 | 0.939 |
| relay4:443 | 134 | 134 | 100.0% | 0.869 | 0.938 |
| relay5:4246 | 135 | 135 | 100.0% | 0.902 | 0.986 |
| relay5:443 | 134 | 134 | 100.0% | 0.904 | 0.986 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
