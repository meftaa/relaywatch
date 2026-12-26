# RelayWatch report

Generated 2026-12-26T21:46:46.085Z from 1787 raw observations over 16 day(s) (2026-12-11 → 2026-12-26). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-26T21:46:40.005Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 370.1 h old.
  - relay3 (advertises 30 days): test message still present at 370.1 h old.
  - relay4 (advertises 30 days): test message still present at 370.1 h old.
  - relay5 (advertises 30 days): test message still present at 370.1 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-26T21:46:40.002Z · evidence b76c59720ca9a1175960e788, eaa888bfaa13a499d9aa5c56, de1e41560165af34d3e32bb6, 8f5b95697734f9b1abb907f4, ea935f3731c93db73384fa50

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 163 | 163 | 100.0% | 0.571 | 0.696 |
| relay1:443 | 162 | 162 | 100.0% | 0.543 | 0.64 |
| relay2:4246 | 163 | 163 | 100.0% | 0.745 | 0.822 |
| relay2:443 | 162 | 162 | 100.0% | 0.745 | 0.823 |
| relay3:4246 | 163 | 163 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 162 | 162 | 100.0% | 0.768 | 0.827 |
| relay4:4246 | 163 | 163 | 100.0% | 0.868 | 0.939 |
| relay4:443 | 162 | 162 | 100.0% | 0.869 | 0.938 |
| relay5:4246 | 163 | 163 | 100.0% | 0.901 | 0.99 |
| relay5:443 | 162 | 162 | 100.0% | 0.9 | 0.989 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
