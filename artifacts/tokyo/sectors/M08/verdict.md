# M08 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses M08 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z08 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in M08 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@2880 L08/M08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-1280 M07/M08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@3200 M08/N08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-960 M08/M09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; no water expected; solid ground/viaduct cover only).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Backdrop sector south of `M07` (`x 2880..3200, z -1280..-960`) on solid `-0.38 m` `Tokyo city floor`. `sheet.jpg` confirms unbroken flat dark apron east of `L08` (`road 6` at `308.3 m`; `0v/0c` across `27` stations; west `L08/M08` seam 155/155 covered).
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=11492** (308.3 m from sector bounds, 479.7 m from sector centre, via `edge-s`); batch `street` uses `road 6 s=11472` (476.3 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **27** road stations sampled (range 280.5–299.9 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 972); all sightlines blocked by road/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 60 | 195,959 | 900 / 750,000 |
| survey | clay | 58 | 195,207 | 900 / 750,000 |
| survey | plan | 60 | 195,959 | 900 / 750,000 |
| survey | overview | 216 | 330,207 | 900 / 750,000 |
| batch | plan-clay | 19 | 174,425 | 900 / 750,000 |
| batch | overview | 216 | 330,207 | 900 / 750,000 |
| batch | street | 59 | 193,407 | 900 / 750,000 |
| sightline | edge-n | 59 | 190,493 | 900 / 750,000 |
| sightline | edge-s | 57 | 192,191 | 900 / 750,000 |
| sightline | edge-w | 58 | 191,427 | 900 / 750,000 |
| sightline | edge-e | 65 | 194,251 | 900 / 750,000 |

- Sector maxima: overall max **216** calls (`survey overview`, 330,207 tris) and **330,207** triangles (`survey overview`, 216 calls); survey max **216** calls / **330,207** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| M08 | 60 → 60 | +0.0% | 195,959 → 195,959 | +0.0% | 216 → 216 | +0.0% | 330,207 → 330,207 | +0.0% |`; content `| M08 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs M08` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-M08.txt`, `artifacts/tokyo/sectors/M08/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs M08` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-M08.txt`, `artifacts/tokyo/void/M08.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs M08` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-M08.txt`, `artifacts/tokyo/sectors/M08/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
