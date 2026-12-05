# H15 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 6 Grand Tokyo Tour (s 2580.9–2835.8; y 6.38–9.25 m, 258.39 m) — stratum S/E1, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **128 stations in-sector** (Grand Tokyo Tour (128 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**; continuous guardrail/parapet sweeps on road 6 (64 samples, edge 9.05–9.05 m, 0 gore openings, 0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **595 instances**, **46 solids** (10 crossing), **6 glows**, **5 city tiles** (4 shared → **95** instanced meshes / **14,464** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **41** owned/probed in H15 (**41** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@960 H14/H15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1280 G15/H15 (155/155 covered, 0 voids, 0 sinks, y -0.35..93.15); x@1600 H15/I15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@1280 H15/H16 (155/155 covered, 0 voids, 0 sinks, y -0.38..88.59).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 102.23 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 193; Tokyo city floor (MeshStandardMaterial): 88; RoadAsphalt sector (MeshStandardMaterial): 7; RoadShouldersAndVerges sector (MeshStandardMaterial): 1.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-2708.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Elevated `tour` corridor (`x 1280..1600, z 960..1280`) carrying `road 6 Grand Tokyo Tour` (`258.59 m` climbing `y 7.07..10.97 m`, `128` stations, `64` barrier samples with `0` openings) diagonally between `G15` and `H16`. `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1..4.jpg` confirm unbroken dual parapets, aligned residential towers on both flanks, and solid `-0.35 m` ground apron beneath the elevated corridor across all 32 clear westward rays.
- In-sector / nearest stations: 128 in-sector road stations; batch `street` uses `road 6 s=2708` (110.1 m, `in-sector`); edge-probe origins span edge-n road 6 s=2840, edge-s road 6 s=2560, edge-w road 6 s=2776, edge-e road 6 s=2628.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **237** road stations sampled (range 0–299.5 m) across 36 grid targets → **33 visible / 32 clear** (blocker kinds: `instanced`: 602, `RoadAsphalt sector`: 182, `RoadMarkings sector`: 14, `RoadShouldersAndVerges sector`: 9); sample clear rays: (1304, 984) from road 3 s=3008 d=299.5 m; (1304, 1038.4) from road 3 s=3008 d=299.5 m; (1304, 1092.8) from road 3 s=3232 d=175.3 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 206 | 247,195 | 900 / 750,000 |
| survey | clay | 204 | 246,443 | 900 / 750,000 |
| survey | plan | 206 | 247,195 | 900 / 750,000 |
| survey | overview | 453 | 487,103 | 900 / 750,000 |
| survey | road-6-2708 | 320 | 328,567 | 900 / 750,000 |
| survey | street-forward | 370 | 346,773 | 900 / 750,000 |
| survey | street-back | 216 | 228,545 | 900 / 750,000 |
| survey | street-left | 67 | 192,173 | 900 / 750,000 |
| survey | street-right | 200 | 274,635 | 900 / 750,000 |
| batch | plan-clay | 164 | 224,573 | 900 / 750,000 |
| batch | overview | 453 | 487,103 | 900 / 750,000 |
| batch | street | 370 | 346,773 | 900 / 750,000 |
| sightline | sight-1 | 277 | 286,515 | 900 / 750,000 |
| sightline | sight-2 | 230 | 230,825 | 900 / 750,000 |
| sightline | sight-3 | 239 | 242,739 | 900 / 750,000 |
| sightline | sight-4 | 167 | 232,515 | 900 / 750,000 |
| sightline | edge-n | 285 | 273,643 | 900 / 750,000 |
| sightline | edge-s | 268 | 299,727 | 900 / 750,000 |
| sightline | edge-w | 240 | 276,479 | 900 / 750,000 |
| sightline | edge-e | 198 | 293,855 | 900 / 750,000 |

- Sector maxima: overall max **453** calls (`survey overview`, 487,103 tris) and **487,103** triangles (`survey overview`, 453 calls); survey max **453** calls / **487,103** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| H15 | 206 → 206 | +0.0% | 247,195 → 247,195 | +0.0% | 453 → 453 | +0.0% | 487,103 → 487,103 | +0.0% |`; content `| H15 | 595 → 595 | +0.0% | 46 → 46 | +0.0% | 6 → 6 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: carriageway, parapets, solids (`FR-003`), void coverage (`289/289`), stitch seams (`155/155`), and High-profile frame budgets all pass at `+0.0%` baseline drift.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs H15` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-H15.txt`, `artifacts/tokyo/sectors/H15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs H15` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-H15.txt`, `artifacts/tokyo/void/H15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs H15` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-H15.txt`, `artifacts/tokyo/sectors/H15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
