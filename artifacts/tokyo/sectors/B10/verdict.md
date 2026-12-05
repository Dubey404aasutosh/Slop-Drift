# B10 — shibuya / core — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 1 Shibuya Neon Circuit (s 542.2–1058.9; y 0–0 m, 520.06 m).
- Road probes: **259 stations in-sector** (Shibuya Neon Circuit (259 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge: **0** raised bridge/tunnel barrier edges required on flat at-grade carriageways (0 misses).
- Parking slots: **16** probed, **0** blocked (max ground gap **0.00 m**, station range **567–1047**).
- Terminal gates: **0** in sector.
- Content & tiles: **3,711 instances**, **288 solids** (21 crossing), **79 glows**, **14 city tiles** (9 shared → **257** instanced meshes / **100,844** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **275** owned/probed in B10 (**260** self, **15** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@-320 B10/C10 (155/155 covered, 0 voids, 0 sinks, y -0.35..107.21); z@-640 B09/B10 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35); x@-640 A10/B10 (155/155 covered, 0 voids, 0 sinks, y -0.35..29.52); z@-320 B10/B11 (155/155 covered, 0 voids, 0 sinks, y -0.38..91.65).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 89.67 m**.
- Materials: `MeshStandardMaterial`: 286, `MeshBasicMaterial`: 3.
- Surfaces hit: Mesh (MeshStandardMaterial): 231; RoadAsphalt sector (MeshStandardMaterial): 25; Mesh (MeshBasicMaterial): 3; Tokyo city floor (MeshStandardMaterial): 30.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-1-801.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Shibuya Neon Circuit S-bend (`road 1 s=542.2..1058.9, y=0 m`, `16` parking slots, `3,711` instances, `79` glows) carrying the `Neon Switchback` circuit zone. `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1.jpg` confirm saturated signage (`Koyama Mart`, `Tsubaki Coffee`, `Tsukikage Ramen`, `Sakura Pharmacy`), continuous kerbs, street lamps, and zero floating geometry.
- In-sector / nearest stations: 259 in-sector road stations; nearest edge-probe origins span `edge-n` road 1 s=900, `edge-s` road 1 s=540, `edge-w` road 1 s=1160, `edge-e` road 1 s=700.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **696** road stations sampled (range 0–298.6 m) across 36 grid targets → **35 visible / 23 clear** (blocker hits: `instanced`: 6203, `RoadShouldersAndVerges sector`: 4, `RoadAsphalt sector`: 26). 696 stations in 300 m range yield `35 visible / 23 clear` points (`12` `solidBlocked`) looking from in-sector/adjacent surface `road 1` (`s=808..1728`) onto the covered inner-block apron (`-0.38..-0.35 m`) behind street-facing buildings.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 573 | 483,158 | 900 / 750,000 |
| survey | clay | 571 | 482,406 | 900 / 750,000 |
| survey | plan | 573 | 483,158 | 900 / 750,000 |
| survey | overview | 378 | 368,392 | 900 / 750,000 |
| survey | road-1-801 | 279 | 320,552 | 900 / 750,000 |
| survey | street-forward | 248 | 297,676 | 900 / 750,000 |
| survey | street-back | 579 | 536,658 | 900 / 750,000 |
| survey | street-left | 570 | 489,342 | 900 / 750,000 |
| survey | street-right | 148 | 263,374 | 900 / 750,000 |
| batch | plan-clay | 530 | 460,512 | 900 / 750,000 |
| batch | overview | 378 | 368,392 | 900 / 750,000 |
| batch | street | 248 | 297,676 | 900 / 750,000 |
| sightline | sight-1 | 656 | 591,166 | 900 / 750,000 |
| sightline | sight-2 | 651 | 581,926 | 900 / 750,000 |
| sightline | sight-3 | 513 | 493,596 | 900 / 750,000 |
| sightline | sight-4 | 600 | 543,296 | 900 / 750,000 |
| sightline | edge-n | 593 | 512,206 | 900 / 750,000 |
| sightline | edge-s | 344 | 335,310 | 900 / 750,000 |
| sightline | edge-w | 638 | 552,668 | 900 / 750,000 |
| sightline | edge-e | 362 | 360,352 | 900 / 750,000 |

- Survey maxima: max calls **579** (`street-back`), max triangles **536,658** (`street-back`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| B10 | 573 → 573 | +0.0% | 483,158 → 483,158 | +0.0% | 378 → 378 | +0.0% | 368,392 → 368,392 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B10` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-B10.txt`, `artifacts/tokyo/sectors/B10/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B10` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-B10.txt`, `artifacts/tokyo/void/B10.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B10` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-B10.txt`, `artifacts/tokyo/sectors/B10/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
