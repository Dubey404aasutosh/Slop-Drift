# M10 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses M10 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z08 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in M10 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@2880 L10/M10 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-640 M09/M10 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@3200 M10/N10 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-320 M10/M11 (155/155 covered, 0 voids, 0 sinks, y -1.4..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; no water expected; solid ground/viaduct cover only).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: North bayshore apron sector directly north of the open-bay wall (`z = -320`, `M10/M11` seam transitions cleanly `-0.38 .. -1.40 m`). `sheet.jpg` confirms solid `-0.38 m` `Tokyo city floor` abutting `L10` (`road 6` at `475.5 m`, `0` sightline stations within 300 m, `sector-interior` batch `street` fallback).
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=11516** (475.5 m from sector bounds, 701.5 m from sector centre, via `edge-n`); batch `street` uses `sector-interior` fallback (centre beyond 650 m; `edge-n` `road 6 s=11516` at 475.5 m edge / 701.5 m centre).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (range none within 300 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: none); beyond the 300 m road sightline radius.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 61 | 196,581 | 900 / 750,000 |
| survey | clay | 59 | 195,829 | 900 / 750,000 |
| survey | plan | 61 | 196,581 | 900 / 750,000 |
| survey | overview | 234 | 395,349 | 900 / 750,000 |
| batch | plan-clay | 16 | 170,511 | 900 / 750,000 |
| batch | overview | 234 | 395,349 | 900 / 750,000 |
| batch | street | 57 | 209,825 | 900 / 750,000 |
| sightline | edge-n | 62 | 201,927 | 900 / 750,000 |
| sightline | edge-s | 63 | 223,635 | 900 / 750,000 |
| sightline | edge-w | 59 | 199,817 | 900 / 750,000 |
| sightline | edge-e | 62 | 201,927 | 900 / 750,000 |

- Sector maxima: overall max **234** calls (`survey overview`, 395,349 tris) and **395,349** triangles (`survey overview`, 234 calls); survey max **234** calls / **395,349** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| M10 | 61 → 61 | +0.0% | 196,581 → 196,581 | +0.0% | 234 → 234 | +0.0% | 395,349 → 395,349 | +0.0% |`; content `| M10 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs M10` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-M10.txt`, `artifacts/tokyo/sectors/M10/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs M10` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-M10.txt`, `artifacts/tokyo/void/M10.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs M10` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-M10.txt`, `artifacts/tokyo/sectors/M10/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
