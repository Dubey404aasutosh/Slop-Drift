# Z01 - Hairpin and expressway frontier - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

The pilot zone is accepted. All 11 members have their own current
`sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` and
`solid-probe.cjs` evidence, a visual review, and a `verdict.md`. The generated
`rollup.md` remains the batch triage record; this file is the zone-level
acceptance record.

## Members (11/11)

| Sector | Role | Structure | Void | Placement | FR-003 | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| K07 | highway | PASS | PASS (289/289) | PASS | PASS (73/73) | [verdict](../../sectors/K07/verdict.md) |
| L07 | highway | PASS | PASS (289/289) | PASS | PASS (56/56) | [verdict](../../sectors/L07/verdict.md) |
| J08 | highway | PASS | PASS (289/289) | PASS | PASS (41/41) | [verdict](../../sectors/J08/verdict.md) |
| K08 | tour | PASS | PASS (289/289) | PASS | PASS (57/57) | [verdict](../../sectors/K08/verdict.md) |
| L08 | tour | PASS | PASS (289/289) | PASS | PASS (11/11) | [verdict](../../sectors/L08/verdict.md) |
| J09 | tour | PASS | PASS (289/289) | PASS | PASS (46/46) | [verdict](../../sectors/J09/verdict.md) |
| K09 | tour | PASS | PASS (289/289) | PASS | PASS (44/44) | [verdict](../../sectors/K09/verdict.md) |
| L09 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/L09/verdict.md) |
| J10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/J10/verdict.md) |
| K10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/K10/verdict.md) |
| L10 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/L10/verdict.md) |

## Zone gate

- Structure: **11/11** pass; **1,194** station samples; 0 obstacle hits,
  0 in-corridor barriers, 0 wheel-line gaps, 0 height mismatches, 0 terminal
  gaps, 0 junction overlaps, 0.00 m max sink, 0 off-road.
- Void: **11/11** pass; 3,179/3,179 rays covered (11 x 289); 0 voids, 0 sinks.
  Every clear sightline lands on the covered -0.35 m ground plane or the
  -0.38 m `Tokyo city floor` outer apron.
- Placement: **11/11** pass; 1,164/1,164 registered footprints, 9,036/9,036
  physical solids, 19/19 corner aprons, 0 road/sector intrusions.
- FR-003: **11/11** pass; **328** sector-owned solids answer at their own
  footprint, 0 missed, 0 not indexed; map-wide 9,036/9,036 and 214/214
  declared colliders.
- Visual: the zone contact sheet and the per-sector road/edge stills read as a
  lit road over a covered outer apron with the skyline beyond. The four
  backdrop members (L09/J10/K10/L10) are the accepted `Tokyo city floor`
  (#232830) edge treatment, solid at -0.38 m, not a void. L10's sightline
  station count is 0 because the nearest carriageway is 525 m away, outside
  the 300 m sampling radius; its 289/289 void grid is all solid city floor.
- Performance: every batch still is under the 900-call / 750,000-triangle
  ceiling; the heaviest survey still in the zone is L07 street-back at
  559 / 549,748, inside the accepted band (top 660/557,266 C11, street
  800/684,194 C12).

## Integrated evidence

- Regression: **45-sector** `REGRESSION_MODE=compare` is **overall PASS**.
  The 11 Z01 rows were appended additively; the 34 frozen rows are unchanged.
- Stitch: **71 seams x 11,005/11,005 rays covered x 0 voids x 0 sinks**
  (y -1.37 to 111.63). Z01 adds 24 seams; the 52 pre-existing seams are
  unchanged. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).
- Baseline: 11 rows added to `regression/accepted-baseline.json` from the
  current survey files; no accepted row re-derived. Documented in
  `../../baseline-provenance.md`.
- Harness: the batch now shoots road-less backdrops from the nearest real
  carriageway instead of an unreachable camera inside the empty plate, and
  no longer deletes the sector-root survey stills. Both are evidence-only.

## Next

Z02 (A1-E6, 30 sectors: 7 active, 23 backdrop), then Z03-Z10. At the approved
quality bar each remaining zone is 3-4 hours of evidence, visual review and
verdicts; backdrop-heavy zones are faster.
