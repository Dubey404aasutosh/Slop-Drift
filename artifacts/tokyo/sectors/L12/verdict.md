# L12 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses L12 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **5 instances** (crossing props from adjacent active border tiles), **0 solids** (0 crossing), **0 glows**, **2 city tiles** (1 shared → **2** instanced meshes / **12** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in L12 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge defers to Z08): z@0 L11/L12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@2560 K12/L12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@320 L12/L13 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 277; Mesh (MeshStandardMaterial): 12.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Northeast port apron backdrop (`-0.38 / -0.35 m`, `5` border-tile instances, `0` solids) north of elevated `road 3` (`L13`). `views/sight-1.jpg` shows clean `road 3` carriageways looking out across bounded bay water, continuous quay walls, and intact `-0.35/-0.38 m` background ground.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=1448** (108 m from sector bounds, 268 m from sector centre, via `edge-n`); batch `street` uses `road 3 s=1440` (268 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **92** road stations sampled (range 108–299.6 m) across 36 grid targets → **36 visible / 31 clear** (blocker hits: `instanced`: 265; 31 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 80 | 211,944 | 900 / 750,000 |
| survey | clay | 78 | 211,192 | 900 / 750,000 |
| survey | plan | 80 | 211,944 | 900 / 750,000 |
| survey | overview | 299 | 482,958 | 900 / 750,000 |
| batch | plan-clay | 35 | 185,874 | 900 / 750,000 |
| batch | overview | 299 | 482,958 | 900 / 750,000 |
| batch | street | 79 | 239,802 | 900 / 750,000 |
| sightline | sight-1 | 86 | 221,208 | 900 / 750,000 |
| sightline | sight-2 | 67 | 204,408 | 900 / 750,000 |
| sightline | sight-3 | 59 | 198,458 | 900 / 750,000 |
| sightline | sight-4 | 59 | 198,458 | 900 / 750,000 |
| sightline | edge-n | 83 | 245,396 | 900 / 750,000 |
| sightline | edge-s | 83 | 245,396 | 900 / 750,000 |
| sightline | edge-w | 60 | 213,320 | 900 / 750,000 |
| sightline | edge-e | 81 | 242,456 | 900 / 750,000 |

- Sector maxima: overall max **299** calls (`survey overview`, 482,958 tris) and **482,958** triangles (`survey overview`, 299 calls); survey max **299** calls / **482,958** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L12 | 80 → 80 | +0.0% | 211,944 → 211,944 | +0.0% | 299 → 299 | +0.0% | 482,958 → 482,958 | +0.0% |`; content `| L12 | 5 → 5 | +0.0% | 0 → 0 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L12` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L12.txt`, `artifacts/tokyo/sectors/L12/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L12` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L12.txt`, `artifacts/tokyo/void/L12.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L12` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L12.txt`, `artifacts/tokyo/sectors/L12/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
