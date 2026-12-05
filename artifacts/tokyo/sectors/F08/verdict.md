# F08 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses F08 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **179 instances**, **0 solids** (0 crossing), **0 glows**, **7 city tiles** (6 shared → **121** instanced meshes / **24,330** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in F08 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-960 F08/F09 (155/155 covered, 0 voids, 0 sinks, y -0.38..24.81); z@-1280 F07/F08 (155/155 covered, 0 voids, 0 sinks, y -0.35..57.04); x@640 E08/F08 (155/155 covered, 0 voids, 0 sinks, y -0.38..4.24); x@960 F08/G08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 111; Tokyo city floor (MeshStandardMaterial): 178.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Infill backdrop south of `F07` carrying `179` marginal instances (`0` solids, `0` glows) over continuous `-0.38/-0.35 m` ground (`178` floor, `111` `Mesh`). Batch `street` (`road 6 s=9040, y=9.5 m, d=230.1 m`) on `views/zone/sheet.jpg` shows dense illuminated mid-rises beyond the elevated viaduct parapet; `views/sight-1.jpg` confirms the diagonal view from the adjacent `road 2` ramp throat (`s=8896..8912, y=-1.28 m`) past `Koyama Mart` over the solid dark floor with zero ground holes.
- Nearest road / station / distance: nearest edge-probe station is **road 2 s=8708** (52.9 m from sector bounds, 213.4 m from sector centre, via `edge-w`); batch `street` shot from road 6 s=9040 (y=9.5 m, d=230.1 m); clear sightlines arrive from road 2 s=8912 (y=-1.28 m, d=52.3 m), road 2 s=8904 (y=-1.39 m, d=44.7 m), road 2 s=8896 (y=-1.51 m, d=37.4 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **411** road stations sampled (range 16.1–299.2 m) across 36 grid targets → **24 visible / 5 clear** (blocker hits: `instanced`: 10753). 411 stations sampled within 300 m yield `24` visible and `5` clear points from `road 2` ramp throat stations (`s=8896..8912, y=-1.51..-1.28 m, d=37.4..52.3 m`), with the remaining `19` geometrically visible points obstructed by corridor colliders (`solidBlocked`) and all rays landing on the covered floor.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 302 | 343,382 | 900 / 750,000 |
| survey | clay | 300 | 342,630 | 900 / 750,000 |
| survey | plan | 302 | 343,382 | 900 / 750,000 |
| survey | overview | 304 | 346,474 | 900 / 750,000 |
| batch | plan-clay | 261 | 324,968 | 900 / 750,000 |
| batch | overview | 304 | 346,474 | 900 / 750,000 |
| batch | street | 434 | 432,688 | 900 / 750,000 |
| sightline | sight-1 | 262 | 305,036 | 900 / 750,000 |
| sightline | sight-2 | 246 | 319,444 | 900 / 750,000 |
| sightline | sight-3 | 267 | 305,396 | 900 / 750,000 |
| sightline | edge-n | 439 | 432,546 | 900 / 750,000 |
| sightline | edge-s | 292 | 322,012 | 900 / 750,000 |
| sightline | edge-w | 311 | 356,158 | 900 / 750,000 |
| sightline | edge-e | 472 | 437,000 | 900 / 750,000 |

- Survey maxima: max calls **304** (`overview`), max triangles **346,474** (`overview`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| F08 | 302 → 302 | +0.0% | 343,382 → 343,382 | +0.0% | 304 → 304 | +0.0% | 346,474 → 346,474 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs F08` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-F08.txt`, `artifacts/tokyo/sectors/F08/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs F08` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-F08.txt`, `artifacts/tokyo/void/F08.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs F08` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-F08.txt`, `artifacts/tokyo/sectors/F08/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
