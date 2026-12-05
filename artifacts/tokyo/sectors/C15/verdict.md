# C15 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses C15 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **218 instances**, **16 solids** (8 crossing), **4 glows**, **3 city tiles** (2 shared → **54** instanced meshes / **17,354** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **13** owned/probed in C15 (**13** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@960 C14/C15 (155/155 covered, 0 voids, 0 sinks, y -0.35..67.46); x@-320 B15/C15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@0 C15/D15 (155/155 covered, 0 voids, 0 sinks, y -0.38..44.02); z@1280 C15/C16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 63.67 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 88; Tokyo city floor (MeshStandardMaterial): 201.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Backdrop sector southwest of `C14` and west of `D15` (`x -320..0, z 1280..1600`) with `13` peripheral FR-003 solids along its northeast corner (`0` stations in-sector). `sheet.jpg` (`0v/0c` across `110` stations) shows solid `-0.35 / -0.38 m` ground and continuous `road 6` frontage along the northeast quadrant.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=4668** (15.5 m from sector bounds, 206.2 m from sector centre, via `edge-s`); batch `street` uses `road 6 s=4720` (201 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **110** road stations sampled (range 0–298.1 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 3960); all sightlines blocked by frontage/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 189 | 272,405 | 900 / 750,000 |
| survey | clay | 187 | 271,653 | 900 / 750,000 |
| survey | plan | 189 | 272,405 | 900 / 750,000 |
| survey | overview | 228 | 301,001 | 900 / 750,000 |
| batch | plan-clay | 144 | 246,335 | 900 / 750,000 |
| batch | overview | 228 | 301,001 | 900 / 750,000 |
| batch | street | 56 | 190,705 | 900 / 750,000 |
| sightline | edge-n | 64 | 197,325 | 900 / 750,000 |
| sightline | edge-s | 53 | 189,997 | 900 / 750,000 |
| sightline | edge-w | 119 | 227,853 | 900 / 750,000 |
| sightline | edge-e | 109 | 227,791 | 900 / 750,000 |

- Sector maxima: overall max **228** calls (`survey overview`, 301,001 tris) and **301,001** triangles (`survey overview`, 228 calls); survey max **228** calls / **301,001** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| C15 | 189 → 189 | +0.0% | 272,405 → 272,405 | +0.0% | 228 → 228 | +0.0% | 301,001 → 301,001 | +0.0% |`; content `| C15 | 218 → 218 | +0.0% | 16 → 16 | +0.0% | 4 → 4 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs C15` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-C15.txt`, `artifacts/tokyo/sectors/C15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs C15` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-C15.txt`, `artifacts/tokyo/void/C15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs C15` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-C15.txt`, `artifacts/tokyo/sectors/C15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
