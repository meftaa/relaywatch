# RelayWatch report

Generated 2026-12-14T03:00:39.701Z from 225 raw observations over 4 day(s) (2026-12-11 → 2026-12-14). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-14T03:00:33.612Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 63.3 h old.
  - relay2 (advertises 30 days): test message still present at 63.3 h old.
  - relay3 (advertises 30 days): test message still present at 63.3 h old.
  - relay4 (advertises 30 days): test message still present at 63.3 h old.
  - relay5 (advertises 30 days): test message still present at 63.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-14T03:00:33.610Z · evidence cf46e29fa0751825139edd8c, 22c7c9e52dcb4a325f7368ff, 934bb329c6b956bced0999c1, d1196311cbe90f49594ab3fa, 478f08c94f4ba54c2e0c38f9

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 21 | 21 | 100.0% | 0.563 | 0.633 |
| relay1:443 | 20 | 20 | 100.0% | 0.524 | 0.638 |
| relay2:4246 | 21 | 21 | 100.0% | 0.731 | 0.804 |
| relay2:443 | 20 | 20 | 100.0% | 0.735 | 0.827 |
| relay3:4246 | 21 | 21 | 100.0% | 0.744 | 0.821 |
| relay3:443 | 20 | 20 | 100.0% | 0.748 | 0.846 |
| relay4:4246 | 21 | 21 | 100.0% | 0.828 | 0.918 |
| relay4:443 | 20 | 20 | 100.0% | 0.832 | 0.949 |
| relay5:4246 | 21 | 21 | 100.0% | 0.835 | 0.957 |
| relay5:443 | 20 | 20 | 100.0% | 0.862 | 1.025 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
