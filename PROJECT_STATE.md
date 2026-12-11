# PROJECT_STATE — RelayWatch (2026-12-11)

## Done (local only, nothing pushed)
- Collector, append-only store, analyzer (outage / config-change / drift), Markdown + JSON report.
- 17 unit tests pass (`npm test`).
- Live run: 16 observations, all 10 endpoints HTTP 200 (0.38–0.59 s from this PC).
- Finding: relay1 `retention.inboxDays = 3` vs 30 on relay2–5 (two independent observations, 10:22 and 10:24 UTC).

## MVP metric (from the brief)
| Criterion | Status |
|---|---|
| ≥14 days of stored snapshots for all reachable nodes | 0 / 14 days — needs a scheduler (GitHub Actions workflow ready in `.github/workflows/collect.yml`, inactive) |
| ≥1 config-drift case detected and documented with evidence | ✅ relay1 inboxDays |
| Zero alerts not traceable to a raw observation | ✅ enforced by test 13 |

## Next
1. **Needs approval:** create a GitHub repo (e.g. `meftaa/relaywatch`) and push, which turns on the 3-hourly collector.
2. Second observer (another region) so outages can be told apart from local network problems.
3. Static history page (timeline per node) over `reports/events.json`.
4. Decide whether to tell TapeRelay about the relay1 drift (needs approval).

## Not inspected
- TapeAudit (github.com/fahad3235/tapeaudit): GitHub rate limits + repo not enabled for this session. No overlap expected (different subject: audits, not relays), but unconfirmed.
- tapeout-knowledge-pack.md: not found on this PC or in the project.
