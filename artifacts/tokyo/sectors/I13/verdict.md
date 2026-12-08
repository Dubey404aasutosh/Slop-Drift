# I13 — link — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 9 District link (s 552.3–875.2; y 0–0 m, 326.27 m) — stratum S, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **162 stations in-sector** (District link (162 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **813 instances**, **56 solids** (4 crossing), **2 glows**, **3 city tiles** (2 shared → **22** instanced meshes / **15,608** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **54** owned/probed in I13 (**54** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1600 H13/I13 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.77); z@320 I12/I13 (155/155 covered, 0 voids, 0 sinks, y -1.37..-1.37); x@1920 I13/J13 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.77); z@640 I13/I14 (155/155 covered, 0 voids, 0 sinks, y -1.37..-1.37).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; bounded Tokyo Bay harbour water sits cleanly at −1.37 m inside quay/apron geometry; 0 voids, 0 sinks below −1.5 m).
- Surface range: **-1.37 to 0.16 m**.
- Materials: `MeshBasicMaterial`: 270, `MeshStandardMaterial`: 19.
- Surfaces hit: Tokyo Bay sheen (MeshBasicMaterial): 269; RoadAsphalt sector (MeshStandardMaterial): 9; Mesh (MeshStandardMaterial): 7; RoadMarkings sector (MeshStandardMaterial): 2; RoadShouldersAndVerges sector (MeshStandardMaterial): 1; Mesh (MeshBasicMaterial): 1.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `street-forward.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-9-714.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Over-bay express/link crossing (`x 1600..1920, z 320..640`) carrying `road 9 District link` (`326.27 m`, `y 0.00 m`) diagonally across Tokyo Bay basin water (`-1.37 m`) toward `J13` (west core seam `H13/I13`, north seam `I12/I13`, east seam `I13/J13`, south seam `I13/I14`). `top.jpg`, `overview.jpg`, `street-forward.jpg`, and `views/zone/sheet.jpg` confirm continuous bridge carriageways, unbroken twin-rail parapets on both sides, dusk skyline across the bay, and `0` clear ground/void holes (`34v/0c`).
- In-sector / nearest stations: 162 in-sector road stations; batch `street` uses `road 9 s=714` (58.5 m, `in-sector`); edge-probe origins span edge-n road 6 s=14564, edge-s road 3 s=3248, edge-w road 9 s=548, edge-e road 9 s=860.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **681** road stations sampled (range 0–299.8 m) across 36 grid targets → **34 visible / 0 clear** (blocker kinds: `instanced`: 2802).

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 210 | 315,819 | 900 / 750,000 |
| survey | clay | 208 | 315,067 | 900 / 750,000 |
| survey | plan | 210 | 315,819 | 900 / 750,000 |
| survey | overview | 464 | 548,979 | 900 / 750,000 |
| survey | road-9-714 | 189 | 269,751 | 900 / 750,000 |
| survey | street-forward | 186 | 269,497 | 900 / 750,000 |
| survey | street-back | 364 | 361,083 | 900 / 750,000 |
| survey | street-left | 317 | 413,427 | 900 / 750,000 |
| survey | street-right | 227 | 293,557 | 900 / 750,000 |
| batch | plan-clay | 208 | 315,067 | 900 / 750,000 |
| batch | overview | 464 | 548,979 | 900 / 750,000 |
| batch | street | 186 | 269,497 | 900 / 750,000 |
| sightline | edge-n | 205 | 299,163 | 900 / 750,000 |
| sightline | edge-s | 187 | 312,601 | 900 / 750,000 |
| sightline | edge-w | 194 | 297,495 | 900 / 750,000 |
| sightline | edge-e | 232 | 297,643 | 900 / 750,000 |

- Sector maxima: overall max **464** calls (`survey overview`, 548,979 tris) and **548,979** triangles (`survey overview`, 464 calls); survey max **464** calls / **548,979** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I13 | 210 → 210 | +0.0% | 315,819 → 315,819 | +0.0% | 464 → 464 | +0.0% | 548,979 → 548,979 | +0.0% |`; content `| I13 | 813 → 813 | +0.0% | 56 → 56 | +0.0% | 2 → 2 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- Basin/quay edge transitions into `Tokyo Bay sheen` at `−1.37 m` sit inside masonry seawalls with `289/289` void coverage and `155/155` stitch seam continuity (`0` voids, `0` sinks below `−1.5 m`); no structural defect remains.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I13` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-I13.txt`, `artifacts/tokyo/sectors/I13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I13` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-I13.txt`, `artifacts/tokyo/void/I13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I13` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-I13.txt`, `artifacts/tokyo/sectors/I13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
