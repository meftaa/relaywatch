# RelayWatch report

Generated 2026-12-22T21:00:53.250Z from 1281 raw observations over 12 day(s) (2026-12-11 → 2026-12-22). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-22T21:00:41.161Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 273.3 h old.
  - relay3 (advertises 30 days): test message still present at 273.3 h old.
  - relay4 (advertises 30 days): test message still present at 273.3 h old.
  - relay5 (advertises 30 days): test message still present at 273.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-22T21:00:41.159Z · evidence 23494864657cc675ab479990, c3a53c661a03c5cb1cdadcc3, f95afb1bace5654032d17afb, 2ee7160849f9c838d9b96e07, afa4422f9fdc79f1c389eb73

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 117 | 117 | 100.0% | 0.571 | 0.678 |
| relay1:443 | 116 | 116 | 100.0% | 0.543 | 0.64 |
| relay2:4246 | 117 | 117 | 100.0% | 0.742 | 0.826 |
| relay2:443 | 116 | 116 | 100.0% | 0.744 | 0.827 |
| relay3:4246 | 117 | 117 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 116 | 116 | 100.0% | 0.764 | 0.832 |
| relay4:4246 | 117 | 117 | 100.0% | 0.862 | 0.944 |
| relay4:443 | 116 | 116 | 100.0% | 0.869 | 0.942 |
| relay5:4246 | 117 | 117 | 100.0% | 0.9 | 0.99 |
| relay5:443 | 116 | 116 | 100.0% | 0.901 | 0.987 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
