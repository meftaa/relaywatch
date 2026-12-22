# RelayWatch report

Generated 2026-12-22T06:41:58.267Z from 1215 raw observations over 12 day(s) (2026-12-11 → 2026-12-22). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-22T06:41:52.126Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 259 h old.
  - relay3 (advertises 30 days): test message still present at 259 h old.
  - relay4 (advertises 30 days): test message still present at 259 h old.
  - relay5 (advertises 30 days): test message still present at 259 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-22T06:41:52.124Z · evidence dce2b88c5f16b5be5bb2070f, c51ab0bc518f139401d11478, 780a69f4107d5b44fe159c06, e6fe3fa2565735b4b5326c4e, 1f6c513a409c1e675086b23a

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 111 | 111 | 100.0% | 0.571 | 0.675 |
| relay1:443 | 110 | 110 | 100.0% | 0.541 | 0.638 |
| relay2:4246 | 111 | 111 | 100.0% | 0.743 | 0.822 |
| relay2:443 | 110 | 110 | 100.0% | 0.745 | 0.823 |
| relay3:4246 | 111 | 111 | 100.0% | 0.766 | 0.826 |
| relay3:443 | 110 | 110 | 100.0% | 0.768 | 0.83 |
| relay4:4246 | 111 | 111 | 100.0% | 0.865 | 0.934 |
| relay4:443 | 110 | 110 | 100.0% | 0.869 | 0.931 |
| relay5:4246 | 111 | 111 | 100.0% | 0.9 | 0.985 |
| relay5:443 | 110 | 110 | 100.0% | 0.901 | 0.98 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
