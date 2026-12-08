# Z06 — West and southwest active ring

Batch survey 2026-12-04T22:59:16.238Z · High 1280x720 · 21/21 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| A07 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B07 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| C07 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D07 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E07 | highway | PASS | PASS (289/289) | PASS | PASS (14/0/0) | OK | **CANDIDATE** |
| F07 | tour | PASS | PASS (289/289) | PASS | PASS (52/0/0) | OK | **CANDIDATE** |
| G07 | tour | PASS | PASS (289/289) | PASS | PASS (49/0/0) | OK | **CANDIDATE** |
| A08 | tour | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B08 | tour | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| D08 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| E08 | highway | PASS | PASS (289/289) | PASS | PASS (52/0/0) | OK | **CANDIDATE** |
| F08 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G08 | backdrop | PASS | PASS (289/289) | PASS | PASS (6/0/0) | OK | **CANDIDATE** |
| A09 | tour | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| B09 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| A10 | core | PASS | PASS (289/289) | PASS | PASS (177/11/0) | OK | **CANDIDATE** |
| B10 | core | PASS | PASS (289/289) | PASS | PASS (260/15/0) | OK | **CANDIDATE** |
| A11 | core | PASS | PASS (289/289) | PASS | PASS (211/14/0) | OK | **CANDIDATE** |
| B11 | core | PASS | PASS (289/289) | PASS | PASS (166/5/0) | OK | **CANDIDATE** |
| A12 | tour | PASS | PASS (289/289) | PASS | PASS (45/1/0) | OK | **CANDIDATE** |
| B12 | core | PASS | PASS (289/289) | PASS | PASS (197/10/0) | OK | **CANDIDATE** |

## Summary

- candidate: **21** / 21
- blocked: **0**
- structure pass: **21** / 21
- void pass: **21** / 21 (0 voids, 0 sinks across the zone)
- placement pass: **21** / 21
- FR-003 slice pass: **21** / 21 (1285 solids)
- station samples: **2783**
- wall time in sectors: **12.8 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
