# PROJECT_STATE — RelayWatch

Repo: https://github.com/meftaa/relaywatch (public). The collector runs on GitHub Actions every 3 hours (cron `17 */3 * * *`) and commits raw observations and a regenerated report as `relaywatch-bot`.

## Done
- Collector, append-only store, analyzer (outage / config-change / drift), Markdown + JSON report with an auto-generated summary.
- 17 unit tests pass (`npm test`); the workflow runs them before every collection.
- First observations 2026-12-11 from two vantage points: `manual-pc` (10:22 and 10:24 UTC) and `github-actions-us` (10:42 UTC, first scheduled-workflow run, succeeded).
- Finding: relay1 advertises `retention.inboxDays = 3`; relay2–5 advertise 30. Seen from both vantage points.

## Retention test (started 2026-12-11 11:40 UTC)
One throw-away inbox per node, one test message each, listed every 3 h without marking read (`scripts/retention-probe.mjs`).
Public record: `data/retention/start.json`, checks: `data/retention/checks.jsonl`. Inbox keys: repo secret `RETENTION_KEYS` (never committed).
Expected result ~2026-12-15: does relay1's message disappear around 72 h while relay2–5 keep theirs?

## MVP metric (from the brief)
| Criterion | Status |
|---|---|
| ≥14 days of stored snapshots for all reachable nodes | In progress — collection started 2026-12-11; 14 days ≈ 2026-12-25 |
| ≥1 config-drift case detected and documented with evidence | ✅ relay1 inboxDays (`reports/REPORT.md`) |
| Zero alerts not traceable to a raw observation | ✅ enforced by test 13 |

## Next
1. Second observer in another region, so outages can be told apart from one network path's problems.
2. Static history page (timeline per node) over `reports/events.json`.
3. Decide whether to tell TapeRelay about the relay1 drift (needs approval).


## Not inspected
- TapeAudit (github.com/fahad3235/tapeaudit): GitHub rate limits + repo not enabled for this session. No overlap expected, unconfirmed.
- tapeout-knowledge-pack.md: not found.
