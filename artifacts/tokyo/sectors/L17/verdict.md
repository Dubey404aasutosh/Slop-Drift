# L17 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses L17 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in L17 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (2) (east edge defers to Z08; south edge is the outer `z = 1920 m` map boundary): z@1600 L16/L17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@2560 K17/L17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Far southeast corner backdrop on uninterrupted `-0.38 m` `Tokyo city floor` (`road 6` at `317.1 m` northwest, `0` stations inside 300 m cull, `0v/0c`). East seam `L17/M17` defers to Z08; south edge terminates cleanly at `z = 1920 m`.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=1284** (317.1 m from sector bounds, 536.4 m from sector centre, via `edge-e`); batch `street` uses `road 6 s=1296` (535.9 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (range n/a) across 36 grid targets → **0 visible / 0 clear** (blocker hits: none; 0 stations inside the 300 m horizon).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 63 | 198,242 | 900 / 750,000 |
| survey | clay | 61 | 197,490 | 900 / 750,000 |
| survey | plan | 63 | 198,242 | 900 / 750,000 |
| survey | overview | 374 | 555,686 | 900 / 750,000 |
| batch | plan-clay | 21 | 175,508 | 900 / 750,000 |
| batch | overview | 374 | 555,686 | 900 / 750,000 |
| batch | street | 51 | 187,540 | 900 / 750,000 |
| sightline | edge-n | 55 | 189,988 | 900 / 750,000 |
| sightline | edge-s | 50 | 185,734 | 900 / 750,000 |
| sightline | edge-w | 48 | 185,696 | 900 / 750,000 |
| sightline | edge-e | 54 | 189,960 | 900 / 750,000 |

- Sector maxima: overall max **374** calls (`survey overview`, 555,686 tris) and **555,686** triangles (`survey overview`, 374 calls); survey max **374** calls / **555,686** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L17 | 63 → 63 | +0.0% | 198,242 → 198,242 | +0.0% | 374 → 374 | +0.0% | 555,686 → 555,686 | +0.0% |`; content `| L17 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L17` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L17.txt`, `artifacts/tokyo/sectors/L17/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L17` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L17.txt`, `artifacts/tokyo/void/L17.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L17` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L17.txt`, `artifacts/tokyo/sectors/L17/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
