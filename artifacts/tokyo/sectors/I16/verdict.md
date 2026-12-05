# I16 — link — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 10 District link (s 732.9–1096.8; y 8.87–11.68 m, 367.31 m) — stratum E1, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **182 stations in-sector** (District link (182 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**; continuous guardrail/parapet sweeps on road 10 (91 samples, edge 7.05–7.05 m, 0 gore openings, 0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **878 instances**, **60 solids** (9 crossing), **7 glows**, **6 city tiles** (6 shared → **124** instanced meshes / **22,456** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **59** owned/probed in I16 (**59** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1920 I16/J16 (155/155 covered, 0 voids, 0 sinks, y -0.38..46.49); z@1280 I15/I16 (155/155 covered, 0 voids, 0 sinks, y -0.38..108.95); x@1600 H16/I16 (155/155 covered, 0 voids, 0 sinks, y -0.38..94.08); z@1600 I16/I17 (155/155 covered, 0 voids, 0 sinks, y -0.38..42.46).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 103.01 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Mesh (MeshStandardMaterial): 248; Tokyo city floor (MeshStandardMaterial): 30; RoadAsphalt sector (MeshStandardMaterial): 8; RoadShouldersAndVerges sector (MeshStandardMaterial): 2; Mesh (MeshBasicMaterial): 1.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-10-915.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Elevated `link` ramp corridor (`x 1600..1920, z 1280..1600`) carrying `road 10 District link` (`367.50 m` descending `y 11.40..5.77 m`, `182` stations, `91` barrier samples with `0` openings) diagonally toward `I15`/`J15`. `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1..4.jpg` verify solid viaduct underside piers standing on `-0.35/-0.38 m` ground between glowing `さくら薬局`/`星野百貨店` shopfronts and intact T-junction parapet continuity.
- In-sector / nearest stations: 182 in-sector road stations; batch `street` uses `road 10 s=915` (59.3 m, `in-sector`); edge-probe origins span edge-n road 10 s=856, edge-s road 6 s=2108, edge-w road 10 s=1076, edge-e road 10 s=808.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **312** road stations sampled (range 0–297.5 m) across 36 grid targets → **23 visible / 19 clear** (blocker kinds: `instanced`: 4231, `RoadAsphalt sector`: 471, `RoadMarkings sector`: 3, `RoadShouldersAndVerges sector`: 44); sample clear rays: (1624, 1467.2) from road 6 s=920 d=181.8 m; (1624, 1521.6) from road 6 s=1040 d=227.1 m; (1624, 1576) from road 6 s=960 d=186.7 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 344 | 301,377 | 900 / 750,000 |
| survey | clay | 342 | 300,625 | 900 / 750,000 |
| survey | plan | 344 | 301,377 | 900 / 750,000 |
| survey | overview | 544 | 548,607 | 900 / 750,000 |
| survey | road-10-915 | 188 | 223,121 | 900 / 750,000 |
| survey | street-forward | 186 | 223,373 | 900 / 750,000 |
| survey | street-back | 328 | 313,207 | 900 / 750,000 |
| survey | street-left | 215 | 227,309 | 900 / 750,000 |
| survey | street-right | 292 | 324,161 | 900 / 750,000 |
| batch | plan-clay | 301 | 279,027 | 900 / 750,000 |
| batch | overview | 544 | 548,607 | 900 / 750,000 |
| batch | street | 186 | 223,373 | 900 / 750,000 |
| sightline | sight-1 | 322 | 272,865 | 900 / 750,000 |
| sightline | sight-2 | 342 | 279,825 | 900 / 750,000 |
| sightline | sight-3 | 300 | 273,177 | 900 / 750,000 |
| sightline | sight-4 | 290 | 266,771 | 900 / 750,000 |
| sightline | edge-n | 236 | 233,461 | 900 / 750,000 |
| sightline | edge-s | 290 | 313,177 | 900 / 750,000 |
| sightline | edge-w | 338 | 301,797 | 900 / 750,000 |
| sightline | edge-e | 253 | 234,777 | 900 / 750,000 |

- Sector maxima: overall max **544** calls (`survey overview`, 548,607 tris) and **548,607** triangles (`survey overview`, 544 calls); survey max **544** calls / **548,607** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I16 | 344 → 344 | +0.0% | 301,377 → 301,377 | +0.0% | 544 → 544 | +0.0% | 548,607 → 548,607 | +0.0% |`; content `| I16 | 878 → 878 | +0.0% | 60 → 60 | +0.0% | 7 → 7 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: carriageway, parapets, solids (`FR-003`), void coverage (`289/289`), stitch seams (`155/155`), and High-profile frame budgets all pass at `+0.0%` baseline drift.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I16` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-I16.txt`, `artifacts/tokyo/sectors/I16/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I16` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-I16.txt`, `artifacts/tokyo/void/I16.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I16` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-I16.txt`, `artifacts/tokyo/sectors/I16/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
