# RelayWatch report

Generated 2026-12-29T07:01:52.340Z from 2073 raw observations over 19 day(s) (2026-12-11 → 2026-12-29). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-29T07:01:44.314Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 427.3 h old.
  - relay3 (advertises 30 days): test message still present at 427.3 h old.
  - relay4 (advertises 30 days): test message still present at 427.3 h old.
  - relay5 (advertises 30 days): test message still present at 427.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-29T07:01:44.312Z · evidence 3e93ffac0e3002f5690adcce, 852cbc5d46d93f7b06991861, adfb01d4ef65fcf5cf05a1e1, 73d7920d31808f32ed5e4c4a, b52fa74334505949d82022b2

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 189 | 189 | 100.0% | 0.571 | 0.711 |
| relay1:443 | 188 | 188 | 100.0% | 0.543 | 0.659 |
| relay2:4246 | 189 | 189 | 100.0% | 0.742 | 0.822 |
| relay2:443 | 188 | 188 | 100.0% | 0.744 | 0.823 |
| relay3:4246 | 189 | 189 | 100.0% | 0.765 | 0.826 |
| relay3:443 | 188 | 188 | 100.0% | 0.765 | 0.83 |
| relay4:4246 | 189 | 189 | 100.0% | 0.862 | 0.945 |
| relay4:443 | 188 | 188 | 100.0% | 0.863 | 0.948 |
| relay5:4246 | 189 | 189 | 100.0% | 0.9 | 0.995 |
| relay5:443 | 188 | 188 | 100.0% | 0.899 | 0.992 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
