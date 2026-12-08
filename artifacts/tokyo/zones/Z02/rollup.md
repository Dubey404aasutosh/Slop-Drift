# Z02 — Northwest backdrop belt

Batch survey 2026-12-04T15:47:08.649Z · High 1280x720 · 30/30 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| A01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E02 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D03 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E03 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D04 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D05 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D06 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E06 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **30** / 30
- blocked: **0**
- structure pass: **30** / 30
- void pass: **30** / 30 (0 voids, 0 sinks across the zone)
- placement pass: **30** / 30
- FR-003 slice pass: **30** / 30 (0 solids)
- station samples: **820**
- wall time in sectors: **52.0 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
