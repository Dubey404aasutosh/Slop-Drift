# D15 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 4283.4–4613.1; y 0–0 m, 333.09 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **165 stations in-sector** (Grand Tokyo Tour (165 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **1,998 instances**, **117 solids** (14 crossing), **58 glows**, **4 city tiles** (2 shared → **71** instanced meshes / **37,284** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **110** owned/probed in D15 (**99** self, **11** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@960 D14/D15 (155/155 covered, 0 voids, 0 sinks, y -0.35..78.23); x@0 C15/D15 (155/155 covered, 0 voids, 0 sinks, y -0.38..44.02); x@320 D15/E15 (155/155 covered, 0 voids, 0 sinks, y -0.38..61.69); z@1280 D15/D16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 66.98 m**.
- Materials: `MeshStandardMaterial`: 287, `MeshBasicMaterial`: 2.
- Surfaces hit: Mesh (MeshStandardMaterial): 122; RoadAsphalt sector (MeshStandardMaterial): 12; Mesh (MeshBasicMaterial): 2; Tokyo city floor (MeshStandardMaterial): 153.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-4448.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`).
- Scene observation: Southernmost active loop apex (`x 0..320, z 1280..1600`) carrying `Grand Tokyo Tour` (`road 6`, `333.09 m`, `165` stations) horizontally from `E15` up to `C14`. `top.jpg`, `overview.jpg`, `street-forward.jpg`, `sheet.jpg`, and `views/sight-1..2.jpg` (`4v/3c` along `road 6`) verify dense dual-side facades, continuous tarmac/curbs, and clean south-edge ground coverage.
- In-sector / nearest stations: 165 in-sector road stations; batch `street` uses `road 6 s=4448` (120.6 m, `in-sector`); edge-probe origins span `edge-n` road 6 s=4456 (edge 0 m), `edge-s` road 6 s=4420 (edge 0 m), `edge-w` road 6 s=4572 (edge 0 m), `edge-e` road 6 s=4332 (edge 0 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **118** road stations sampled (range 0–298 m) across 36 grid targets → **4 visible / 3 clear** (blocker kinds: `instanced`: 3938); hits: D15 road 6 s=4352 (d=179 m) → (78.4, 984) [clear]; D15 road 6 s=4440 (d=258 m) → (132.8, 1256) [solid-blocked]; E14 road 6 s=4064 (d=243 m) → (296, 984) [clear]; D15 road 6 s=4352 (d=99.5 m) → (296, 1092.8) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 242 | 297,665 | 900 / 750,000 |
| survey | clay | 240 | 296,913 | 900 / 750,000 |
| survey | plan | 242 | 297,665 | 900 / 750,000 |
| survey | overview | 286 | 349,659 | 900 / 750,000 |
| survey | road-6-4448 | 207 | 264,483 | 900 / 750,000 |
| survey | street-forward | 234 | 274,629 | 900 / 750,000 |
| survey | street-back | 276 | 345,491 | 900 / 750,000 |
| survey | street-left | 54 | 201,781 | 900 / 750,000 |
| survey | street-right | 295 | 397,787 | 900 / 750,000 |
| batch | plan-clay | 197 | 271,595 | 900 / 750,000 |
| batch | overview | 286 | 349,659 | 900 / 750,000 |
| batch | street | 234 | 274,629 | 900 / 750,000 |
| sightline | sight-1 | 225 | 267,095 | 900 / 750,000 |
| sightline | sight-2 | 224 | 264,775 | 900 / 750,000 |
| sightline | edge-n | 61 | 207,415 | 900 / 750,000 |
| sightline | edge-s | 68 | 209,731 | 900 / 750,000 |
| sightline | edge-w | 105 | 234,617 | 900 / 750,000 |
| sightline | edge-e | 89 | 221,529 | 900 / 750,000 |

- Sector maxima: overall max **295** calls (`survey street-right`, 397,787 tris) and **397,787** triangles (`survey street-right`, 295 calls); survey max **295** calls / **397,787** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| D15 | 242 → 242 | +0.0% | 297,665 → 297,665 | +0.0% | 286 → 286 | +0.0% | 349,659 → 349,659 | +0.0% |`; content `| D15 | 1,998 → 1,998 | +0.0% | 117 → 117 | +0.0% | 58 → 58 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs D15` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-D15.txt`, `artifacts/tokyo/sectors/D15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs D15` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-D15.txt`, `artifacts/tokyo/void/D15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs D15` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-D15.txt`, `artifacts/tokyo/sectors/D15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
