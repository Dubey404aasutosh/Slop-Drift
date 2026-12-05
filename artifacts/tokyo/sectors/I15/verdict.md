# I15 — link — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 10 District link (s 719.3–729.5; y 8.77–8.85 m, 13.6 m) — stratum E1, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **6 stations in-sector** (District link (6 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**; continuous guardrail/parapet sweeps on road 10 (3 samples, edge 7.05–7.05 m, 0 gore openings, 0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **43 instances**, **8 solids** (7 crossing), **0 glows**, **4 city tiles** (3 shared → **78** instanced meshes / **11,562** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **3** owned/probed in I15 (**3** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1920 I15/J15 (155/155 covered, 0 voids, 0 sinks, y -0.38..84.98); z@960 I14/I15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1600 H15/I15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@1280 I15/I16 (155/155 covered, 0 voids, 0 sinks, y -0.38..108.95).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 81.19 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 200; Mesh (MeshStandardMaterial): 89.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Northeast viaduct `link` corridor (`x 1600..1920, z 960..1280`) catching the west shoulder bend of `road 10 District link` (`12.23 m` in-sector, `y 1.79..1.98 m`, `6` stations, `3` barrier samples with `0` openings) while adjacent elevated `road 10`/`road 3` frames the east harbour view into `J15`. `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1..4.jpg` confirm solid `-0.35/-0.38 m` inner apron and continuous viaduct railings (`I15 overview` holds Z10 max triangle count at `581,983` / `530` calls, still `168k` under ceiling).
- In-sector / nearest stations: 6 in-sector road stations; batch `street` uses `road 10 s=724` (220.3 m, `in-sector`); edge-probe origins span edge-n road 3 s=3108, edge-s road 10 s=856, edge-w road 6 s=2628, edge-e road 6 s=844.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **348** road stations sampled (range 0–300 m) across 36 grid targets → **36 visible / 33 clear** (blocker kinds: `instanced`: 338); sample clear rays: (1624, 984) from road 3 s=2728 d=298.2 m; (1624, 1038.4) from road 3 s=2744 d=283.5 m; (1624, 1092.8) from road 3 s=2768 d=261.6 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 269 | 303,771 | 900 / 750,000 |
| survey | clay | 267 | 303,019 | 900 / 750,000 |
| survey | plan | 269 | 303,771 | 900 / 750,000 |
| survey | overview | 530 | 581,983 | 900 / 750,000 |
| survey | street-forward | 293 | 250,619 | 900 / 750,000 |
| survey | street-back | 339 | 312,693 | 900 / 750,000 |
| survey | street-left | 219 | 241,591 | 900 / 750,000 |
| survey | street-right | 298 | 346,387 | 900 / 750,000 |
| batch | plan-clay | 225 | 278,909 | 900 / 750,000 |
| batch | overview | 530 | 581,983 | 900 / 750,000 |
| batch | street | 293 | 250,619 | 900 / 750,000 |
| sightline | sight-1 | 262 | 293,785 | 900 / 750,000 |
| sightline | sight-2 | 269 | 300,051 | 900 / 750,000 |
| sightline | sight-3 | 268 | 300,003 | 900 / 750,000 |
| sightline | sight-4 | 258 | 295,917 | 900 / 750,000 |
| sightline | edge-n | 223 | 257,623 | 900 / 750,000 |
| sightline | edge-s | 248 | 329,565 | 900 / 750,000 |
| sightline | edge-w | 212 | 272,535 | 900 / 750,000 |
| sightline | edge-e | 283 | 314,531 | 900 / 750,000 |

- Sector maxima: overall max **530** calls (`survey overview`, 581,983 tris) and **581,983** triangles (`survey overview`, 530 calls); survey max **530** calls / **581,983** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I15 | 269 → 269 | +0.0% | 303,771 → 303,771 | +0.0% | 530 → 530 | +0.0% | 581,983 → 581,983 | +0.0% |`; content `| I15 | 43 → 43 | +0.0% | 8 → 8 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: carriageway, parapets, solids (`FR-003`), void coverage (`289/289`), stitch seams (`155/155`), and High-profile frame budgets all pass at `+0.0%` baseline drift.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I15` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-I15.txt`, `artifacts/tokyo/sectors/I15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I15` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-I15.txt`, `artifacts/tokyo/void/I15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I15` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-I15.txt`, `artifacts/tokyo/sectors/I15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
