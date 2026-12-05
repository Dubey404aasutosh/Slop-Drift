# N11 — water / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses N11 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z08 **water** sector (`tokyoZones.js` / `tokyoSectors.js` open Tokyo Bay).
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in N11 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge `x = 3520` is map envelope): z@-320 N10/N11 (155/155 covered, 0 voids, 0 sinks, y -1.4..-0.38); x@3200 M11/N11 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4); z@0 N11/N12 (155/155 covered, 0 voids, 0 sinks, y -1.4..-1.4).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z08 water sector — expected `-1.40 / -1.405 m` `Tokyo Bay` sea surface above the `-1.5 m` sink threshold, zero `-0.38 m` city floor cover).
- Surface range: **-1.4 to -1.4 m**.
- Materials: `MeshBasicMaterial`: 289.
- Surfaces hit: Tokyo Bay (MeshBasicMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Northeast corner of open Tokyo Bay (`x 3200..3520, z -320..0`) south of `N10` (`z = -320`) and east of `M11`. `overview.jpg` and `sheet.jpg` show continuous wave-textured `-1.40 m` water extending smoothly toward the eastern map boundary (`x = 4525` horizon extension, `0` stations within 300 m).
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=1552** (583.8 m from sector bounds, 809.5 m from sector centre, via `edge-n`); batch `street` uses `sector-interior` fallback (centre beyond 650 m; `edge-n` `road 3 s=1552` at 583.8 m edge / 809.5 m centre).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (range none within 300 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: none); beyond the 300 m road sightline radius.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 59 | 195,917 | 900 / 750,000 |
| survey | clay | 57 | 195,165 | 900 / 750,000 |
| survey | plan | 59 | 195,917 | 900 / 750,000 |
| survey | overview | 271 | 425,223 | 900 / 750,000 |
| batch | plan-clay | 16 | 174,439 | 900 / 750,000 |
| batch | overview | 271 | 425,223 | 900 / 750,000 |
| batch | street | 44 | 202,651 | 900 / 750,000 |
| sightline | edge-n | 31 | 188,843 | 900 / 750,000 |
| sightline | edge-s | 33 | 190,961 | 900 / 750,000 |
| sightline | edge-w | 29 | 186,793 | 900 / 750,000 |
| sightline | edge-e | 33 | 190,961 | 900 / 750,000 |

- Sector maxima: overall max **271** calls (`survey overview`, 425,223 tris) and **425,223** triangles (`survey overview`, 271 calls); survey max **271** calls / **425,223** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| N11 | 59 → 59 | +0.0% | 195,917 → 195,917 | +0.0% | 271 → 271 | +0.0% | 425,223 → 425,223 | +0.0% |`; content `| N11 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs N11` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-N11.txt`, `artifacts/tokyo/sectors/N11/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs N11` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-N11.txt`, `artifacts/tokyo/void/N11.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs N11` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-N11.txt`, `artifacts/tokyo/sectors/N11/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
