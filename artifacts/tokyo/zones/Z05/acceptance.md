# Z05 - East waterfront approach - acceptance

Verdict: **pass** (2026-12-05, base commit `46cd978`, profile High, 1280x720).

**Z05: 12/12 accepted** · **zone complete**

All 12 members of zone Z05 (7 active `highway` sectors `M02`, `M03`, `N03`, `N04`, `M05`, `N05`, `M06`; 5 `backdrop` sectors `M01`, `N01`, `N02`, `M04`, `N06`; 0 water; no anchors - matching the frozen plan) have current `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs`, and `solid-probe.cjs` evidence, a visual review of the stills, and a per-sector `verdict.md`. The generated [rollup.md](rollup.md) remains the batch triage record; this file is the zone-level acceptance record.

## Members (12/12)

| Sector | Role | Structure | Void | Sightline | Perf (max survey/batch) | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| M01 | backdrop | PASS (0 stn) | PASS (289/289) | 60 stn / 0v/0c | 71 / 205,234 (top) | [verdict](../../sectors/M01/verdict.md) |
| N01 | backdrop | PASS (0 stn) | PASS (289/289) | 0 stn / 0v/0c | 58 / 195,946 (top) | [verdict](../../sectors/N01/verdict.md) |
| M02 | highway | PASS (87 stn) | PASS (289/289) | 117 stn / 0v/0c | 460 / 583,564 (street-left) | [verdict](../../sectors/M02/verdict.md) |
| N02 | backdrop | PASS (0 stn) | PASS (289/289) | 72 stn / 0v/0c | 125 / 218,690 (overview) | [verdict](../../sectors/N02/verdict.md) |
| M03 | highway | PASS (99 stn) | PASS (289/289) | 146 stn / 0v/0c | 509 / 601,752 (street-left) | [verdict](../../sectors/M03/verdict.md) |
| N03 | highway | PASS (121 stn) | PASS (289/289) | 112 stn / 1v/0c | 470 / 561,172 (street-left) | [verdict](../../sectors/N03/verdict.md) |
| M04 | backdrop | PASS (0 stn) | PASS (289/289) | 129 stn / 0v/0c | 229 / 352,906 (batch-street) | [verdict](../../sectors/M04/verdict.md) |
| N04 | highway | PASS (160 stn) | PASS (289/289) | 125 stn / 0v/0c | 381 / 435,306 (street-back) | [verdict](../../sectors/N04/verdict.md) |
| M05 | highway | PASS (74 stn) | PASS (289/289) | 125 stn / 1v/1c | 357 / 378,722 (street-back) | [verdict](../../sectors/M05/verdict.md) |
| N05 | highway | PASS (87 stn) | PASS (289/289) | 115 stn / 0v/0c | 363 / 402,116 (street-back) | [verdict](../../sectors/N05/verdict.md) |
| M06 | highway | PASS (215 stn) | PASS (289/289) | 133 stn / 0v/0c | 550 / 576,040 (street-back) | [verdict](../../sectors/M06/verdict.md) |
| N06 | backdrop | PASS (0 stn) | PASS (289/289) | 93 stn / 1v/1c | 228 / 273,106 (overview) | [verdict](../../sectors/N06/verdict.md) |

## Zone gate & totals

- **Structure:** **12/12** pass; **843** road station samples across the 7 active `highway` sectors (`M02` 87, `M03` 99, `N03` 121, `N04` 160, `M05` 74, `N05` 87, `M06` 215 along Metropolitan Expressway, road 2, flat at y 19.00, **1,703.2 m** in-sector) and **424** raised barrier samples (8.5 m asphalt edge, 9.55-9.55 m shoulder rail, 0 openings, 0 gaps); **0** obstacle hits, **0** barrier intrusions, **0** wheel-line ground gaps, **0** terminal gates in sweep, **0** centreline height mismatches, **0** same-height junction overlaps, **0.00 m** max sink, **0** off-road samples, **0** parking slots, **0** skipped kiosks.
- **Void:** **12/12** pass; **3,468/3,468** downward rays covered (`12 x 289`, 19 m inset, from y 300), **0** voids, **0** sinks (no surface below `-1.5 m`). The five backdrops land only on the `-0.38 m` `Tokyo city floor` (`#232830`, `z -3520..3380`) and the `-0.35 m` coarse ground plane (`M01`/`N01` are 289/289 city floor); the seven highway sectors span `-0.38` up to **107.37 m** over the expressway decks and building roofs, with 289/289 hits in every member.
- **Placement & FR-003:** **12/12** pass; **254/254** Z05-owned solids answer at their own footprint (`M02` 24, `M03` 29, `N03` 39, `N04` 47, `M05` 23, `N05` 25, `M06` 67; 0 masked, 0 missed, 0 not indexed). Map-wide `solid-probe.cjs` passes: **9,036/9,036** indexed solids in their collision buckets (`8,754` self, `282` masked, **0** no answer), **1,164/1,164** registered footprints physically present (`0` road intrusions, `0` sector intrusions, `19/19` corner aprons), **214/214** declared colliders answering (`0` failing), `indexedSolids === physicalCount === solidCount === 9,036`.
- **Sightline & visual:** **1,227** road stations sampled within 300 m across the 12 sectors; **3 visible / 2 clear**.
  - `N03`: target (3441.6, -2856.0) from road 2 station 3552 (9.2 m inside the south boundary), **solidBlocked true** - visible but stopped by collision geometry at wheel height.
  - `M05`: target (3067.2, -2052.8) from road 2 station 2912 at the north edge of the deck, **solidBlocked false** - clear onto the open expressway/junction apron, road surface itself, not bare ground.
  - `N06`: target (3224.0, -1678.4) from road 2 station 2648 (146.0 m west of the boundary), **solidBlocked false** - clear onto the covered -0.35 m map-edge apron behind the frontage, the accepted L01/N02/M04 backdrop treatment.
  - All other 9 sectors record `0 visible / 0 clear` (with `N01` having 0 stations within 300 m). Reviewed [contact.jpg](contact.jpg), all 12 `views/zone/sheet.jpg` sheets, and per-sector `top`/`clay`/`plan`/`overview`/`road-*`/`street-*`/`sight-*`/`edge-*` stills: no seams, floating geometry, missing plate, unlit holes, barrier gaps, or bare interior blocks exposed to any carriageway. `M01`/`N01` are the intentionally empty map-edge apron rows; their edge stills show the continuous expressway parapet and skyline plate.
- **Performance:** All 12 sectors sit comfortably inside the `900` draw call / `750,000` triangle ceiling with no new draw bucket.
  - Max survey still: `M06` `street-back` at **550 calls / 576,040 triangles**.
  - Max batch still: `M06` `overview` at **286 / 284,874** (calls); `M04` `street` at **229 / 352,906** (triangles).
  - Max sightline edge still: `M05` `edge-n` at **546 / 592,246**.
  - Heaviest headroom: `M06` `street-back` still has 350 calls / 173,960 triangles under the ceiling.

## Source changes

- **None.** All 12 Z05 sectors pass on base commit `46cd978` without modifying `src/`.
- No thresholds, ceilings, map grid, sector IDs, `SURVEY_FOV`, or zone definitions were changed.

## Map-wide gates

- **Regression:** `REGRESSION_MODE=accept` appended the 12 Z05 rows to `artifacts/tokyo/regression/accepted-baseline.json` (117 -> **129**), leaving every frozen row byte-identical. `REGRESSION_MODE=compare` is **overall PASS for 129 sectors**, 0 removed, all Z05 rows at 0.0% drift.
- **Stitch:** **224 seams**, **34,720/34,720** rays covered, **0 voids**, **0 sinks** (16 internal seams + 6 west seams to accepted `L01`-`L06`; the 2 south seams to Z08 `M07`/`N07` are deferred until Z08 is accepted). Stitched plates: `stitch-top` **2,403 calls / 1,296,128 triangles**, `stitch-overview` **3,742 / 1,805,928**.

## Evidence commands

- `npm run build`
- `node artifacts/tokyo/zone-survey.cjs Z05` (writes `artifacts/tokyo/zones/Z05/rollup.md`, `contact.jpg`, `survey.json`, `evidence-summary.json`, and per-sector `views/zone/` stills)
- Per-sector sequential PowerShell loops across `M01 N01 M02 N02 M03 N03 M04 N04 M05 N05 M06 N06` (logs stored in `artifacts/tokyo/zones/Z05/log-{survey,void,sight}-<ID>.txt`, all exit 0):
  - `node artifacts/tokyo/sector-survey.cjs <ID>` (12/12 pass)
  - `node artifacts/tokyo/void-probe.cjs <ID>` (12/12 pass, 3,468/3,468 rays)
  - `node artifacts/tokyo/sector-sightline.cjs <ID>` (12/12 pass, 1,227 stations, 3 visible / 2 clear)
- `node artifacts/tokyo/solid-probe.cjs` (log `artifacts/tokyo/zones/Z05/log-solid.txt`, exit 0, 9,036/9,036 indexed, 214/214 declared colliders)
- `REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs` then `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (129-sector overall PASS)
- `node artifacts/tokyo/stitch-probe.cjs` (224 seams, 34,720/34,720 covered, 0 voids, 0 sinks)

## Residual risk for map-wide regression / stitch

1. **Two south seams deferred:** `M06`/`N06` -> Z08 `M07`/`N07` (`z -1600`) cannot be stitched until Z08 is accepted. The 16 internal seams and the 6 west seams to `L01`-`L06` are covered by this pass.
2. **`M01`/`N01` map-edge rows:** both are intentionally empty of city tiles (survey `audit: null`, 0 instances/solids/glows, 0 road stations in-sector). Their 289/289 void rays land on the -0.38 m `Tokyo city floor`; the north/east edges face the map envelope and are not stitched.
3. **`N03` visible-but-not-clear point:** the single visible sightline target is solid-blocked at wheel height; `sight-1.jpg` shows the deck/parapet corner, not exposed floor.
4. **`M05` and `N06` clear points:** `M05` is the open deck/apron road surface; `N06` is the covered -0.35 m map-edge apron behind the M06 frontage (accepted L01/N02/M04 backdrop treatment, enclosed and non-driveable).
5. **Performance headroom:** `M06` `street-back` 550 / 576,040 and `M05` `edge-n` 546 / 592,246 are the heaviest views; both stay inside 900 / 750,000.
