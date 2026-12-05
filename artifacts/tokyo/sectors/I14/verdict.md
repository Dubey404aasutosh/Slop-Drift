# I14 — port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 3 Tokyo Bay Run (s 2966.5–3316.7; y 0–0 m, 353.66 m) — stratum S, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **176 stations in-sector** (Tokyo Bay Run (176 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **12** in sector (max sidewalk gap **0.00 m**, all clear).
- Terminal gates: **0** in sector.
- Content & tiles: **771 instances**, **38 solids** (3 crossing), **13 glows**, **8 city tiles** (4 shared → **51** instanced meshes / **14,716** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **36** owned/probed in I14 (**36** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1920 I14/J14 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.16); z@640 I13/I14 (155/155 covered, 0 voids, 0 sinks, y -1.37..-1.37); x@1600 H14/I14 (155/155 covered, 0 voids, 0 sinks, y -1.37..7.98); z@960 I14/I15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; bounded Tokyo Bay harbour water sits cleanly at −1.37 m inside quay/apron geometry; 0 voids, 0 sinks below −1.5 m).
- Surface range: **-1.37 to 1.09 m**.
- Materials: `MeshBasicMaterial`: 162, `MeshStandardMaterial`: 127.
- Surfaces hit: Tokyo Bay sheen (MeshBasicMaterial): 162; Mesh (MeshStandardMaterial): 106; RoadAsphalt sector (MeshStandardMaterial): 14; Tokyo city floor (MeshStandardMaterial): 7.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-3142.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`).
- Scene observation: Curved bayfront `port` corridor (`x 1600..1920, z 640..960`) carrying `road 3 Tokyo Bay Run` (`352.93 m` sweeping `y 0.00 m` around the south harbour bend, `176` stations, `12` parking slots with `0.00 m` max gap). `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1..2.jpg` confirm continuous harbour seawall masonry, `-1.37 m` bay water filling the north/east basin cleanly with zero gap under the quay lip, intact coastal street lighting, and `0.00 m` slot curb fit.
- In-sector / nearest stations: 176 in-sector road stations; batch `street` uses `road 3 s=3142` (48.8 m, `in-sector`); edge-probe origins span edge-n road 3 s=3248, edge-s road 3 s=3108, edge-w road 3 s=3292, edge-e road 3 s=2952.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **377** road stations sampled (range 0–298.6 m) across 36 grid targets → **36 visible / 2 clear** (blocker kinds: `instanced`: 76); sample clear rays: (1787.2, 881.6) from road 3 s=2656 d=295 m; (1896, 881.6) from road 3 s=2712 d=240.9 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 235 | 288,155 | 900 / 750,000 |
| survey | clay | 233 | 287,403 | 900 / 750,000 |
| survey | plan | 235 | 288,155 | 900 / 750,000 |
| survey | overview | 439 | 547,463 | 900 / 750,000 |
| survey | road-3-3142 | 391 | 362,793 | 900 / 750,000 |
| survey | street-forward | 389 | 362,009 | 900 / 750,000 |
| survey | street-back | 310 | 306,663 | 900 / 750,000 |
| survey | street-left | 213 | 232,509 | 900 / 750,000 |
| survey | street-right | 189 | 330,325 | 900 / 750,000 |
| batch | plan-clay | 190 | 262,085 | 900 / 750,000 |
| batch | overview | 439 | 547,463 | 900 / 750,000 |
| batch | street | 389 | 362,009 | 900 / 750,000 |
| sightline | sight-1 | 291 | 344,103 | 900 / 750,000 |
| sightline | sight-2 | 290 | 323,247 | 900 / 750,000 |
| sightline | edge-n | 271 | 309,277 | 900 / 750,000 |
| sightline | edge-s | 287 | 372,311 | 900 / 750,000 |
| sightline | edge-w | 257 | 307,595 | 900 / 750,000 |
| sightline | edge-e | 271 | 316,535 | 900 / 750,000 |

- Sector maxima: overall max **439** calls (`survey overview`, 547,463 tris) and **547,463** triangles (`survey overview`, 439 calls); survey max **439** calls / **547,463** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I14 | 235 → 235 | +0.0% | 288,155 → 288,155 | +0.0% | 439 → 439 | +0.0% | 547,463 → 547,463 | +0.0% |`; content `| I14 | 771 → 771 | +0.0% | 38 → 38 | +0.0% | 13 → 13 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- Basin/quay edge transitions into `Tokyo Bay sheen` at `−1.37 m` sit inside masonry seawalls with `289/289` void coverage and `155/155` stitch seam continuity (`0` voids, `0` sinks below `−1.5 m`); no structural defect remains.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I14` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-I14.txt`, `artifacts/tokyo/sectors/I14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I14` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-I14.txt`, `artifacts/tokyo/void/I14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I14` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-I14.txt`, `artifacts/tokyo/sectors/I14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
