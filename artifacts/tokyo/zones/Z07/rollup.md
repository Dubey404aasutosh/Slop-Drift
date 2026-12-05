# Z07 — Southeast active belt

Batch survey 2026-12-04T23:36:32.482Z · High 1280x720 · 24/24 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| I10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| I11 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| I12 | port | PASS | PASS (289/289) | PASS | PASS (89/0/0) | OK | **CANDIDATE** |
| J11 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K11 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L11 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J12 | port | PASS | PASS (289/289) | PASS | PASS (70/0/0) | OK | **CANDIDATE** |
| K12 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L12 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J13 | port | PASS | PASS (289/289) | PASS | PASS (97/0/0) | OK | **CANDIDATE** |
| K13 | port | PASS | PASS (289/289) | PASS | PASS (26/0/0) | OK | **CANDIDATE** |
| L13 | port | PASS | PASS (289/289) | PASS | PASS (20/0/0) | OK | **CANDIDATE** |
| J14 | port | PASS | PASS (289/289) | PASS | PASS (115/0/0) | OK | **CANDIDATE** |
| K14 | port | PASS | PASS (289/289) | PASS | PASS (45/0/0) | OK | **CANDIDATE** |
| L14 | port | PASS | PASS (289/289) | PASS | PASS (24/0/0) | OK | **CANDIDATE** |
| J15 | tour | PASS | PASS (289/289) | PASS | PASS (143/9/0) | OK | **CANDIDATE** |
| K15 | link | PASS | PASS (289/289) | PASS | PASS (32/0/0) | OK | **CANDIDATE** |
| L15 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J16 | tour | PASS | PASS (289/289) | PASS | PASS (38/0/0) | OK | **CANDIDATE** |
| K16 | tour | PASS | PASS (289/289) | PASS | PASS (25/0/0) | OK | **CANDIDATE** |
| L16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J17 | tour | PASS | PASS (289/289) | PASS | PASS (46/0/0) | OK | **CANDIDATE** |
| K17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **24** / 24
- blocked: **0**
- structure pass: **24** / 24
- void pass: **24** / 24 (0 voids, 0 sinks across the zone)
- placement pass: **24** / 24
- FR-003 slice pass: **24** / 24 (779 solids)
- station samples: **3177**
- wall time in sectors: **15.4 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
