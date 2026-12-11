# RelayWatch report

Generated 2026-12-11T10:42:01.252Z from 27 raw observations over 1 day(s) (2026-12-11 → 2026-12-11). Observers: manual-pc, github-actions-us.

Every event below lists the ids of the raw observations it is based on; the full responses are in the listed files.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-11T10:41:58.186Z · evidence aaeaab64b82b6f0a6b4a8ddc, 129e34c16d66ec410a4f106b, 46e8973b5d1f196f6addf5c6, 8e9576f3a2fd3f24e328024b, 5625f52816d78bda786a5b45

## Availability (this observer only)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 3 | 3 | 100.0% | 0.542771 | 0.563 |
| relay1:443 | 2 | 2 | 100.0% | 0.586 | 0.586 |
| relay2:4246 | 3 | 3 | 100.0% | 0.382 | 0.731 |
| relay2:443 | 2 | 2 | 100.0% | 0.713 | 0.713 |
| relay3:4246 | 3 | 3 | 100.0% | 0.401 | 0.766 |
| relay3:443 | 2 | 2 | 100.0% | 0.762 | 0.762 |
| relay4:4246 | 3 | 3 | 100.0% | 0.536 | 0.81 |
| relay4:443 | 2 | 2 | 100.0% | 0.751 | 0.751 |
| relay5:4246 | 3 | 3 | 100.0% | 0.586 | 0.828 |
| relay5:443 | 2 | 2 | 100.0% | 0.816 | 0.816 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
