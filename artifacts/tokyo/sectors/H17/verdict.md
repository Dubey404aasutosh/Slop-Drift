# H17 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 6 Grand Tokyo Tour (s 2169.8–2213.9; y 13.2–13.63 m, 47.6 m) — stratum E1, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **23 stations in-sector** (Grand Tokyo Tour (23 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**; continuous guardrail/parapet sweeps on road 6 (12 samples, edge 9.05–9.05 m, 0 gore openings, 0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **121 instances**, **11 solids** (5 crossing), **2 glows**, **4 city tiles** (4 shared → **48** instanced meshes / **9,646** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **8** owned/probed in H17 (**8** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (south edge `z = 1920` is map envelope): z@1600 H16/H17 (155/155 covered, 0 voids, 0 sinks, y -0.38..55.73); x@1280 G17/H17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@1600 H17/I17 (155/155 covered, 0 voids, 0 sinks, y -0.38..68.63).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 42.99 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 194; Mesh (MeshStandardMaterial): 95.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/edge-s.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-2192.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Southern map-envelope `tour` bend (`x 1280..1600, z 1600..1920`) clipping the southwest viaduct curve of `road 6 Grand Tokyo Tour` (`46.48 m` at `y 13.79..14.12 m`, `23` stations, `12` barrier samples with `0` openings) at `z = 1600..1920`. `top.jpg`, `street-forward.jpg`, `views/edge-s.jpg`, and `views/zone/sheet.jpg` verify unbroken viaduct parapet rail, intact `-0.38/-0.35 m` southern apron, and zero clear ground gaps (`1v/0c` across `133` stations).
- In-sector / nearest stations: 23 in-sector road stations; batch `street` uses `road 6 s=2192` (203.6 m, `in-sector`); edge-probe origins span edge-n road 6 s=2280, edge-s road 6 s=2048, edge-w road 6 s=2224, edge-e road 6 s=2068.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **133** road stations sampled (range 0–296.2 m) across 36 grid targets → **1 visible / 0 clear** (blocker kinds: `instanced`: 3990, `RoadShouldersAndVerges sector`: 61, `RoadAsphalt sector`: 723, `RoadMarkings sector`: 11).

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 163 | 229,735 | 900 / 750,000 |
| survey | clay | 161 | 228,983 | 900 / 750,000 |
| survey | plan | 163 | 229,735 | 900 / 750,000 |
| survey | overview | 410 | 467,267 | 900 / 750,000 |
| survey | road-6-2192 | 303 | 309,771 | 900 / 750,000 |
| survey | street-forward | 297 | 307,771 | 900 / 750,000 |
| survey | street-back | 164 | 211,805 | 900 / 750,000 |
| survey | street-left | 56 | 192,673 | 900 / 750,000 |
| survey | street-right | 278 | 286,493 | 900 / 750,000 |
| batch | plan-clay | 121 | 207,609 | 900 / 750,000 |
| batch | overview | 410 | 467,267 | 900 / 750,000 |
| batch | street | 297 | 307,795 | 900 / 750,000 |
| sightline | edge-n | 76 | 199,587 | 900 / 750,000 |
| sightline | edge-s | 79 | 204,485 | 900 / 750,000 |
| sightline | edge-w | 64 | 199,973 | 900 / 750,000 |
| sightline | edge-e | 71 | 201,289 | 900 / 750,000 |

- Sector maxima: overall max **410** calls (`survey overview`, 467,267 tris) and **467,267** triangles (`survey overview`, 410 calls); survey max **410** calls / **467,267** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| H17 | 163 → 163 | +0.0% | 229,735 → 229,735 | +0.0% | 410 → 410 | +0.0% | 467,267 → 467,267 | +0.0% |`; content `| H17 | 121 → 121 | +0.0% | 11 → 11 | +0.0% | 2 → 2 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: carriageway, parapets, solids (`FR-003`), void coverage (`289/289`), stitch seams (`155/155`), and High-profile frame budgets all pass at `+0.0%` baseline drift.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs H17` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-H17.txt`, `artifacts/tokyo/sectors/H17/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs H17` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-H17.txt`, `artifacts/tokyo/void/H17.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs H17` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-H17.txt`, `artifacts/tokyo/sectors/H17/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
