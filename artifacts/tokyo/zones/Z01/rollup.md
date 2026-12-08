# Z01 — Hairpin and expressway frontier

Batch survey 2026-12-04T10:46:09.986Z · High 1280x720 · 11/11 members

One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.

| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |
|---|---|---|---|---|---|---|---|
| K07 | highway | PASS | PASS (289/289) | PASS | PASS (73/0/0) | OK | **CANDIDATE** |
| L07 | highway | PASS | PASS (289/289) | PASS | PASS (56/0/0) | OK | **CANDIDATE** |
| J08 | highway | PASS | PASS (289/289) | PASS | PASS (41/0/0) | OK | **CANDIDATE** |
| K08 | tour | PASS | PASS (289/289) | PASS | PASS (57/0/0) | OK | **CANDIDATE** |
| L08 | tour | PASS | PASS (289/289) | PASS | PASS (11/0/0) | OK | **CANDIDATE** |
| J09 | tour | PASS | PASS (289/289) | PASS | PASS (46/0/0) | OK | **CANDIDATE** |
| K09 | tour | PASS | PASS (289/289) | PASS | PASS (44/0/0) | OK | **CANDIDATE** |
| L09 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| J10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| K10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |
| L10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0/0/0) | OK | **CANDIDATE** |

## Summary

- candidate: **11** / 11
- blocked: **0**
- structure pass: **11** / 11
- void pass: **11** / 11 (0 voids, 0 sinks across the zone)
- placement pass: **11** / 11
- FR-003 slice pass: **11** / 11 (328 solids)
- station samples: **1194**
- wall time in sectors: **35.7 s**

Anchors: J07 (accepted baseline).

## Next

1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.
2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.
3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.
