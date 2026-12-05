# Z05 — East waterfront approach

Batch survey 2026-12-04T19:05:57.342Z · High 1280x720 · 12/12 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| M01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M02 | highway | PASS | PASS (289/289) | PASS | PASS (24/0/0) | OK | **CANDIDATE** |
| N02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| M03 | highway | PASS | PASS (289/289) | PASS | PASS (29/0/0) | OK | **CANDIDATE** |
| N03 | highway | PASS | PASS (289/289) | PASS | PASS (39/0/0) | OK | **CANDIDATE** |
| M04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| N04 | highway | PASS | PASS (289/289) | PASS | PASS (47/0/0) | OK | **CANDIDATE** |
| M05 | highway | PASS | PASS (289/289) | PASS | PASS (23/0/0) | OK | **CANDIDATE** |
| N05 | highway | PASS | PASS (289/289) | PASS | PASS (25/0/0) | OK | **CANDIDATE** |
| M06 | highway | PASS | PASS (289/289) | PASS | PASS (67/0/0) | OK | **CANDIDATE** |
| N06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **12** / 12
- blocked: **0**
- structure pass: **12** / 12
- void pass: **12** / 12 (0 voids, 0 sinks across the zone)
- placement pass: **12** / 12
- FR-003 slice pass: **12** / 12 (254 solids)
- station samples: **843**
- wall time in sectors: **26.6 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
