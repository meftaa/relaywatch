# RelayWatch report

Generated 2027-01-02T09:00:44.089Z from 2568 raw observations over 23 day(s) (2026-12-11 → 2027-01-02). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2027-01-02T09:00:36.296Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 525.3 h old.
  - relay3 (advertises 30 days): test message still present at 525.3 h old.
  - relay4 (advertises 30 days): test message still present at 525.3 h old.
  - relay5 (advertises 30 days): test message still present at 525.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2027-01-02T09:00:36.293Z · evidence 3dd79d407862574488461295, f84a664ae457c5e6eba805ee, bbe72c0ce1848ac337fb4fba, f067877a1db4d3ca53c59091, 46a6287849e34380afb8217d

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 234 | 234 | 100.0% | 0.571 | 0.711 |
| relay1:443 | 233 | 233 | 100.0% | 0.54 | 0.659 |
| relay2:4246 | 234 | 234 | 100.0% | 0.742 | 0.819 |
| relay2:443 | 233 | 233 | 100.0% | 0.743 | 0.822 |
| relay3:4246 | 234 | 234 | 100.0% | 0.763 | 0.829 |
| relay3:443 | 233 | 233 | 100.0% | 0.763 | 0.832 |
| relay4:4246 | 234 | 234 | 100.0% | 0.862 | 0.945 |
| relay4:443 | 233 | 233 | 100.0% | 0.862 | 0.949 |
| relay5:4246 | 234 | 234 | 100.0% | 0.9 | 0.999 |
| relay5:443 | 233 | 233 | 100.0% | 0.899 | 0.993 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
