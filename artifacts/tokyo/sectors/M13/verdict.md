# M13 — water / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses M13 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z08 **water** sector (`tokyoZones.js` / `tokyoSectors.js` open Tokyo Bay).
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in M13 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@2880 L13/M13 (155/155 covered, 0 voids, 0 sinks, y -1.4..13.44); z@320 M12/M13 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4); x@3200 M13/N13 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4); z@640 M13/M14 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z08 water sector — expected `-1.40 / -1.405 m` `Tokyo Bay` sea surface above the `-1.5 m` sink threshold, zero `-0.38 m` city floor cover).
- Surface range: **-1.4 to -1.4 m**.
- Materials: `MeshBasicMaterial`: 289.
- Surfaces hit: Tokyo Bay (MeshBasicMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `top.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Inner east-bay water sector immediately outside the elevated `Tokyo Bay Run` (`road 3`, `25.6 m` west in `L13`). `top.jpg`, `overview.jpg`, `sheet.jpg`, and `views/sight-1.jpg` confirm the `-0.38 m` floor cutout beneath the elevated deck so `Tokyo Bay` (`-1.40 m`) flows continuously past piers and under the viaduct without any dry floor slab cutting off the bay; `6 visible / 4 clear` rays from `road 3` (`L13`/`L14`) land cleanly on `Tokyo Bay (-1.40/-1.405 m)`.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=1756** (25.6 m from sector bounds, 244.8 m from sector centre, via `edge-s`); batch `street` uses `road 3 s=1616` (187.3 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **101** road stations sampled (range 25.6–295.9 m) across 36 grid targets → **6 visible / 4 clear** (blocker kinds: `instanced`: 2442, `RoadShouldersAndVerges sector`: 23, `RoadAsphalt sector`: 712, `Guardrails sector`: 1, `RoadMarkings sector`: 10); hits land exclusively on `Tokyo Bay (-1.40/-1.405 m)` at range 93.7–277.5 m (origins incl. L13 road 3 s=1512 (y=11.95 m); L13 road 3 s=1472 (y=10.78 m); L13 road 3 s=1504 (y=11.84 m); L14 road 3 s=1992 (y=12 m)) with 0 voids or unsealed openings.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 82 | 217,845 | 900 / 750,000 |
| survey | clay | 80 | 217,093 | 900 / 750,000 |
| survey | plan | 82 | 217,845 | 900 / 750,000 |
| survey | overview | 320 | 519,853 | 900 / 750,000 |
| batch | plan-clay | 39 | 196,367 | 900 / 750,000 |
| batch | overview | 320 | 519,853 | 900 / 750,000 |
| batch | street | 29 | 186,793 | 900 / 750,000 |
| sightline | sight-1 | 30 | 186,805 | 900 / 750,000 |
| sightline | sight-2 | 45 | 200,793 | 900 / 750,000 |
| sightline | sight-3 | 30 | 186,805 | 900 / 750,000 |
| sightline | sight-4 | 44 | 198,585 | 900 / 750,000 |
| sightline | edge-n | 29 | 186,793 | 900 / 750,000 |
| sightline | edge-s | 36 | 197,029 | 900 / 750,000 |
| sightline | edge-w | 29 | 186,793 | 900 / 750,000 |
| sightline | edge-e | 29 | 186,793 | 900 / 750,000 |

- Sector maxima: overall max **320** calls (`survey overview`, 519,853 tris) and **519,853** triangles (`survey overview`, 320 calls); survey max **320** calls / **519,853** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| M13 | 82 → 82 | +0.0% | 217,845 → 217,845 | +0.0% | 320 → 320 | +0.0% | 519,853 → 519,853 | +0.0% |`; content `| M13 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs M13` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-M13.txt`, `artifacts/tokyo/sectors/M13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs M13` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-M13.txt`, `artifacts/tokyo/void/M13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs M13` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-M13.txt`, `artifacts/tokyo/sectors/M13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
