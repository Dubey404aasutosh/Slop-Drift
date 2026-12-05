# L11 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses L11 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in L11 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge defers to Z08): z@-320 L10/L11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@2560 K11/L11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@0 L11/L12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Outer northeast Z07 backdrop corner on solid `-0.38 m` `Tokyo city floor` (`road 3` is 428 m distant, `0` stations within 300 m, `0v/0c`). East edge `L11/M11` defers to Z08; `contact.jpg`, `sheet.jpg`, and stitched plates show a clean uninterrupted apron.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=1448** (428 m from sector bounds, 588 m from sector centre, via `edge-s`); batch `street` uses `road 3 s=1440` (588 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (range n/a) across 36 grid targets → **0 visible / 0 clear** (blocker hits: none; 0 stations inside the 300 m horizon).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 61 | 196,612 | 900 / 750,000 |
| survey | clay | 59 | 195,860 | 900 / 750,000 |
| survey | plan | 61 | 196,612 | 900 / 750,000 |
| survey | overview | 247 | 416,166 | 900 / 750,000 |
| batch | plan-clay | 16 | 170,542 | 900 / 750,000 |
| batch | overview | 247 | 416,166 | 900 / 750,000 |
| batch | street | 80 | 240,872 | 900 / 750,000 |
| sightline | edge-n | 86 | 231,528 | 900 / 750,000 |
| sightline | edge-s | 83 | 245,396 | 900 / 750,000 |
| sightline | edge-w | 52 | 195,914 | 900 / 750,000 |
| sightline | edge-e | 77 | 237,320 | 900 / 750,000 |

- Sector maxima: overall max **247** calls (`survey overview`, 416,166 tris) and **416,166** triangles (`survey overview`, 247 calls); survey max **247** calls / **416,166** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L11 | 61 → 61 | +0.0% | 196,612 → 196,612 | +0.0% | 247 → 247 | +0.0% | 416,166 → 416,166 | +0.0% |`; content `| L11 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L11` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L11.txt`, `artifacts/tokyo/sectors/L11/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L11` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L11.txt`, `artifacts/tokyo/void/L11.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L11` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L11.txt`, `artifacts/tokyo/sectors/L11/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
