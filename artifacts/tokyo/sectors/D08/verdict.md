# D08 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses D08 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **125 instances**, **0 solids** (0 crossing), **0 glows**, **3 city tiles** (2 shared → **20** instanced meshes / **1,988** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in D08 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@0 C08/D08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-960 D08/D09 (155/155 covered, 0 voids, 0 sinks, y -0.38..2.95); z@-1280 D07/D08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@320 D08/E08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 196; Mesh (MeshStandardMaterial): 93.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `views/edge-n.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Open urban backdrop between `C08` and `E08` with `125` peripheral instances (`0` solids, `0` glows) and continuous `-0.38/-0.35 m` ground (`196` `Tokyo city floor`, `93` `Mesh`). `views/edge-n.jpg` shows the elevated `E08` deck parapet and illuminated office towers; `views/sight-1.jpg` confirms the clear diagonal view from surface `road 0` (`s=888`, `d=149.9 m`) across the covered `-0.35 m` ground floor alongside `Koyama Mart` and `Tsubaki Coffee` toward the lit horizon with zero holes.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=7836** (81.2 m from sector bounds, 276 m from sector centre, via `edge-w`); batch `street` shot from road 6 s=8048 (y=-2 m, d=246.6 m); clear sightlines arrive from road 0 s=888 (y=0 m, d=149.9 m), road 0 s=896 (y=0 m, d=147.2 m), road 0 s=904 (y=0 m, d=144.9 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **299** road stations sampled (range 19–299.1 m) across 36 grid targets → **36 visible / 36 clear** (blocker hits: `instanced`: 836). 299 stations sampled within 300 m; all `36/36` grid targets are `visible` and `clear` exclusively from flat surface `road 0` stations in accepted core sectors `D09/E09` (`s=888..920`, `d=141.1..149.9 m`), looking over the covered `-0.35 m` plaza floor.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 200 | 283,992 | 900 / 750,000 |
| survey | clay | 198 | 283,240 | 900 / 750,000 |
| survey | plan | 200 | 283,992 | 900 / 750,000 |
| survey | overview | 126 | 250,434 | 900 / 750,000 |
| batch | plan-clay | 158 | 261,626 | 900 / 750,000 |
| batch | overview | 126 | 250,434 | 900 / 750,000 |
| batch | street | 142 | 251,320 | 900 / 750,000 |
| sightline | sight-1 | 174 | 261,712 | 900 / 750,000 |
| sightline | sight-2 | 198 | 271,588 | 900 / 750,000 |
| sightline | sight-3 | 176 | 264,512 | 900 / 750,000 |
| sightline | sight-4 | 158 | 244,150 | 900 / 750,000 |
| sightline | edge-n | 159 | 268,148 | 900 / 750,000 |
| sightline | edge-s | 148 | 253,298 | 900 / 750,000 |
| sightline | edge-w | 256 | 331,798 | 900 / 750,000 |
| sightline | edge-e | 109 | 242,082 | 900 / 750,000 |

- Survey maxima: max calls **200** (`top`), max triangles **283,992** (`top`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| D08 | 200 → 200 | +0.0% | 283,992 → 283,992 | +0.0% | 126 → 126 | +0.0% | 250,434 → 250,434 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs D08` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-D08.txt`, `artifacts/tokyo/sectors/D08/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs D08` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-D08.txt`, `artifacts/tokyo/void/D08.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs D08` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-D08.txt`, `artifacts/tokyo/sectors/D08/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
