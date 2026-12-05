# Z08 — East water and backdrop belt

Batch survey 2026-12-05T00:16:40.721Z · High 1280x720 · 22/22 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| M07 | highway | PASS | PASS (289/289) | PASS | PASS (5/0/0) | OK | **CANDIDATE** |
| N07 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M08 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N08 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M09 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N09 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M11 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N11 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M12 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N12 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M13 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N13 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M14 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N14 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M15 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N15 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M16 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N16 | water | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **22** / 22
- blocked: **0**
- structure pass: **22** / 22
- void pass: **22** / 22 (0 voids, 0 sinks across the zone)
- placement pass: **22** / 22
- FR-003 slice pass: **22** / 22 (5 solids)
- station samples: **17**
- wall time in sectors: **12.9 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
