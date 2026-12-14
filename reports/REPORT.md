# RelayWatch report

Generated 2026-12-14T12:00:44.276Z from 269 raw observations over 4 day(s) (2026-12-11 → 2026-12-14). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-14T12:00:36.227Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message still present at 72.3 h old.
  - relay2 (advertises 30 days): test message still present at 72.3 h old.
  - relay3 (advertises 30 days): test message still present at 72.3 h old.
  - relay4 (advertises 30 days): test message still present at 72.3 h old.
  - relay5 (advertises 30 days): test message still present at 72.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-14T12:00:36.225Z · evidence 1cff791b512e68fa30072fc4, 1b396487c10252bd3a80cdf9, c186b02ace742eac33ce8bf0, 1f8ae9037b54305d1081f370, 93530f58ddb87c619c5e9b1e

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 25 | 25 | 100.0% | 0.563 | 0.66 |
| relay1:443 | 24 | 24 | 100.0% | 0.524 | 0.638 |
| relay2:4246 | 25 | 25 | 100.0% | 0.731 | 0.813 |
| relay2:443 | 24 | 24 | 100.0% | 0.735 | 0.809 |
| relay3:4246 | 25 | 25 | 100.0% | 0.748 | 0.821 |
| relay3:443 | 24 | 24 | 100.0% | 0.762 | 0.816 |
| relay4:4246 | 25 | 25 | 100.0% | 0.836 | 0.939 |
| relay4:443 | 24 | 24 | 100.0% | 0.835 | 0.928 |
| relay5:4246 | 25 | 25 | 100.0% | 0.869 | 0.957 |
| relay5:443 | 24 | 24 | 100.0% | 0.874 | 0.952 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
