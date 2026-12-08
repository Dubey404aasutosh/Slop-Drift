# L15 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses L15 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **6 instances** (crossing props from adjacent active border tiles), **0 solids** (0 crossing), **0 glows**, **2 city tiles** (2 shared → **2** instanced meshes / **28** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in L15 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge defers to Z08): z@960 L14/L15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@2560 K15/L15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@1280 L15/L16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 27; Tokyo city floor (MeshStandardMaterial): 262.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Eastern urban apron backdrop (`-0.38 / -0.35 m`, `6` border instances from adjacent corridors, `0` solids) south of `L14`. `views/sight-1.jpg` confirms continuous `-0.35/-0.38 m` ground and skyline blocks seen past `road 3` (`78 m` north), with zero holes or ungrounded blocks.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=2100** (78 m from sector bounds, 238 m from sector centre, via `edge-n`); batch `street` uses `road 3 s=2096` (238.1 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **135** road stations sampled (range 78–299.8 m) across 36 grid targets → **35 visible / 31 clear** (blocker hits: `instanced`: 2172, `RoadAsphalt sector`: 330, `RoadShouldersAndVerges sector`: 32, `Guardrails sector`: 3, `RoadMarkings sector`: 1; 31 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 121 | 224,930 | 900 / 750,000 |
| survey | clay | 119 | 224,178 | 900 / 750,000 |
| survey | plan | 121 | 224,930 | 900 / 750,000 |
| survey | overview | 406 | 563,514 | 900 / 750,000 |
| batch | plan-clay | 81 | 206,636 | 900 / 750,000 |
| batch | overview | 406 | 563,514 | 900 / 750,000 |
| batch | street | 48 | 198,128 | 900 / 750,000 |
| sightline | sight-1 | 82 | 203,726 | 900 / 750,000 |
| sightline | sight-2 | 49 | 201,618 | 900 / 750,000 |
| sightline | sight-3 | 72 | 202,588 | 900 / 750,000 |
| sightline | sight-4 | 69 | 200,984 | 900 / 750,000 |
| sightline | edge-n | 45 | 195,208 | 900 / 750,000 |
| sightline | edge-s | 45 | 195,208 | 900 / 750,000 |
| sightline | edge-w | 65 | 202,698 | 900 / 750,000 |
| sightline | edge-e | 68 | 215,870 | 900 / 750,000 |

- Sector maxima: overall max **406** calls (`survey overview`, 563,514 tris) and **563,514** triangles (`survey overview`, 406 calls); survey max **406** calls / **563,514** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L15 | 121 → 121 | +0.0% | 224,930 → 224,930 | +0.0% | 406 → 406 | +0.0% | 563,514 → 563,514 | +0.0% |`; content `| L15 | 6 → 6 | +0.0% | 0 → 0 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L15` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L15.txt`, `artifacts/tokyo/sectors/L15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L15` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L15.txt`, `artifacts/tokyo/void/L15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L15` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L15.txt`, `artifacts/tokyo/sectors/L15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
