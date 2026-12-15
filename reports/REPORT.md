# RelayWatch report

Generated 2026-12-15T15:00:55.165Z from 379 raw observations over 5 day(s) (2026-12-11 → 2026-12-15). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-15T15:00:48.814Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 99.3 h old.
  - relay3 (advertises 30 days): test message still present at 99.3 h old.
  - relay4 (advertises 30 days): test message still present at 99.3 h old.
  - relay5 (advertises 30 days): test message still present at 99.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-15T15:00:48.812Z · evidence f5f934b64c44ff85d2073ffe, e529600237396c378db58b19, 993b19e2fd80576e144dcad1, aea4e8f7ec893d1c88b81204, 37ec227e50101b417c3312d7

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 35 | 35 | 100.0% | 0.567 | 0.711 |
| relay1:443 | 34 | 34 | 100.0% | 0.54 | 0.674 |
| relay2:4246 | 35 | 35 | 100.0% | 0.741 | 0.813 |
| relay2:443 | 34 | 34 | 100.0% | 0.74 | 0.819 |
| relay3:4246 | 35 | 35 | 100.0% | 0.772 | 0.826 |
| relay3:443 | 34 | 34 | 100.0% | 0.764 | 0.846 |
| relay4:4246 | 35 | 35 | 100.0% | 0.851 | 0.945 |
| relay4:443 | 34 | 34 | 100.0% | 0.853 | 0.942 |
| relay5:4246 | 35 | 35 | 100.0% | 0.883 | 0.995 |
| relay5:443 | 34 | 34 | 100.0% | 0.881 | 0.98 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
