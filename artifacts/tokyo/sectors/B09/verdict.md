# B09 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses B09 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **160 instances**, **0 solids** (0 crossing), **0 glows**, **7 city tiles** (6 shared → **108** instanced meshes / **49,724** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in B09 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@-320 B09/C09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-960 B08/B09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@-640 A09/B09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-640 B09/B10 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 90; Tokyo city floor (MeshStandardMaterial): 199.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/sight-1.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Inner backdrop north of Shibuya core (`B10`) carrying `160` adjacent street-corridor instances (`0` solids, `0` glows) over continuous `-0.38/-0.35 m` floor. `views/zone/sheet.jpg` (`street` from `road 1 s=896, d=233.3 m`) shows `Torihachi` and `Koyama Mart` frontage cleanly seating onto kerbs; `views/sight-1.jpg` views a narrow 2 m side-alley gap (`road 1 s=808, d=74.8 m`) onto the solid dark floor and far skyline.
- Nearest road / station / distance: nearest edge-probe station is **road 1 s=900** (73.2 m from sector bounds, 233.2 m from sector centre, via `edge-s`); batch `street` shot from road 1 s=896 (y=0 m, d=233.3 m); clear sightlines arrive from road 1 s=808 (y=0 m, d=74.8 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **271** road stations sampled (range 12.3–298.8 m) across 36 grid targets → **2 visible / 2 clear** (blocker hits: `instanced`: 9276). 271 stations sampled within 300 m yield `2 visible / 2 clear` points (`road 1 s=808, d=74.8 m`), both reading the covered `-0.35/-0.38 m` apron between building flanks.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 172 | 278,112 | 900 / 750,000 |
| survey | clay | 170 | 277,360 | 900 / 750,000 |
| survey | plan | 172 | 278,112 | 900 / 750,000 |
| survey | overview | 146 | 263,522 | 900 / 750,000 |
| batch | plan-clay | 131 | 257,362 | 900 / 750,000 |
| batch | overview | 146 | 263,522 | 900 / 750,000 |
| batch | street | 131 | 244,902 | 900 / 750,000 |
| sightline | sight-1 | 141 | 253,570 | 900 / 750,000 |
| sightline | edge-n | 339 | 357,238 | 900 / 750,000 |
| sightline | edge-s | 130 | 244,830 | 900 / 750,000 |
| sightline | edge-w | 339 | 399,748 | 900 / 750,000 |
| sightline | edge-e | 121 | 241,016 | 900 / 750,000 |

- Survey maxima: max calls **172** (`top`), max triangles **278,112** (`top`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| B09 | 172 → 172 | +0.0% | 278,112 → 278,112 | +0.0% | 146 → 146 | +0.0% | 263,522 → 263,522 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B09` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-B09.txt`, `artifacts/tokyo/sectors/B09/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B09` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-B09.txt`, `artifacts/tokyo/void/B09.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B09` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-B09.txt`, `artifacts/tokyo/sectors/B09/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
