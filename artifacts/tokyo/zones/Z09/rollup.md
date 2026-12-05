# Z09 — Southwest backdrop belt

Batch survey 2026-12-05T04:44:34.935Z · High 1280x720 · 25/25 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| A13 | tour | PASS | PASS (289/289) | PASS | PASS (120/13/0) | OK | **CANDIDATE** |
| B13 | core | PASS | PASS (289/289) | PASS | PASS (182/16/0) | OK | **CANDIDATE** |
| C13 | core | PASS | PASS (289/289) | PASS | PASS (160/12/0) | OK | **CANDIDATE** |
| D13 | backdrop | PASS | PASS (289/289) | PASS | PASS (2/0/0) | OK | **CANDIDATE** |
| E13 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A14 | tour | PASS | PASS (289/289) | PASS | PASS (28/2/0) | OK | **CANDIDATE** |
| B14 | tour | PASS | PASS (289/289) | PASS | PASS (136/1/0) | OK | **CANDIDATE** |
| C14 | tour | PASS | PASS (289/289) | PASS | PASS (117/0/0) | OK | **CANDIDATE** |
| D14 | backdrop | PASS | PASS (289/289) | PASS | PASS (13/0/0) | OK | **CANDIDATE** |
| E14 | tour | PASS | PASS (289/289) | PASS | PASS (150/6/0) | OK | **CANDIDATE** |
| A15 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B15 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C15 | backdrop | PASS | PASS (289/289) | PASS | PASS (13/0/0) | OK | **CANDIDATE** |
| D15 | tour | PASS | PASS (289/289) | PASS | PASS (99/11/0) | OK | **CANDIDATE** |
| E15 | tour | PASS | PASS (289/289) | PASS | PASS (12/0/0) | OK | **CANDIDATE** |
| A16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **25** / 25
- blocked: **0**
- structure pass: **25** / 25
- void pass: **25** / 25 (0 voids, 0 sinks across the zone)
- placement pass: **25** / 25
- FR-003 slice pass: **25** / 25 (1093 solids)
- station samples: **1230**
- wall time in sectors: **12.8 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
