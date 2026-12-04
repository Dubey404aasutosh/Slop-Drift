# Z04 — Northeast backdrop belt

Batch survey 2026-12-04T17:13:02.353Z · High 1280x720 · 18/18 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| J01 | highway | PASS | PASS (289/289) | PASS | PASS (47/0/0) | OK | **CANDIDATE** |
| K01 | highway | PASS | PASS (289/289) | PASS | PASS (41/0/0) | OK | **CANDIDATE** |
| L01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K02 | highway | PASS | PASS (289/289) | PASS | PASS (11/0/0) | OK | **CANDIDATE** |
| L02 | highway | PASS | PASS (289/289) | PASS | PASS (54/0/0) | OK | **CANDIDATE** |
| J03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L06 | backdrop | PASS | PASS (289/289) | PASS | PASS (1/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **18** / 18
- blocked: **0**
- structure pass: **18** / 18
- void pass: **18** / 18 (0 voids, 0 sinks across the zone)
- placement pass: **18** / 18
- FR-003 slice pass: **18** / 18 (154 solids)
- station samples: **514**
- wall time in sectors: **16.5 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
