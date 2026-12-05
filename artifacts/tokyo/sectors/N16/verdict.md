# N16 — water / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses N16 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z08 **water** sector (`tokyoZones.js` / `tokyoSectors.js` open Tokyo Bay).
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in N16 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge `x = 3520` is map envelope): z@1280 N15/N16 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4); x@3200 M16/N16 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4); z@1600 N16/N17 (155/155 covered, 0 voids, 0 sinks, y -1.41..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z08 water sector — expected `-1.40 / -1.405 m` `Tokyo Bay` sea surface above the `-1.5 m` sink threshold, zero `-0.38 m` city floor cover).
- Surface range: **-1.41 to -1.4 m**.
- Materials: `MeshBasicMaterial`: 289.
- Surfaces hit: Tokyo Bay (MeshBasicMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Southeast open-bay water corner (`x 3200..3520, z 1280..1600`) meeting the southern quay wall at `z = 1600` (`N16/N17` seam `-1.41 .. -0.38 m`, `247` rays at `-1.40 m` and `42` at `-1.41 m` from `bayLevel - 0.005 = -1.405 m` float rounding). `overview.jpg` and `sheet.jpg` confirm solid `-1.405 m` water meeting the south dark apron (`0` stations within 300 m; `sector-interior` batch `street`).
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=1992** (556.4 m from sector bounds, 782.5 m from sector centre, via `edge-s`); batch `street` uses `sector-interior` fallback (centre beyond 650 m; `edge-s` `road 3 s=1992` at 556.4 m edge / 782.5 m centre).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (range none within 300 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: none); beyond the 300 m road sightline radius.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 59 | 195,917 | 900 / 750,000 |
| survey | clay | 57 | 195,165 | 900 / 750,000 |
| survey | plan | 59 | 195,917 | 900 / 750,000 |
| survey | overview | 372 | 563,875 | 900 / 750,000 |
| batch | plan-clay | 16 | 174,439 | 900 / 750,000 |
| batch | overview | 372 | 563,875 | 900 / 750,000 |
| batch | street | 33 | 192,089 | 900 / 750,000 |
| sightline | edge-n | 27 | 182,707 | 900 / 750,000 |
| sightline | edge-s | 27 | 182,707 | 900 / 750,000 |
| sightline | edge-w | 28 | 184,915 | 900 / 750,000 |
| sightline | edge-e | 27 | 182,707 | 900 / 750,000 |

- Sector maxima: overall max **372** calls (`survey overview`, 563,875 tris) and **563,875** triangles (`survey overview`, 372 calls); survey max **372** calls / **563,875** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| N16 | 59 → 59 | +0.0% | 195,917 → 195,917 | +0.0% | 372 → 372 | +0.0% | 563,875 → 563,875 | +0.0% |`; content `| N16 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs N16` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-N16.txt`, `artifacts/tokyo/sectors/N16/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs N16` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-N16.txt`, `artifacts/tokyo/void/N16.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs N16` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-N16.txt`, `artifacts/tokyo/sectors/N16/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
