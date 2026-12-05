# K17 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses K17 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **5 instances** (crossing props from adjacent active border tiles), **0 solids** (0 crossing), **0 glows**, **2 city tiles** (2 shared → **28** instanced meshes / **6,692** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in K17 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (south edge is the outer `z = 1920 m` map boundary): z@1600 K16/K17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@2240 J17/K17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@2560 K17/L17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 33; Tokyo city floor (MeshStandardMaterial): 256.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Southern apron backdrop (`-0.38 / -0.35 m`, `5` border instances, `0` solids) adjacent to `J17` (`road 6` at `98.5 m` west; `0v/0c` across `81` stations). `contact.jpg`, `sheet.jpg`, and stitched plates confirm sealed continuous ground along the southern boundary.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=1336** (98.5 m from sector bounds, 300.9 m from sector centre, via `edge-e`); batch `street` uses `road 6 s=1408` (287.2 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **81** road stations sampled (range 61–297.6 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 2778, `RoadAsphalt sector`: 132, `Guardrails sector`: 2, `RoadMarkings sector`: 2, `RoadShouldersAndVerges sector`: 2; all intervening sightlines blocked before reaching the sector floor).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 132 | 215,846 | 900 / 750,000 |
| survey | clay | 130 | 215,094 | 900 / 750,000 |
| survey | plan | 132 | 215,846 | 900 / 750,000 |
| survey | overview | 413 | 541,092 | 900 / 750,000 |
| batch | plan-clay | 92 | 197,376 | 900 / 750,000 |
| batch | overview | 413 | 541,092 | 900 / 750,000 |
| batch | street | 49 | 186,070 | 900 / 750,000 |
| sightline | edge-n | 54 | 189,640 | 900 / 750,000 |
| sightline | edge-s | 65 | 194,108 | 900 / 750,000 |
| sightline | edge-w | 64 | 194,084 | 900 / 750,000 |
| sightline | edge-e | 55 | 187,650 | 900 / 750,000 |

- Sector maxima: overall max **413** calls (`survey overview`, 541,092 tris) and **541,092** triangles (`survey overview`, 413 calls); survey max **413** calls / **541,092** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| K17 | 132 → 132 | +0.0% | 215,846 → 215,846 | +0.0% | 413 → 413 | +0.0% | 541,092 → 541,092 | +0.0% |`; content `| K17 | 5 → 5 | +0.0% | 0 → 0 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs K17` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-K17.txt`, `artifacts/tokyo/sectors/K17/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs K17` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-K17.txt`, `artifacts/tokyo/void/K17.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs K17` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-K17.txt`, `artifacts/tokyo/sectors/K17/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
