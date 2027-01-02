# RelayWatch report

Generated 2027-01-02T06:00:45.812Z from 2546 raw observations over 23 day(s) (2026-12-11 → 2027-01-02). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2027-01-02T06:00:39.692Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 522.3 h old.
  - relay3 (advertises 30 days): test message still present at 522.3 h old.
  - relay4 (advertises 30 days): test message still present at 522.3 h old.
  - relay5 (advertises 30 days): test message still present at 522.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2027-01-02T06:00:39.690Z · evidence ab1024c1934004b25dc17b40, ef498273e0754178a0062e30, db76dab9d4a9713f83dbe1d7, fe72ea7a135bd74d87124cd3, b40bb159927a7da1e6e03aaa

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 232 | 232 | 100.0% | 0.571 | 0.711 |
| relay1:443 | 231 | 231 | 100.0% | 0.54 | 0.659 |
| relay2:4246 | 232 | 232 | 100.0% | 0.742 | 0.819 |
| relay2:443 | 231 | 231 | 100.0% | 0.743 | 0.822 |
| relay3:4246 | 232 | 232 | 100.0% | 0.763 | 0.829 |
| relay3:443 | 231 | 231 | 100.0% | 0.763 | 0.832 |
| relay4:4246 | 232 | 232 | 100.0% | 0.862 | 0.945 |
| relay4:443 | 231 | 231 | 100.0% | 0.862 | 0.949 |
| relay5:4246 | 232 | 232 | 100.0% | 0.9 | 0.999 |
| relay5:443 | 231 | 231 | 100.0% | 0.899 | 0.993 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
