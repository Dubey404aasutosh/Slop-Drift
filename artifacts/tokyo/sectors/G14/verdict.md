# G14 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 6 Grand Tokyo Tour (s 2941.1–3308.1; y 1.29–5.2 m, 370.58 m) — stratum S, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **184 stations in-sector** (Grand Tokyo Tour (184 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**; continuous guardrail/parapet sweeps on road 6 (87 samples, edge 9.05–9.05 m, 0 gore openings, 0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **1,128 instances**, **76 solids** (8 crossing), **17 glows**, **8 city tiles** (7 shared → **156** instanced meshes / **33,828** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **71** owned/probed in G14 (**71** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 G13/G14 (155/155 covered, 0 voids, 0 sinks, y -0.35..99.18); x@960 F14/G14 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1280 G14/H14 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35); z@960 G14/G15 (155/155 covered, 0 voids, 0 sinks, y -0.38..89.36).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 99.18 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Mesh (MeshStandardMaterial): 259; Tokyo city floor (MeshStandardMaterial): 16; RoadAsphalt sector (MeshStandardMaterial): 12; Mesh (MeshBasicMaterial): 1; RoadShouldersAndVerges sector (MeshStandardMaterial): 1.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-3125.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Elevated `tour` ramp corridor (`x 960..1280, z 640..960`) carrying `road 6 Grand Tokyo Tour` (`368.18 m` climbing `y 0.00..5.40 m`, `184` stations, `87` barrier samples with `0` openings) southeast between `G13` and `G15`. `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1..4.jpg` confirm unbroken ramp parapets, `喫茶つばき` / `青空市場` lit signage and residential towers along both shoulders, and solid `-0.35/-0.38 m` ground aprons along all 19 clear sightlines.
- In-sector / nearest stations: 184 in-sector road stations; batch `street` uses `road 6 s=3125` (21.9 m, `in-sector`); edge-probe origins span edge-n road 6 s=3268, edge-s road 6 s=2996, edge-w road 6 s=3216, edge-e road 6 s=3056.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **360** road stations sampled (range 0–299.6 m) across 36 grid targets → **31 visible / 19 clear** (blocker kinds: `instanced`: 3242, `Guardrails sector`: 38, `RoadAsphalt sector`: 124, `RoadShouldersAndVerges sector`: 22, `RoadMarkings sector`: 1); sample clear rays: (984, 664) from road 0 s=3720 d=108 m; (984, 718.4) from road 0 s=3720 d=108 m; (984, 772.8) from road 0 s=3712 d=104.6 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 256 | 294,751 | 900 / 750,000 |
| survey | clay | 254 | 293,999 | 900 / 750,000 |
| survey | plan | 256 | 294,751 | 900 / 750,000 |
| survey | overview | 559 | 509,959 | 900 / 750,000 |
| survey | road-6-3125 | 527 | 471,507 | 900 / 750,000 |
| survey | street-forward | 517 | 465,923 | 900 / 750,000 |
| survey | street-back | 195 | 233,975 | 900 / 750,000 |
| survey | street-left | 124 | 222,369 | 900 / 750,000 |
| survey | street-right | 275 | 328,899 | 900 / 750,000 |
| batch | plan-clay | 211 | 268,681 | 900 / 750,000 |
| batch | overview | 559 | 509,959 | 900 / 750,000 |
| batch | street | 517 | 465,923 | 900 / 750,000 |
| sightline | sight-1 | 248 | 264,955 | 900 / 750,000 |
| sightline | sight-2 | 244 | 264,295 | 900 / 750,000 |
| sightline | sight-3 | 365 | 321,527 | 900 / 750,000 |
| sightline | sight-4 | 283 | 271,025 | 900 / 750,000 |
| sightline | edge-n | 217 | 251,919 | 900 / 750,000 |
| sightline | edge-s | 528 | 463,121 | 900 / 750,000 |
| sightline | edge-w | 194 | 242,403 | 900 / 750,000 |
| sightline | edge-e | 496 | 434,223 | 900 / 750,000 |

- Sector maxima: overall max **559** calls (`survey overview`, 509,959 tris) and **509,959** triangles (`survey overview`, 559 calls); survey max **559** calls / **509,959** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| G14 | 256 → 256 | +0.0% | 294,751 → 294,751 | +0.0% | 559 → 559 | +0.0% | 509,959 → 509,959 | +0.0% |`; content `| G14 | 1,128 → 1,128 | +0.0% | 76 → 76 | +0.0% | 17 → 17 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: carriageway, parapets, solids (`FR-003`), void coverage (`289/289`), stitch seams (`155/155`), and High-profile frame budgets all pass at `+0.0%` baseline drift.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs G14` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-G14.txt`, `artifacts/tokyo/sectors/G14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs G14` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-G14.txt`, `artifacts/tokyo/void/G14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs G14` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-G14.txt`, `artifacts/tokyo/sectors/G14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
