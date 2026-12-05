# E13 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses E13 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **47 instances**, **5 solids** (5 crossing), **0 glows**, **4 city tiles** (3 shared → **40** instanced meshes / **19,586** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in E13 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@320 E12/E13 (155/155 covered, 0 voids, 0 sinks, y -0.35..88.17); x@640 E13/F13 (155/155 covered, 0 voids, 0 sinks, y -0.38..77.42); x@320 D13/E13 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@640 E13/E14 (155/155 covered, 0 voids, 0 sinks, y -0.38..46.49).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 114; Tokyo city floor (MeshStandardMaterial): 175.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `views/edge-e.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Northeast corner backdrop sector of Z09 (`x 320..640, z 640..960`), joining accepted north core `E12` and east core `F13` (`E13/F13` seam `155/155` covered, `y -0.38..77.42 m`). `views/edge-e.jpg` and `sheet.jpg` (`0v/0c` across `232` stations) show `Tsubaki Coffee` / `Kitaguchi Books` storefront geometry sealed by masonry service-alley walls and an unbroken `-0.38 / -0.35 m` plate (`439,593` tris Z09 batch max on `overview`).
- Nearest road / station / distance: nearest edge-probe station is **road 0 s=4564** (45.2 m from sector bounds, 271.4 m from sector centre, via `edge-w`); batch `street` uses `road 0 s=4416` (231.8 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **232** road stations sampled (range 16.4–299.5 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 8352); all sightlines blocked by frontage/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 339 | 343,789 | 900 / 750,000 |
| survey | clay | 337 | 343,037 | 900 / 750,000 |
| survey | plan | 339 | 343,789 | 900 / 750,000 |
| survey | overview | 381 | 439,593 | 900 / 750,000 |
| batch | plan-clay | 294 | 317,719 | 900 / 750,000 |
| batch | overview | 381 | 439,593 | 900 / 750,000 |
| batch | street | 262 | 315,725 | 900 / 750,000 |
| sightline | edge-n | 258 | 311,487 | 900 / 750,000 |
| sightline | edge-s | 388 | 432,885 | 900 / 750,000 |
| sightline | edge-w | 374 | 385,243 | 900 / 750,000 |
| sightline | edge-e | 306 | 370,425 | 900 / 750,000 |

- Sector maxima: overall max **388** calls (`sightline edge-s`, 432,885 tris) and **439,593** triangles (`survey overview`, 381 calls); survey max **381** calls / **439,593** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| E13 | 339 → 339 | +0.0% | 343,789 → 343,789 | +0.0% | 381 → 381 | +0.0% | 439,593 → 439,593 | +0.0% |`; content `| E13 | 47 → 47 | +0.0% | 5 → 5 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E13` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-E13.txt`, `artifacts/tokyo/sectors/E13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs E13` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-E13.txt`, `artifacts/tokyo/void/E13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs E13` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-E13.txt`, `artifacts/tokyo/sectors/E13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
