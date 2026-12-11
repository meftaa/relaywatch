# RelayWatch report

Generated 2026-12-11T10:24:26.326Z from 16 raw observations over 1 day(s) (2026-12-11 → 2026-12-11). Observers: manual-pc.

Every event below lists the ids of the raw observations it is based on; the full responses are in the listed files.

## Events

- **Config drift** · `retention.inboxDays` · majority 30, outliers: relay1 = 3 · seen 2026-12-11T10:24:25.640Z · evidence 1804b56351adbd7928baeba4, 2804955ba6ba8f5b04beb551, 8e3ac53297e9d8da8dd90d8c, ede4be0dbd5b8703b8f4553c, 5127d83394aa3e025df89da6

## Availability (this observer only)

| Endpoint | Checks | Up | Availability | p50 s | p95 s |
|---|---|---|---|---|---|
| relay1:4246 | 2 | 2 | 100.0% | 0.563 | 0.563 |
| relay1:443 | 1 | 1 | 100.0% | 0.586 | 0.586 |
| relay2:4246 | 2 | 2 | 100.0% | 0.382 | 0.382 |
| relay2:443 | 1 | 1 | 100.0% | 0.381 | 0.381 |
| relay3:4246 | 2 | 2 | 100.0% | 0.401 | 0.401 |
| relay3:443 | 1 | 1 | 100.0% | 0.398 | 0.398 |
| relay4:4246 | 2 | 2 | 100.0% | 0.536 | 0.536 |
| relay4:443 | 1 | 1 | 100.0% | 0.538 | 0.538 |
| relay5:4246 | 2 | 2 | 100.0% | 0.586 | 0.586 |
| relay5:443 | 1 | 1 | 100.0% | 0.588 | 0.588 |

## Measurement limits

- One vantage point per observer: a network problem between the observer and a node looks like an outage. Outages open only after 2 consecutive failures and are reported per observer.
- Response times include the observer's own network path.
- `/v1/info` shows what a node *advertises*. RelayWatch does not test whether a node actually applies that setting.
