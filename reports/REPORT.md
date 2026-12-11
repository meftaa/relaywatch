# RelayWatch report

Generated 2026-12-11T11:50:34.794Z from 60 raw observations over 1 day(s) (2026-12-11 → 2026-12-11). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-11T11:50:31.393Z)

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

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-11T11:50:31.392Z · evidence edab43583165542fb7cbdc99, 6c5ce712f0e8393c6ffb73ca, 4dc40da6cbf907fea3a123ab, 535a9f15b3e64982364f4cd7, 1fa06f6f48b82033559dd61c

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 6 | 6 | 100.0% | 0.563 | 0.579 |
| relay1:443 | 5 | 5 | 100.0% | 0.524 | 0.586 |
| relay2:4246 | 6 | 6 | 100.0% | 0.694 | 0.749 |
| relay2:443 | 5 | 5 | 100.0% | 0.694 | 0.742 |
| relay3:4246 | 6 | 6 | 100.0% | 0.741 | 0.766 |
| relay3:443 | 5 | 5 | 100.0% | 0.741 | 0.762 |
| relay4:4246 | 6 | 6 | 100.0% | 0.765 | 0.862 |
| relay4:443 | 5 | 5 | 100.0% | 0.766 | 0.865 |
| relay5:4246 | 6 | 6 | 100.0% | 0.828 | 0.889 |
| relay5:443 | 5 | 5 | 100.0% | 0.816 | 0.888 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
