# I11 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses I11 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in I11 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1600 H11/I11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-320 I10/I11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@0 I11/I12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1920 I11/J11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Empty `-0.38 m` `Tokyo city floor` backdrop immediately north of port entry `I12` (`road 3` sits 125.3 m south). Although 34 clear lines-of-sight from `road 3` cross into `I11`, `views/sight-1.jpg`, `sheet.jpg`, and stitched plates confirm continuous unbroken `-0.38 m` city floor with zero holes, sunken edges, or exposed geometry.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=332** (125.3 m from sector bounds, 285.3 m from sector centre, via `edge-s`); batch `street` uses `road 3 s=336` (285.3 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **288** road stations sampled (range 125.3–298.2 m) across 36 grid targets → **36 visible / 34 clear** (blocker hits: `instanced`: 2823; 34 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 240 | 298,542 | 900 / 750,000 |
| survey | clay | 238 | 297,790 | 900 / 750,000 |
| survey | plan | 240 | 298,542 | 900 / 750,000 |
| survey | overview | 355 | 457,592 | 900 / 750,000 |
| batch | plan-clay | 198 | 277,864 | 900 / 750,000 |
| batch | overview | 355 | 457,592 | 900 / 750,000 |
| batch | street | 248 | 352,022 | 900 / 750,000 |
| sightline | sight-1 | 313 | 366,848 | 900 / 750,000 |
| sightline | sight-2 | 275 | 347,444 | 900 / 750,000 |
| sightline | sight-3 | 250 | 331,806 | 900 / 750,000 |
| sightline | sight-4 | 317 | 358,094 | 900 / 750,000 |
| sightline | edge-n | 169 | 270,052 | 900 / 750,000 |
| sightline | edge-s | 241 | 350,862 | 900 / 750,000 |
| sightline | edge-w | 145 | 258,810 | 900 / 750,000 |
| sightline | edge-e | 254 | 371,058 | 900 / 750,000 |

- Sector maxima: overall max **355** calls (`survey overview`, 457,592 tris) and **457,592** triangles (`survey overview`, 355 calls); survey max **355** calls / **457,592** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I11 | 240 → 240 | +0.0% | 298,542 → 298,542 | +0.0% | 355 → 355 | +0.0% | 457,592 → 457,592 | +0.0% |`; content `| I11 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I11` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-I11.txt`, `artifacts/tokyo/sectors/I11/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I11` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-I11.txt`, `artifacts/tokyo/void/I11.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I11` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-I11.txt`, `artifacts/tokyo/sectors/I11/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
