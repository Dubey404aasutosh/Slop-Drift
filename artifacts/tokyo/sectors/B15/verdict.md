# B15 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses B15 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **1 instances**, **0 solids** (0 crossing), **0 glows**, **1 city tiles** (1 shared → **21** instanced meshes / **1,656** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in B15 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@960 B14/B15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@-640 A15/B15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-320 B15/C15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@1280 B15/B16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 283; Mesh (MeshStandardMaterial): 6.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `views/edge-n.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Backdrop sector south of `B14` (`x -640..-320, z 1280..1600`) transitioning from `-0.35 m` tour apron to `-0.38 m` `Tokyo city floor`. `overview.jpg`, `views/edge-n.jpg`, and `sheet.jpg` (`0v/0c` across `90` stations) confirm solid ground cover and sealed retail/yard frontages along the `B14` corridor.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=4932** (110.1 m from sector bounds, 323.4 m from sector centre, via `edge-s`); batch `street` uses `road 6 s=4992` (317.6 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **90** road stations sampled (range 107.9–299 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 3240); all sightlines blocked by frontage/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 128 | 242,287 | 900 / 750,000 |
| survey | clay | 126 | 241,535 | 900 / 750,000 |
| survey | plan | 128 | 242,287 | 900 / 750,000 |
| survey | overview | 155 | 253,073 | 900 / 750,000 |
| batch | plan-clay | 83 | 216,217 | 900 / 750,000 |
| batch | overview | 155 | 253,073 | 900 / 750,000 |
| batch | street | 71 | 209,645 | 900 / 750,000 |
| sightline | edge-n | 66 | 125,295 | 900 / 750,000 |
| sightline | edge-s | 67 | 209,089 | 900 / 750,000 |
| sightline | edge-w | 66 | 126,269 | 900 / 750,000 |
| sightline | edge-e | 78 | 210,419 | 900 / 750,000 |

- Sector maxima: overall max **155** calls (`survey overview`, 253,073 tris) and **253,073** triangles (`survey overview`, 155 calls); survey max **155** calls / **253,073** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| B15 | 128 → 128 | +0.0% | 242,287 → 242,287 | +0.0% | 155 → 155 | +0.0% | 253,073 → 253,073 | +0.0% |`; content `| B15 | 1 → 1 | +0.0% | 0 → 0 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B15` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-B15.txt`, `artifacts/tokyo/sectors/B15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B15` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-B15.txt`, `artifacts/tokyo/void/B15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B15` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-B15.txt`, `artifacts/tokyo/sectors/B15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
