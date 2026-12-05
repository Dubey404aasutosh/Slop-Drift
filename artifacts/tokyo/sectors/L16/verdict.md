# L16 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses L16 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in L16 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge defers to Z08): z@1280 L15/L16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@2560 K16/L16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@1600 L16/L17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `views/edge-w.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Southeast outer apron backdrop on solid `-0.38 m` `Tokyo city floor` east of `K16` (`road 6` at `277.6 m` west; `0v/0c` across `14` stations). `views/edge-w.jpg` and `sheet.jpg` confirm unbroken dark apron out to the skyline (`L16/M16` east seam defers to Z08).
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=1260** (277.6 m from sector bounds, 437.6 m from sector centre, via `edge-w`); batch `street` uses `road 6 s=1264` (437.8 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **14** road stations sampled (range 277.7–299.3 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 504; all intervening sightlines blocked before reaching the sector floor).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 69 | 199,086 | 900 / 750,000 |
| survey | clay | 67 | 198,334 | 900 / 750,000 |
| survey | plan | 69 | 199,086 | 900 / 750,000 |
| survey | overview | 378 | 559,592 | 900 / 750,000 |
| batch | plan-clay | 28 | 177,264 | 900 / 750,000 |
| batch | overview | 378 | 559,592 | 900 / 750,000 |
| batch | street | 49 | 190,230 | 900 / 750,000 |
| sightline | edge-n | 45 | 195,208 | 900 / 750,000 |
| sightline | edge-s | 50 | 189,482 | 900 / 750,000 |
| sightline | edge-w | 48 | 190,252 | 900 / 750,000 |
| sightline | edge-e | 47 | 198,368 | 900 / 750,000 |

- Sector maxima: overall max **378** calls (`survey overview`, 559,592 tris) and **559,592** triangles (`survey overview`, 378 calls); survey max **378** calls / **559,592** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L16 | 69 → 69 | +0.0% | 199,086 → 199,086 | +0.0% | 378 → 378 | +0.0% | 559,592 → 559,592 | +0.0% |`; content `| L16 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L16` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L16.txt`, `artifacts/tokyo/sectors/L16/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L16` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L16.txt`, `artifacts/tokyo/void/L16.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L16` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L16.txt`, `artifacts/tokyo/sectors/L16/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
