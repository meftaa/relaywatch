# RelayWatch report

Generated 2026-12-19T14:58:38.973Z from 863 raw observations over 9 day(s) (2026-12-11 → 2026-12-19). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-19T14:58:31.583Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 195.3 h old.
  - relay3 (advertises 30 days): test message still present at 195.3 h old.
  - relay4 (advertises 30 days): test message still present at 195.3 h old.
  - relay5 (advertises 30 days): test message still present at 195.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-19T14:58:31.581Z · evidence 16be3dc1257b9a2e692f68a1, a05b03fe4bf005d2ed2178f9, cd24bd4c465297fff4ebc0d4, 9421068db3aa88b5202c82a4, bdbb7ee0d0cf6a8d391054ec

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 79 | 79 | 100.0% | 0.559 | 0.675 |
| relay1:443 | 78 | 78 | 100.0% | 0.524 | 0.638 |
| relay2:4246 | 79 | 79 | 100.0% | 0.736 | 0.813 |
| relay2:443 | 78 | 78 | 100.0% | 0.739 | 0.819 |
| relay3:4246 | 79 | 79 | 100.0% | 0.76 | 0.826 |
| relay3:443 | 78 | 78 | 100.0% | 0.762 | 0.832 |
| relay4:4246 | 79 | 79 | 100.0% | 0.855 | 0.939 |
| relay4:443 | 78 | 78 | 100.0% | 0.853 | 0.931 |
| relay5:4246 | 79 | 79 | 100.0% | 0.884 | 0.995 |
| relay5:443 | 78 | 78 | 100.0% | 0.884 | 0.987 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
