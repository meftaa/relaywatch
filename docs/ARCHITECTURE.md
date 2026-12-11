# Architecture

```
scripts/collect.mjs ──► src/collect.js (observe: fetch, time, keep body ≤64 KiB, sha256, id)
                         │  errors and timeouts are stored as observations, never dropped
                         ▼
             data/observations/YYYY-MM-DD.jsonl   (append-only, one JSON line per check)
                         │
scripts/analyze.mjs ──► src/analyze.js (pure) ──► reports/events.json, reports/REPORT.md
                         └─ src/normalize.js (parseInfo, flatten, diff)
```

- **Raw first.** Observations are never rewritten. Reports are derived and can be regenerated from raw data at any time.
- **Traceable.** Observation id = sha256(observer | url | time | body hash)[:24]. Every event carries `evidence` ids and the files that hold them.
- **Vantage points are separate.** `observer` is part of every record; outages are never merged across observers.
- **Pure analysis.** `analyze()` has no I/O, so every rule is unit-tested with fixtures.
- **Targets are hardcoded,** not read from the network directory, so a node missing from the directory is still checked.

Storage cost: ~11 checks × ~1.6 KB ≈ 18 KB per round; every 3 h ≈ 150 KB/day ≈ 55 MB/year as plain JSONL in git.
