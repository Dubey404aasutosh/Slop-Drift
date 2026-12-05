# Z03 - North central active belt - acceptance

Verdict: **pass** (2026-12-04, base commit `8a32e14`; F02/G02 re-probed 2026-12-05 at `cc22e54`, profile High, 1280x720).

**Z03: 24/24 accepted** · **zone complete**.

All 24 frozen members of Z03 (`F01`-`I06`: 11 active — 5 `highway`, 6 `link`; 13 `backdrop`; 0 `water`; no anchors) have current `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs`, and `solid-probe.cjs` evidence at base commit `8a32e14`, with the two tunnel sectors `F02` and `G02` re-probed at `cc22e54` after the render-only tunnel fixes, reviewed stills, and individual `verdict.md` records. The generated `rollup.md` remains the batch triage record; this file is the zone-level acceptance record.

## Members (24/24)

| Sector | Role | Structure | Void | Sightline | Perf | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| F01 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/33c of 99) | PASS (max 77/211,708) | [verdict](../../sectors/F01/verdict.md) |
| G01 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (35v/29c of 113) | PASS (max 162/236,164) | [verdict](../../sectors/G01/verdict.md) |
| H01 | highway (active) | PASS (84 st) | PASS (289/289) | PASS (16v/1c of 157) | PASS (max 560/581,628) | [verdict](../../sectors/H01/verdict.md) |
| I01 | highway (active) | PASS (179 st) | PASS (289/289) | PASS (0v/0c of 159) | PASS (max 531/558,056) | [verdict](../../sectors/I01/verdict.md) |
| F02 | highway (active) | PASS (172 st) | PASS (289/289) | PASS (25v/24c of 131) | PASS (max 412/547,492) | [verdict](../../sectors/F02/verdict.md) |
| G02 | highway (active) | PASS (160 st) | PASS (289/289) | PASS (35v/28c of 118) | PASS (max 441/568,954) | [verdict](../../sectors/G02/verdict.md) |
| H02 | highway (active) | PASS (75 st) | PASS (289/289) | PASS (22v/6c of 199) | PASS (max 535/588,172) | [verdict](../../sectors/H02/verdict.md) |
| I02 | link (active) | PASS (162 st) | PASS (289/289) | PASS (1v/1c of 198) | PASS (max 577/595,244) | [verdict](../../sectors/I02/verdict.md) |
| F03 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 119) | PASS (max 88/214,184) | [verdict](../../sectors/F03/verdict.md) |
| G03 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/35c of 68) | PASS (max 72/207,686) | [verdict](../../sectors/G03/verdict.md) |
| H03 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 121) | PASS (max 181/231,772) | [verdict](../../sectors/H03/verdict.md) |
| I03 | link (active) | PASS (162 st) | PASS (289/289) | PASS (0v/0c of 116) | PASS (max 544/585,900) | [verdict](../../sectors/I03/verdict.md) |
| F04 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 23) | PASS (max 64/200,552) | [verdict](../../sectors/F04/verdict.md) |
| G04 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 52) | PASS (max 79/211,478) | [verdict](../../sectors/G04/verdict.md) |
| H04 | link (active) | PASS (152 st) | PASS (289/289) | PASS (0v/0c of 117) | PASS (max 511/558,804) | [verdict](../../sectors/H04/verdict.md) |
| I04 | link (active) | PASS (9 st) | PASS (289/289) | PASS (0v/0c of 114) | PASS (max 523/580,366) | [verdict](../../sectors/I04/verdict.md) |
| F05 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 0) | PASS (max 60/196,936) | [verdict](../../sectors/F05/verdict.md) |
| G05 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 88) | PASS (max 112/221,060) | [verdict](../../sectors/G05/verdict.md) |
| H05 | link (active) | PASS (162 st) | PASS (289/289) | PASS (0v/0c of 118) | PASS (max 510/545,142) | [verdict](../../sectors/H05/verdict.md) |
| I05 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 110) | PASS (max 168/237,182) | [verdict](../../sectors/I05/verdict.md) |
| F06 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 133) | PASS (max 77/209,598) | [verdict](../../sectors/F06/verdict.md) |
| G06 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 184) | PASS (max 173/231,728) | [verdict](../../sectors/G06/verdict.md) |
| H06 | link (active) | PASS (162 st) | PASS (289/289) | PASS (0v/0c of 200) | PASS (max 593/546,496) | [verdict](../../sectors/H06/verdict.md) |
| I06 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (5v/5c of 193) | PASS (max 186/252,466) | [verdict](../../sectors/I06/verdict.md) |

## Zone totals & gates

- Structure: **24/24** pass; **1,479** station samples across 11 active sectors; 0 obstacle hits, 0 in-corridor barrier intrusions, 0 wheel-line ground gaps, 0 terminal gates in the sweep, 0 centreline height mismatches, 0 same-height junction overlaps, 0.00 m max sink, 0 off-road samples, 0 missing deck rails, 0 parking slots, 0 terminal road ends.
- Placement & FR-003: **24/24** pass; **1,164/1,164** registered footprints present, 0 road intrusions, 0 sector intrusions, 0 skipped kiosks, 19/19 corner aprons; **399/399** Z03-owned solids answer in their own footprint (0 missed, 0 not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (8,754 self, 282 masked, **0 no answer**), **214/214** declared colliders answer, `indexedSolids === physicalCount === solidCount === 9,036`.
- Void: **24/24** pass; **6,936/6,936** downward rays covered (24 x 289, 19 m inset, y 300), **0 voids**, **0 sinks** (no surface below -1.5 m; surface range **-0.38 to 111.97 m**). Z03 has no water; every cell lands on the -0.38 m `Tokyo city floor`, -0.35 m coarse apron, or elevated roads/roofs.
- Sightline: **24/24** audited; **2,930** road stations sampled within 300 m across 24 sectors, **211 visible / 162 clear** across 9 sectors (`F01` 36v/33c, `G01` 35v/29c, `H01` 16v/1c, `F02` 25v/24c, `G02` 35v/28c, `H02` 22v/6c, `I02` 1v/1c, `G03` 36v/35c, `I06` 5v/5c; remaining 15 sectors 0v/0c). Visual review of `views/sight-1.jpg` confirms every clear sightline terminates on the covered -0.38 m / -0.35 m outer apron toward the skyline (either past the `G02` portal edge, across the `I01` junction corner, or over the distant `road 6` parapet for `I06`), with zero unlit holes or bare interior blocks.
- Performance: **24/24** pass under the 900 calls / 750,000 triangles ceiling, with 0 new draw buckets (0 skipped tile meshes). Batch max (all 24 re-rendered at `cc22e54`): **451 calls** (`G03 street`) / **583,166 triangles** (`G03 street`). Survey max: **593 calls** (`H06 street-back`) / **595,244 triangles** (`I02 street-back`, `8a32e14`), with the re-surveyed tunnel sectors at `F02` 412/547,492 (`street-left`) and `G02` 441/568,954 (`street-left`); all well below the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`).

## Source changes

- Render-only tunnel fixes at `cc22e54` (flush luminaires, 1.2 m wall-joint overlap, flush exit plates); no geometry, collider, or road change. All 24 Z03 members pass structure, void, placement, FR-003, sightline, visual, and performance gates at `8a32e14`; `F02` and `G02` were re-probed at `cc22e54` and remain PASS.

## Evidence commands

- Triage batch: `npm run build` and `node artifacts/tokyo/zone-survey.cjs Z03` -> `24/24 candidates, 0 blocked, 0 voids, 0 sinks`.
- Per-sector surveys: `node artifacts/tokyo/sector-survey.cjs <ID>` for all 24 IDs (logs in `artifacts/tokyo/zones/Z03/log-survey-<ID>.txt`, all exit 0; `G01` retried once after a transient shared `node_modules/.vite` dependency re-optimization race).
- Per-sector void probes: `node artifacts/tokyo/void-probe.cjs <ID>` for all 24 IDs (logs in `artifacts/tokyo/zones/Z03/log-void-<ID>.txt`, all exit 0; 6,936/6,936 covered).
- Per-sector sightline probes: `node artifacts/tokyo/sector-sightline.cjs <ID>` for all 24 IDs (logs in `artifacts/tokyo/zones/Z03/log-sight-<ID>.txt`, all exit 0).
- Map-wide FR-003 solid probe: `node artifacts/tokyo/solid-probe.cjs` (exit 0; log in `artifacts/tokyo/zones/Z03/log-solid-probe.txt`; 9,036/9,036 solids, 214/214 collidable props, PASS).
- Tunnel re-probe at `cc22e54`: `node artifacts/tokyo/sector-survey.cjs F02` and `G02`, `node artifacts/tokyo/void-probe.cjs F02` and `G02`, `node artifacts/tokyo/sector-sightline.cjs F02` and `G02`, `node artifacts/tokyo/solid-probe.cjs`, and `node artifacts/tokyo/zone-survey.cjs Z03` (log `artifacts/tokyo/zones/Z03/log-batch-cc22e54.txt`; 24/24 candidates, 0 blocked, 0 voids, 0 sinks).

## Residual notes & risk for coordinator regression/stitch

- **Zero code delta on the Z03 branch**: Because no `src/` or asset files changed on `feat/tokyo-z03` itself, Z03 introduces zero performance or geometry drift on existing baseline rows. The merged HEAD adds the render-only tunnel fixes from `cc22e54`; only `F02`/`G02` fittings change, with no collider or road geometry delta.
- **G02 tunnel portal vs -0.38 m `Tokyo city floor`**: In `G02`, Road 2 descends from `+0.74 m` to `-7.26 m`, crossing `-0.38 m` around `s 5913` before the tunnel roof begins at `s 5970` (`y -1.8 m`). Because `buildGround()` keeps the -0.38 m `Tokyo city floor` solid across land (preventing `void-probe`/`stitch-probe` sink failures on buried bore/cut cells below `-1.5 m`), `G02/road-2-6026.jpg` (`up: 4.0 m`) shows the -0.38 m floor plane crossing the portal ramp, matching the already-accepted `C09/road-6-7909.jpg`, `E09/road-2-8892.jpg`, and `F09/road-2-8962.jpg` portals. `G02/street-forward.jpg` (`up: 2.1 m`) and `street-back.jpg` inside the bore are clear.
- **Tunnel re-probe deltas at `cc22e54`**: The render-only fixes added the flush twin-tube fittings and exit plates, so `F02` now audits 1,190 instances / 12 glows (from 1,184 / 6) and `G02` 1,311 / 27 (from 1,307 / 23); `F02`'s sightline drops from 26v/25c to 25v/24c (one ray now terminates on the new tunnel fitting instead of the apron), while `G02` stays 35v/28c. Zone sightline total is 211v/162c; batch max is 451/583,166. All gates remain PASS, and no collider or drivable surface changed.
- **Row 1 north edge (`z = -3520`) & subsurface Road 2 backdrop vantages**: `F01`-`I01` sit at the northern map envelope edge (`z -3520`); `Tokyo city floor` reaches `z -3520` cleanly (289/289 rays inside 19 m inset), with no north neighbour for stitch. `F04` has no surface road (`y >= -2`) within 700 m (nearest surface road is `road 8` at `756.2 m`; `road 2` runs underground at `y -9 m`, `285.3 m` from edge), so its batch `street` still uses the expected `sector-interior` fallback (documented as not a player view). `F01`/`G01`/`F03`/`G03` batch `street` poses pick `road 2 s 5968` (`y -1.7 m`, just above the `-2 m` cutoff in commit `8a32e14`), viewing the `G02` portal flank and solid apron.
- **Sloped deck step joints & I01 junction rail**: Sloped elevated decks in `H01`, `I01`, and `H02` exhibit the standard 9 m concrete deck-box expansion steps seen on accepted `K07`, and the `I01` Road 2/Road 8 T-junction shows the standard turned-down `Guardrails` end segment outside the drivable corridor (`0` barrier intrusions, `0` obstacle hits, `0` wheel gaps).
- **Shared Vite deps cache**: `.worktrees/tokyo-z03/node_modules` is junctioned to the main repo; running Vite-based harnesses concurrently in multiple trees can race on `node_modules/.vite/deps`. Run map-wide regression/stitch sequentially in one tree.
