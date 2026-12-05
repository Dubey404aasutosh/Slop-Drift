# F17 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- No carriageway crosses F17 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z10 **backdrop** sector.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in F17 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (south edge `z = 1920` is map envelope): x@640 E17/F17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@1600 F16/F17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@960 F17/G17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `views/edge-s.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Southern map-envelope `backdrop` apron (`x 640..960, z 1600..1920`, `0` in-sector stations, `0` stations within 300 m) completing row 17 between accepted Z09 `E17`, `F16`, and `G17` on pure `-0.38 m` `Tokyo city floor` (`289/289`). `views/edge-s.jpg`, `views/zone/sheet.jpg`, and `artifacts/tokyo/stitch-top.jpg` confirm seamless south boundary floor plating out to `z = 1920` with zero voids.
- Nearest road / station / distance: edge-probe origins span edge-n road 6 s=2572, edge-s road 6 s=2320, edge-w road 6 s=4316, edge-e road 6 s=2372; batch `street` uses `sector-interior` vantage (no nearby road station within search window).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (outside 300 m sampling radius) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: none).

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 58 | 195,915 | 900 / 750,000 |
| survey | clay | 56 | 195,163 | 900 / 750,000 |
| survey | plan | 58 | 195,915 | 900 / 750,000 |
| survey | overview | 218 | 352,651 | 900 / 750,000 |
| batch | plan-clay | 18 | 177,893 | 900 / 750,000 |
| batch | overview | 218 | 352,651 | 900 / 750,000 |
| batch | street | 146 | 263,023 | 900 / 750,000 |
| sightline | edge-n | 55 | 192,321 | 900 / 750,000 |
| sightline | edge-s | 66 | 196,155 | 900 / 750,000 |
| sightline | edge-w | 75 | 213,969 | 900 / 750,000 |
| sightline | edge-e | 57 | 196,573 | 900 / 750,000 |

- Sector maxima: overall max **218** calls (`survey overview`, 352,651 tris) and **352,651** triangles (`survey overview`, 218 calls); survey max **218** calls / **352,651** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| F17 | 58 → 58 | +0.0% | 195,915 → 195,915 | +0.0% | 218 → 218 | +0.0% | 352,651 → 352,651 | +0.0% |`; content `| F17 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: `-0.38 m` `Tokyo city floor` (and `-0.35 m` apron where bordering active tiles) holds `289/289` void coverage and all stitch seams at `0` voids / `0` sinks.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs F17` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-F17.txt`, `artifacts/tokyo/sectors/F17/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs F17` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-F17.txt`, `artifacts/tokyo/void/F17.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs F17` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-F17.txt`, `artifacts/tokyo/sectors/F17/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
