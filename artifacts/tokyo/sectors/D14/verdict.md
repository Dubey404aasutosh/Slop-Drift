# D14 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses D14 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **282 instances**, **22 solids** (13 crossing), **6 glows**, **4 city tiles** (2 shared → **71** instanced meshes / **37,294** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **13** owned/probed in D14 (**13** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 D13/D14 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@0 C14/D14 (155/155 covered, 0 voids, 0 sinks, y -0.38..54.47); x@320 D14/E14 (155/155 covered, 0 voids, 0 sinks, y -0.38..38.32); z@960 D14/D15 (155/155 covered, 0 voids, 0 sinks, y -0.35..78.23).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 12.24 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 175; Mesh (MeshStandardMaterial): 114.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`).
- Scene observation: Central pocket backdrop sector (`x 0..320, z 960..1280`) framed by `C14`, `D15`, and `E14`, holding `13` peripheral FR-003 solids (`0` stations in-sector). `sheet.jpg` and `views/sight-1.jpg` (`4v/3c` from `C13 road 1 s=2608`) confirm continuous `-0.35 / -0.38 m` ground cover, sealed masonry yard walls behind setbacks, and clean `155/155` seams on all four sides.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=4536** (21.5 m from sector bounds, 200.4 m from sector centre, via `edge-n`); batch `street` uses `road 6 s=4496` (196.1 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **143** road stations sampled (range 2.1–298.8 m) across 36 grid targets → **4 visible / 3 clear** (blocker kinds: `instanced`: 4605); hits: C13 road 1 s=2608 (d=419.7 m) → (187.2, 664) [clear]; C13 road 1 s=2608 (d=496.6 m) → (241.6, 718.4) [clear]; C13 road 1 s=2616 (d=535.9 m) → (296, 718.4) [solid-blocked]; C13 road 1 s=2608 (d=573.6 m) → (296, 772.8) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 281 | 303,211 | 900 / 750,000 |
| survey | clay | 279 | 302,459 | 900 / 750,000 |
| survey | plan | 281 | 303,211 | 900 / 750,000 |
| survey | overview | 328 | 370,095 | 900 / 750,000 |
| batch | plan-clay | 236 | 277,141 | 900 / 750,000 |
| batch | overview | 328 | 370,095 | 900 / 750,000 |
| batch | street | 291 | 400,115 | 900 / 750,000 |
| sightline | sight-1 | 169 | 277,107 | 900 / 750,000 |
| sightline | edge-n | 278 | 380,669 | 900 / 750,000 |
| sightline | edge-s | 263 | 370,483 | 900 / 750,000 |
| sightline | edge-w | 276 | 348,183 | 900 / 750,000 |
| sightline | edge-e | 239 | 318,507 | 900 / 750,000 |

- Sector maxima: overall max **328** calls (`survey overview`, 370,095 tris) and **400,115** triangles (`batch street`, 291 calls); survey max **328** calls / **370,095** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| D14 | 281 → 281 | +0.0% | 303,211 → 303,211 | +0.0% | 328 → 328 | +0.0% | 370,095 → 370,095 | +0.0% |`; content `| D14 | 282 → 282 | +0.0% | 22 → 22 | +0.0% | 6 → 6 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs D14` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-D14.txt`, `artifacts/tokyo/sectors/D14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs D14` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-D14.txt`, `artifacts/tokyo/void/D14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs D14` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-D14.txt`, `artifacts/tokyo/sectors/D14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
