# K12 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses K12 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **14 instances** (crossing props from adjacent active border tiles), **1 solids** (1 crossing), **0 glows**, **4 city tiles** (3 shared → **18** instanced meshes / **1,950** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in K12 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@0 K11/K12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@2240 J12/K12 (155/155 covered, 0 voids, 0 sinks, y -0.38..9.92); x@2560 K12/L12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@320 K12/K13 (155/155 covered, 0 voids, 0 sinks, y -0.35..9.92).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 239; Mesh (MeshStandardMaterial): 50.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Flat northeast dockland apron backdrop (`-0.38 m` floor / `-0.35 m` coarse ground) touching shared border tiles (`14` instances, `1` crossing solid from adjacent road corridors, `0` owned solids). `views/sight-1.jpg` from `road 3` confirms a wide, continuous bayshore apron bordered by grounded dockside structures and unobstructed skyline.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=748** (99.4 m from sector bounds, 264.4 m from sector centre, via `edge-w`); batch `street` uses `road 3 s=816` (254.9 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **271** road stations sampled (range 40.3–299.8 m) across 36 grid targets → **36 visible / 28 clear** (blocker hits: `instanced`: 480; 28 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 160 | 250,960 | 900 / 750,000 |
| survey | clay | 158 | 250,208 | 900 / 750,000 |
| survey | plan | 160 | 250,960 | 900 / 750,000 |
| survey | overview | 417 | 522,868 | 900 / 750,000 |
| batch | plan-clay | 115 | 224,890 | 900 / 750,000 |
| batch | overview | 417 | 522,868 | 900 / 750,000 |
| batch | street | 70 | 212,854 | 900 / 750,000 |
| sightline | sight-1 | 149 | 236,372 | 900 / 750,000 |
| sightline | sight-2 | 86 | 217,316 | 900 / 750,000 |
| sightline | sight-3 | 108 | 224,506 | 900 / 750,000 |
| sightline | sight-4 | 66 | 200,046 | 900 / 750,000 |
| sightline | edge-n | 77 | 208,806 | 900 / 750,000 |
| sightline | edge-s | 115 | 268,010 | 900 / 750,000 |
| sightline | edge-w | 69 | 202,570 | 900 / 750,000 |
| sightline | edge-e | 195 | 326,810 | 900 / 750,000 |

- Sector maxima: overall max **417** calls (`survey overview`, 522,868 tris) and **522,868** triangles (`survey overview`, 417 calls); survey max **417** calls / **522,868** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| K12 | 160 → 160 | +0.0% | 250,960 → 250,960 | +0.0% | 417 → 417 | +0.0% | 522,868 → 522,868 | +0.0% |`; content `| K12 | 14 → 14 | +0.0% | 1 → 1 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs K12` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-K12.txt`, `artifacts/tokyo/sectors/K12/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs K12` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-K12.txt`, `artifacts/tokyo/void/K12.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs K12` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-K12.txt`, `artifacts/tokyo/sectors/K12/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
