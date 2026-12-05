# N07 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses N07 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z08 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in N07 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (2) (north seam `N06/N07` at `z = -1600` defers to Z05; east edge `x = 3520` is map envelope): x@3200 M07/N07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-1280 N07/N08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; no water expected; solid ground/viaduct cover only).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Northeast Z08 backdrop belt east of `M07` (`x 3200..3520, z -1600..-1280`). `overview.jpg` and `sheet.jpg` confirm continuous dark `-0.38 m` `Tokyo city floor` apron extending cleanly to the eastern map horizon with `L07`/`M07` expressway lighting behind the `175.3 m` western ridge (`0v/0c` across `52` road stations; north seam `N06/N07` defers to Z05; east `x = 3520` is map envelope).
- Nearest road / station / distance: nearest edge-probe station is **road 2 s=2720** (175.3 m from sector bounds, 399.6 m from sector centre, via `edge-e`); batch `street` uses `road 2 s=2672` (395.1 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **52** road stations sampled (range 168.9–293.6 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 1872); all sightlines blocked by road/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 81 | 207,875 | 900 / 750,000 |
| survey | clay | 79 | 207,123 | 900 / 750,000 |
| survey | plan | 81 | 207,875 | 900 / 750,000 |
| survey | overview | 189 | 294,841 | 900 / 750,000 |
| batch | plan-clay | 39 | 185,645 | 900 / 750,000 |
| batch | overview | 189 | 294,841 | 900 / 750,000 |
| batch | street | 48 | 186,487 | 900 / 750,000 |
| sightline | edge-n | 49 | 188,289 | 900 / 750,000 |
| sightline | edge-s | 53 | 187,043 | 900 / 750,000 |
| sightline | edge-w | 54 | 186,539 | 900 / 750,000 |
| sightline | edge-e | 46 | 187,215 | 900 / 750,000 |

- Sector maxima: overall max **189** calls (`survey overview`, 294,841 tris) and **294,841** triangles (`survey overview`, 189 calls); survey max **189** calls / **294,841** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| N07 | 81 → 81 | +0.0% | 207,875 → 207,875 | +0.0% | 189 → 189 | +0.0% | 294,841 → 294,841 | +0.0% |`; content `| N07 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs N07` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-N07.txt`, `artifacts/tokyo/sectors/N07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs N07` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-N07.txt`, `artifacts/tokyo/void/N07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs N07` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-N07.txt`, `artifacts/tokyo/sectors/N07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
