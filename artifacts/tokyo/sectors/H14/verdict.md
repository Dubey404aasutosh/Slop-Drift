# H14 — port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 3 Tokyo Bay Run (s 3320.1–3520.7; y 0–0 m, 204.08 m) — stratum S, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **101 stations in-sector** (Tokyo Bay Run (101 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **6** in sector (max sidewalk gap **0.00 m**, all clear).
- Terminal gates: **0** in sector.
- Content & tiles: **436 instances**, **20 solids** (4 crossing), **6 glows**, **6 city tiles** (6 shared → **59** instanced meshes / **11,418** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **18** owned/probed in H14 (**18** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 H13/H14 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.16); x@1280 G14/H14 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35); x@1600 H14/I14 (155/155 covered, 0 voids, 0 sinks, y -1.37..7.98); z@960 H14/H15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; bounded Tokyo Bay harbour water sits cleanly at −1.37 m inside quay/apron geometry; 0 voids, 0 sinks below −1.5 m).
- Surface range: **-1.37 to 0.16 m**.
- Materials: `MeshStandardMaterial`: 273, `MeshBasicMaterial`: 16.
- Surfaces hit: Mesh (MeshStandardMaterial): 190; Tokyo city floor (MeshStandardMaterial): 75; Tokyo Bay sheen (MeshBasicMaterial): 16; RoadAsphalt sector (MeshStandardMaterial): 8.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-3420.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`).
- Scene observation: West harbour quay active `port` corridor (`x 1280..1600, z 640..960`) carrying `road 3 Tokyo Bay Run` (`202.27 m` at `y 0.00 m`, `101` stations, `6` harbourside parking slots with `0.00 m` max gap) along the curved bay seawall south of `H13`. `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1.jpg` verify `湾岸線` overhead gantry signage, waterfront guardrails over `-1.37 m` `Tokyo Bay sheen`, docked parked cars clear of driving lanes, and solid `-0.35/-0.38 m` westward apron.
- In-sector / nearest stations: 101 in-sector road stations; batch `street` uses `road 3 s=3420` (128.8 m, `in-sector`); edge-probe origins span edge-n road 3 s=3516, edge-s road 6 s=2840, edge-w road 6 s=3056, edge-e road 3 s=3292.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **372** road stations sampled (range 0–298.9 m) across 36 grid targets → **36 visible / 1 clear** (blocker kinds: `instanced`: 119); sample clear rays: (1521.6, 718.4) from road 0 s=3648 d=270.3 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 237 | 271,627 | 900 / 750,000 |
| survey | clay | 235 | 270,875 | 900 / 750,000 |
| survey | plan | 237 | 271,627 | 900 / 750,000 |
| survey | overview | 515 | 509,773 | 900 / 750,000 |
| survey | road-3-3420 | 497 | 435,049 | 900 / 750,000 |
| survey | street-forward | 500 | 445,239 | 900 / 750,000 |
| survey | street-back | 248 | 298,143 | 900 / 750,000 |
| survey | street-left | 177 | 224,675 | 900 / 750,000 |
| survey | street-right | 227 | 322,177 | 900 / 750,000 |
| batch | plan-clay | 193 | 247,309 | 900 / 750,000 |
| batch | overview | 515 | 509,773 | 900 / 750,000 |
| batch | street | 500 | 445,239 | 900 / 750,000 |
| sightline | sight-1 | 383 | 382,317 | 900 / 750,000 |
| sightline | edge-n | 189 | 250,201 | 900 / 750,000 |
| sightline | edge-s | 299 | 354,121 | 900 / 750,000 |
| sightline | edge-w | 177 | 292,987 | 900 / 750,000 |
| sightline | edge-e | 399 | 335,839 | 900 / 750,000 |

- Sector maxima: overall max **515** calls (`survey overview`, 509,773 tris) and **509,773** triangles (`survey overview`, 515 calls); survey max **515** calls / **509,773** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| H14 | 237 → 237 | +0.0% | 271,627 → 271,627 | +0.0% | 515 → 515 | +0.0% | 509,773 → 509,773 | +0.0% |`; content `| H14 | 436 → 436 | +0.0% | 20 → 20 | +0.0% | 6 → 6 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- Basin/quay edge transitions into `Tokyo Bay sheen` at `−1.37 m` sit inside masonry seawalls with `289/289` void coverage and `155/155` stitch seam continuity (`0` voids, `0` sinks below `−1.5 m`); no structural defect remains.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs H14` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-H14.txt`, `artifacts/tokyo/sectors/H14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs H14` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-H14.txt`, `artifacts/tokyo/void/H14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs H14` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-H14.txt`, `artifacts/tokyo/sectors/H14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
