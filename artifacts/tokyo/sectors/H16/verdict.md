# H16 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 6 Grand Tokyo Tour (s 2217.3–2577.5; y 9.29–13.17 m, 363.79 m) — stratum E1, 0 landmarks, 0 activities, 0 junctions.
- Road 10 District link (s 1100.2–1178.4; y 11.7–12.3 m, 81.62 m) — stratum E1, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **221 stations in-sector** (Grand Tokyo Tour (181 st), District link (40 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**; continuous guardrail/parapet sweeps on road 6 (91 samples, edge 9.05–9.3 m, 3 gore openings, 0 misses); road 10 (20 samples, edge 7.05–7.05 m, 4 gore openings, 0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **956 instances**, **74 solids** (12 crossing), **9 glows**, **4 city tiles** (4 shared → **76** instanced meshes / **14,756** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **65** owned/probed in H16 (**65** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@1280 H15/H16 (155/155 covered, 0 voids, 0 sinks, y -0.38..88.59); x@1280 G16/H16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1600 H16/I16 (155/155 covered, 0 voids, 0 sinks, y -0.38..94.08); z@1600 H16/H17 (155/155 covered, 0 voids, 0 sinks, y -0.38..55.73).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 100.37 m**.
- Materials: `MeshStandardMaterial`: 285, `MeshBasicMaterial`: 4.
- Surfaces hit: Mesh (MeshStandardMaterial): 252; Tokyo city floor (MeshStandardMaterial): 18; RoadAsphalt sector (MeshStandardMaterial): 14; Mesh (MeshBasicMaterial): 4; RoadShouldersAndVerges sector (MeshStandardMaterial): 1.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `street-forward.jpg`, `street-back.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-10-1139.jpg`, `road-6-2397.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Elevated Y/T-junction `tour` interchange (`x 1280..1600, z 1280..1600`) joining `road 6 Grand Tokyo Tour` (`360.86 m`, `y 10.97..14.07 m`, `181` stations, `91` barrier samples with `3` junction gore openings / `0` misses) and `road 10 District link` (`80.42 m`, `y 9.21..11.17 m`, `40` stations, `20` barrier samples with `4` junction gore openings / `0` misses). `top.jpg`, `overview.jpg`, `street-forward.jpg`, `street-back.jpg`, and `views/zone/sheet.jpg` verify clean T-junction deck merge, unbroken tower flanks, and `0v/0c` across `185` sightline stations.
- In-sector / nearest stations: 221 in-sector road stations; batch `street` uses `road 6 s=2397` (45.4 m, `in-sector`); edge-probe origins span edge-n road 6 s=2560, edge-s road 6 s=2280, edge-w road 6 s=2496, edge-e road 10 s=1076.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **185** road stations sampled (range 0–298.1 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 4942, `RoadAsphalt sector`: 1612, `RoadShouldersAndVerges sector`: 79, `RoadMarkings sector`: 19).

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 239 | 249,681 | 900 / 750,000 |
| survey | clay | 237 | 248,929 | 900 / 750,000 |
| survey | plan | 239 | 249,681 | 900 / 750,000 |
| survey | overview | 451 | 487,287 | 900 / 750,000 |
| survey | road-6-2397 | 310 | 308,155 | 900 / 750,000 |
| survey | road-10-1139 | 61 | 190,927 | 900 / 750,000 |
| survey | street-forward | 311 | 308,227 | 900 / 750,000 |
| survey | street-back | 217 | 228,921 | 900 / 750,000 |
| survey | street-left | 56 | 192,211 | 900 / 750,000 |
| survey | street-right | 270 | 292,065 | 900 / 750,000 |
| batch | plan-clay | 196 | 226,807 | 900 / 750,000 |
| batch | overview | 451 | 487,287 | 900 / 750,000 |
| batch | street | 312 | 308,251 | 900 / 750,000 |
| sightline | edge-n | 203 | 223,821 | 900 / 750,000 |
| sightline | edge-s | 276 | 288,037 | 900 / 750,000 |
| sightline | edge-w | 163 | 210,921 | 900 / 750,000 |
| sightline | edge-e | 247 | 264,577 | 900 / 750,000 |

- Sector maxima: overall max **451** calls (`survey overview`, 487,287 tris) and **487,287** triangles (`survey overview`, 451 calls); survey max **451** calls / **487,287** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| H16 | 239 → 239 | +0.0% | 249,681 → 249,681 | +0.0% | 451 → 451 | +0.0% | 487,287 → 487,287 | +0.0% |`; content `| H16 | 956 → 956 | +0.0% | 74 → 74 | +0.0% | 9 → 9 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- Elevated T-junction (`road 6 × road 10`) reports `3` and `4` gore openings (`misses: []`, `0` barrier intrusions, `0.00 m` height mismatch) where ramp asphalt merges across the junction; drivable deck and parapets are intact with `0` voids.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs H16` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-H16.txt`, `artifacts/tokyo/sectors/H16/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs H16` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-H16.txt`, `artifacts/tokyo/void/H16.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs H16` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-H16.txt`, `artifacts/tokyo/sectors/H16/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
