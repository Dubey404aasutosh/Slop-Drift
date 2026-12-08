# Z10 — South central active belt

Batch survey 2026-12-05T05:37:12.562Z · High 1280x720 · 17/17 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| I13 | link | PASS | PASS (289/289) | PASS | PASS (54/0/0) | OK | **CANDIDATE** |
| F14 | tour | PASS | PASS (289/289) | PASS | PASS (15/0/0) | OK | **CANDIDATE** |
| G14 | tour | PASS | PASS (289/289) | PASS | PASS (71/0/0) | OK | **CANDIDATE** |
| H14 | port | PASS | PASS (289/289) | PASS | PASS (18/0/0) | OK | **CANDIDATE** |
| I14 | port | PASS | PASS (289/289) | PASS | PASS (36/0/0) | OK | **CANDIDATE** |
| F15 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G15 | tour | PASS | PASS (289/289) | PASS | PASS (17/0/0) | OK | **CANDIDATE** |
| H15 | tour | PASS | PASS (289/289) | PASS | PASS (41/0/0) | OK | **CANDIDATE** |
| I15 | link | PASS | PASS (289/289) | PASS | PASS (3/0/0) | OK | **CANDIDATE** |
| F16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G16 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| H16 | tour | PASS | PASS (289/289) | PASS | PASS (65/0/0) | OK | **CANDIDATE** |
| I16 | link | PASS | PASS (289/289) | PASS | PASS (59/0/0) | OK | **CANDIDATE** |
| F17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| G17 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| H17 | tour | PASS | PASS (289/289) | PASS | PASS (8/0/0) | OK | **CANDIDATE** |
| I17 | tour | PASS | PASS (289/289) | PASS | PASS (64/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **17** / 17
- blocked: **0**
- structure pass: **17** / 17
- void pass: **17** / 17 (0 voids, 0 sinks across the zone)
- placement pass: **17** / 17
- FR-003 slice pass: **17** / 17 (451 solids)
- station samples: **1450**
- wall time in sectors: **10.9 s**

Anchors: none.

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
