# RelayWatch report

Generated 2026-12-17T22:02:00.606Z from 654 raw observations over 7 day(s) (2026-12-11 → 2026-12-17). Observers: manual-pc, github-actions-us.

## Summary (latest snapshot, 2026-12-17T22:01:54.107Z)

- **Config drift:** relay1 advertises `retention.inboxDays = 3`, while relay2, relay3, relay4, relay5 advertise `30`. This is what each node's `/v1/info` states; whether a node actually applies it is checked by the retention test below.
- **Ongoing outages:** none.
- **Retention test** (started 2026-12-11T11:40:50.105Z; one test message per node, inbox listed every 3 h without marking read; data in `data/retention/`):
  - relay1 (advertises 3 days): test message gone between 72.3 h and 75.3 h after sending.
  - relay2 (advertises 30 days): test message still present at 154.4 h old.
  - relay3 (advertises 30 days): test message still present at 154.4 h old.
  - relay4 (advertises 30 days): test message still present at 154.4 h old.
  - relay5 (advertises 30 days): test message still present at 154.4 h old.
- **Events in full history:** 1 (details below).

## How to read this

- Each check is one line in `data/observations/YYYY-MM-DD.jsonl`, stored as received: time, observer, URL, HTTP status, response time, kept headers, full body and its SHA-256.
- Every event lists **evidence ids**. An id is the first 24 hex characters of sha256(observer | url | time | body hash); search the listed file for `"id":"<id>"` to see the raw response it came from.
- The report is regenerated from raw data every 3 hours; nothing in it is written by hand.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-17T22:01:54.105Z · evidence 5d4b1648982edf4866d7ce64, ca8a8e8435cd15c7a0167567, 569e00fbefb46d0cc076dfb4, 88d7796b98440d68c2aef706, f213bd68c44ae6584de678ec

## Availability (all observers combined)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 60 | 60 | 100.0% | 0.559 | 0.678 |
| relay1:443 | 59 | 59 | 100.0% | 0.524 | 0.64 |
| relay2:4246 | 60 | 60 | 100.0% | 0.736 | 0.815 |
| relay2:443 | 59 | 59 | 100.0% | 0.737 | 0.819 |
| relay3:4246 | 60 | 60 | 100.0% | 0.76 | 0.829 |
| relay3:443 | 59 | 59 | 100.0% | 0.762 | 0.84 |
| relay4:4246 | 60 | 60 | 100.0% | 0.859 | 0.945 |
| relay4:443 | 59 | 59 | 100.0% | 0.853 | 0.942 |
| relay5:4246 | 60 | 60 | 100.0% | 0.884 | 0.995 |
| relay5:443 | 59 | 59 | 100.0% | 0.883 | 0.992 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
