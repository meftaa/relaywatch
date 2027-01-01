# RelayWatch report

Generated 2027-01-01T09:00:45.347Z from 2447 raw observations over 22 day(s) (2026-12-11 → 2027-01-01). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2027-01-01T09:00:37.453Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 501.3 h old.
  - relay3 (advertises 30 days): test message still present at 501.3 h old.
  - relay4 (advertises 30 days): test message still present at 501.3 h old.
  - relay5 (advertises 30 days): test message still present at 501.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2027-01-01T09:00:37.450Z · evidence 606696cc6e2b49448bfa2dfe, 71c5413d56d47126c03e08cf, 6704f28e867a3de39357289f, dd8746ccd4aacf5722597ec0, 974c5e7428ce2622ed3348be

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 223 | 223 | 100.0% | 0.57 | 0.711 |
| relay1:443 | 222 | 222 | 100.0% | 0.54 | 0.659 |
| relay2:4246 | 223 | 223 | 100.0% | 0.741 | 0.819 |
| relay2:443 | 222 | 222 | 100.0% | 0.742 | 0.822 |
| relay3:4246 | 223 | 223 | 100.0% | 0.763 | 0.827 |
| relay3:443 | 222 | 222 | 100.0% | 0.762 | 0.832 |
| relay4:4246 | 223 | 223 | 100.0% | 0.862 | 0.945 |
| relay4:443 | 222 | 222 | 100.0% | 0.861 | 0.948 |
| relay5:4246 | 223 | 223 | 100.0% | 0.899 | 0.995 |
| relay5:443 | 222 | 222 | 100.0% | 0.899 | 0.992 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
