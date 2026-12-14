# RelayWatch report

Generated 2026-12-14T00:00:54.237Z from 214 raw observations over 4 day(s) (2026-12-11 → 2026-12-14). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-14T00:00:47.844Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 60.3 h old.
  - relay2 (advertises 30 days): test message still present at 60.3 h old.
  - relay3 (advertises 30 days): test message still present at 60.3 h old.
  - relay4 (advertises 30 days): test message still present at 60.3 h old.
  - relay5 (advertises 30 days): test message still present at 60.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-14T00:00:47.842Z · evidence e5a30a437b0e7e04ee2cca40, fee14272e01ed5de8260c230, b50324d5ce02ff489e8cb22e, b8eb146e1eb26bc082fc8b78, 421c1a50ea9aa579393f3b8a

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 20 | 20 | 100.0% | 0.573 | 0.66 |
| relay1:443 | 19 | 19 | 100.0% | 0.524 | 0.638 |
| relay2:4246 | 20 | 20 | 100.0% | 0.736 | 0.869 |
| relay2:443 | 19 | 19 | 100.0% | 0.735 | 0.827 |
| relay3:4246 | 20 | 20 | 100.0% | 0.748 | 0.826 |
| relay3:443 | 19 | 19 | 100.0% | 0.748 | 0.846 |
| relay4:4246 | 20 | 20 | 100.0% | 0.835 | 0.953 |
| relay4:443 | 19 | 19 | 100.0% | 0.832 | 0.949 |
| relay5:4246 | 20 | 20 | 100.0% | 0.84 | 1.029 |
| relay5:443 | 19 | 19 | 100.0% | 0.862 | 1.025 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
