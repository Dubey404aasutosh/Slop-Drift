# Z03 — North central active belt

Batch survey 2026-12-04T18:37:40.213Z · High 1280x720 · 24/24 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| F01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G01 | backdrop | PASS | PASS (289/289) | PASS | PASS (3/0/0) | OK | **CANDIDATE** |
| H01 | highway | PASS | PASS (289/289) | PASS | PASS (28/0/0) | OK | **CANDIDATE** |
| I01 | highway | PASS | PASS (289/289) | PASS | PASS (52/0/0) | OK | **CANDIDATE** |
| F02 | highway | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G02 | highway | PASS | PASS (289/289) | PASS | PASS (31/0/0) | OK | **CANDIDATE** |
| H02 | highway | PASS | PASS (289/289) | PASS | PASS (35/0/0) | OK | **CANDIDATE** |
| I02 | link | PASS | PASS (289/289) | PASS | PASS (49/0/0) | OK | **CANDIDATE** |
| F03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| H03 | backdrop | PASS | PASS (289/289) | PASS | PASS (5/0/0) | OK | **CANDIDATE** |
| I03 | link | PASS | PASS (289/289) | PASS | PASS (47/0/0) | OK | **CANDIDATE** |
| F04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| H04 | link | PASS | PASS (289/289) | PASS | PASS (44/0/0) | OK | **CANDIDATE** |
| I04 | link | PASS | PASS (289/289) | PASS | PASS (4/0/0) | OK | **CANDIDATE** |
| F05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| H05 | link | PASS | PASS (289/289) | PASS | PASS (49/0/0) | OK | **CANDIDATE** |
| I05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| F06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| H06 | link | PASS | PASS (289/289) | PASS | PASS (52/0/0) | OK | **CANDIDATE** |
| I06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **24** / 24
- blocked: **0**
- structure pass: **24** / 24
- void pass: **24** / 24 (0 voids, 0 sinks across the zone)
- placement pass: **24** / 24
- FR-003 slice pass: **24** / 24 (399 solids)
- station samples: **1479**
- wall time in sectors: **58.5 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
