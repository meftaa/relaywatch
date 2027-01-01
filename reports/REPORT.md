# RelayWatch report

Generated 2027-01-01T00:00:48.299Z from 2403 raw observations over 22 day(s) (2026-12-11 → 2027-01-01). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2027-01-01T00:00:42.987Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 492.3 h old.
  - relay3 (advertises 30 days): test message still present at 492.3 h old.
  - relay4 (advertises 30 days): test message still present at 492.3 h old.
  - relay5 (advertises 30 days): test message still present at 492.3 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2027-01-01T00:00:42.985Z · evidence c3ac51c756961b50b8a7007d, 494553bcd56a3609c6cb105b, 06fa6eaa0e536c758d762085, f5c16ba47a76fb040b5a3d0d, 88c5cbd52ba73ef92c696835

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 219 | 219 | 100.0% | 0.571 | 0.717 |
| relay1:443 | 218 | 218 | 100.0% | 0.54 | 0.674 |
| relay2:4246 | 219 | 219 | 100.0% | 0.741 | 0.822 |
| relay2:443 | 218 | 218 | 100.0% | 0.742 | 0.823 |
| relay3:4246 | 219 | 219 | 100.0% | 0.763 | 0.827 |
| relay3:443 | 218 | 218 | 100.0% | 0.762 | 0.832 |
| relay4:4246 | 219 | 219 | 100.0% | 0.862 | 0.945 |
| relay4:443 | 218 | 218 | 100.0% | 0.861 | 0.949 |
| relay5:4246 | 219 | 219 | 100.0% | 0.897 | 0.999 |
| relay5:443 | 218 | 218 | 100.0% | 0.899 | 0.992 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
