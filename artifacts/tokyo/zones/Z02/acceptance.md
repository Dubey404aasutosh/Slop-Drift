# Z02 - Northwest backdrop belt - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

Z02 is accepted. All 30 members have their own current
`sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` and
`solid-probe.cjs` evidence, a visual review, and a `verdict.md`. The generated
`rollup.md` remains the batch triage record; this file is the zone-level
acceptance record.

## Members (30/30)

| Sector | Role | Structure | Void | Placement | FR-003 | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| A01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/A01/verdict.md) |
| B01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/B01/verdict.md) |
| C01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/C01/verdict.md) |
| D01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/D01/verdict.md) |
| E01 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/E01/verdict.md) |
| A02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/A02/verdict.md) |
| B02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/B02/verdict.md) |
| C02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/C02/verdict.md) |
| D02 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/D02/verdict.md) |
| E02 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/E02/verdict.md) |
| A03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/A03/verdict.md) |
| B03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/B03/verdict.md) |
| C03 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/C03/verdict.md) |
| D03 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/D03/verdict.md) |
| E03 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/E03/verdict.md) |
| A04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/A04/verdict.md) |
| B04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/B04/verdict.md) |
| C04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/C04/verdict.md) |
| D04 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/D04/verdict.md) |
| E04 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/E04/verdict.md) |
| A05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/A05/verdict.md) |
| B05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/B05/verdict.md) |
| C05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/C05/verdict.md) |
| D05 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/D05/verdict.md) |
| E05 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/E05/verdict.md) |
| A06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/A06/verdict.md) |
| B06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/B06/verdict.md) |
| C06 | backdrop | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/C06/verdict.md) |
| D06 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/D06/verdict.md) |
| E06 | highway | PASS | PASS (289/289) | PASS | PASS (0 owned) | [verdict](../../sectors/E06/verdict.md) |

## Zone gate

- Structure: **30/30** pass; **820** station samples; 0 obstacle hits,
  0 in-corridor barriers, 0 wheel-line gaps, 0 height
  mismatches, 0 terminal gaps, 0 junction overlaps,
  0.00 m max sink, 0 off-road. The seven highway members
  (E02, D03, E03, D04, D05, D06, E06) are the underground road 2 carriageway at
  y -9 m; the 23 backdrop members have no carriageway in-sector.
- Void: **30/30** pass; 8,670/8,670 rays covered (30 x 289);
  0 voids, 0 sinks. Surface range
  **-0.38 to -0.35 m**.
  **7,156** cells on the Tokyo city floor (#232830) at -0.38 m; **1,514** cells on the Mesh (#ffffff) at -0.35 m. Both are solid top surfaces; the tunnel
  ceiling is below them at -2.82 m and is never the first hit. There is no water
  surface in A01-E06.
- Placement: **30/30** pass; **1,164/1,164** registered footprints,
  **9,036/9,036** physical solids,
  **19/19** corner aprons,
  0 road intrusions, 0 sector intrusions,
  0 skipped kiosks. `physicalCount === solidCount === 9,036`.
- FR-003: **30/30** pass; **0** Z02-owned indexed solids
  (0 self, 0 masked, 0 missed,
  0 not indexed). The tunnel shell is non-collidable render
  geometry and the 23 backdrops own no solids, so the zone has nothing to
  index; map-wide
  **9,036/9,036** indexed,
  8,754 self, 282 masked, **0 no answer**,
  **0 not indexed**; **214/214**
  declared colliders answer.
- Visual: the zone contact sheet and the per-sector stills read as a lit
  underground expressway under a continuous city plate, with the skyline beyond.
  The close tunnel stills in D05/E03/D06/E06 exposed three defects, all fixed at
  source in this pass: floating lamp spheres, a wall-joint slit on the C05 curve,
  and a portrait exit sign floating off the lining. The 23 backdrop members are
  the accepted `Tokyo city floor` (#232830) plate at -0.38 m and the white paving
  lid at -0.35 m over the tunnel, both solid. All 23 use `sector-interior` batch
  street stills because no above-ground carriageway is within the 700 m vantage
  search; these are documentation views, not player views. Fifteen of the 23
  have 0 sightline stations within 300 m; the other eight sample road 2 or a
  nearby carriageway. Across the 15 sectors with stations (the 7 highway plus 8
  backdrop), the probe samples 1,500 stations in total, with
  **0 visible / 0 clear** targets; every target is blocked by instanced massing.
- Performance: every batch still and survey still is under the 900-call /
  750,000-triangle ceiling. The heaviest street view is D06
  street 405 / 496,172; the heaviest
  triangle view is D05 road-2-7656 400 / 521,666,
  inside the accepted band (top 660/557,266 C11, street 800/684,194 C12).

## Integrated evidence

- Regression: **75-sector** `REGRESSION_MODE=compare` is **overall PASS**.
  The 30 Z02 rows were appended additively; the 45 frozen rows are unchanged.
  The Z02 rows were frozen before the three tunnel fixes; the current top and
  overview counts remain inside the +/-5% gate, and the visual fixes are the
  accepted state. No accepted row was re-derived.
- Stitch: **120 seams x 18,600/18,600 rays covered x
  0 voids x 0 sinks**
  (y -1.37 to 111.63). Z02 adds 49 seams to
  the 71-seam Z01 union; the 71 pre-existing seams are unchanged. Stitched plates
  are **2,403 / 1,296,128** (top) and
  **3,742 / 1,805,928** (overview).
- Baseline: 30 rows added to `regression/accepted-baseline.json` from the
  current survey files; no accepted row re-derived. Documented in
  `../../baseline-provenance.md`.
- Harness: `zone-survey.cjs` skips only true sub-surface stations
  (`f.y < -2`) and shoots road-less backdrop stills from the nearest real
  carriageway; if no above-ground road is within 700 m it falls back to
  `sector-interior`, which is documentation, not a player view. Both are
  evidence-only and touch no baseline row.

## Changes in this pass

- `9fc0b84` - tunnel luminaires: the 0.98 m spheres at y 4.73 m (tops 0.73 m
  below the ceiling) became surface-mounted 2.2 x 0.28 x 0.72 m housings at
  y 5.72 m with lit undersides at y 5.55 m and a 62-power warm glow.
- `3727ff8` - tunnel wall joint seal: the 9 m wall and ceiling boxes had 0.25 m
  end overlap; the offset chord on the C05 curve opened a thin vertical slit.
  The overlap is now 1.2 m. C05 re-probes at 0 visible / 0 clear.
- `cc22e54` - tunnel exit signs: the 1.5 x 2.8 m portrait panel carrying a
  512 x 144 horizontal texture, floating 0.2 m off the lining, became a
  2.4 x 0.68 m horizontal plate in the teal-stripe plane at 2.11-2.79 m,
  flush to the wall and above the barrier.
- No collider was added or removed by any of the three fixes. Evidence was
  re-run at `cc22e54`.

## Next

Z03 (F1-I6, 24 sectors: 11 active, 13 backdrop) and Z04 (J1-L6, 18 sectors:
4 active, 14 backdrop) are accepted on their branches and merge next; then
Z05-Z10. After Z02, 163 sectors remain: 70 active, 81 backdrop, 12 water.
