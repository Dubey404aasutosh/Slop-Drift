# B12 — shibuya / core — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 1 Shibuya Neon Circuit (s 1766–2088.9; y 0–0 m, 326.47 m); road 6 Grand Tokyo Tour (s 5863.6–6077.7; y -0.09–0 m, 217.53 m).
- Road probes: **270 stations in-sector** (Shibuya Neon Circuit (162 st), Grand Tokyo Tour (108 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **14** benign at-grade merge samples (road 6 (14 overlap samples at s=6030, 6032, 6034, 6036, 6038, 6040, 6042, 6044 owned by road 1); 0.00 m height mismatch, 0.00 m sink, matching the accepted merge pattern in C11/C12/D09/D11/F10/F13/G10/G13/H12/H13).
- Barrier edge: **0** raised bridge/tunnel barrier edges required on flat at-grade carriageways (0 misses).
- Parking slots: **7** probed, **0** blocked (max ground gap **0.00 m**, station range **1879–2071**).
- Terminal gates: **0** in sector.
- Landmarks: **Shinjuku Backstreets** (district, road 1 @ 1800, `(-593.22, 31.09)`).
- Content & tiles: **3,284 instances**, **221 solids** (17 crossing), **83 glows**, **7 city tiles** (5 shared → **110** instanced meshes / **78,046** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **207** owned/probed in B12 (**197** self, **10** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3): x@-320 B12/C12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@0 B11/B12 (155/155 covered, 0 voids, 0 sinks, y -0.38..45.42); x@-640 A12/B12 (155/155 covered, 0 voids, 0 sinks, y -0.35..87.41).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 71.21 m**.
- Materials: `MeshStandardMaterial`: 285, `MeshBasicMaterial`: 4.
- Surfaces hit: Mesh (MeshStandardMaterial): 164; RoadAsphalt sector (MeshStandardMaterial): 8; Tokyo city floor (MeshStandardMaterial): 112; Mesh (MeshBasicMaterial): 4; RoadShouldersAndVerges sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `road-6-5971.jpg`, `landmark-1-1800.jpg`, `stop-lantern-alley.jpg`, `views/sight-1.jpg`, `views/edge-w.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-1-1927.jpg`, `road-6-5971.jpg`, `landmark-1-1800.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `stop-lantern-alley.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Shinjuku Backstreets Y-junction core where surface `road 1` (`s=1766..2088.9, y=0 m`) meets surface `road 6` (`s=5863.6..6077.7, y=-0.09..0 m`) at `(-594.08, 29.29)` (`sA=1798 / sB=6050.2`, `7` parking slots, `3,284` instances, `83` glows), with the `Shinjuku Backstreets` district marker at `1800` and `Lantern Alley` drift zone. `street-forward.jpg`, `street-left/right.jpg`, `road-6-5971.jpg`, `landmark-1-1800.jpg`, `stop-lantern-alley.jpg`, and `views/edge-w.jpg` confirm unbroken Y-junction tarmac, `Chuo Dori` overhead signal gantries, `Aozora Market` / `Hoshino` / `Torihachi` courtyards, parked cars, and corner drainage grates (`0.00 m` height mismatch, `0.00 m` max sink).
- In-sector / nearest stations: 270 in-sector road stations; nearest edge-probe origins span `edge-n` road 7 s=1528, `edge-s` road 1 s=2236, `edge-w` road 6 s=5908, `edge-e` road 1 s=2396.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **563** road stations sampled (range 0–299.9 m) across 36 grid targets → **25 visible / 14 clear** (blocker hits: `instanced`: 9146, `RoadAsphalt sector`: 183, `RoadShouldersAndVerges sector`: 23, `Guardrails sector`: 22, `RoadMarkings sector`: 1). 563 stations yield `25 visible / 14 clear` (`11` `solidBlocked`) along `road 1` (`s=336..1792`), looking across the covered `-0.35/-0.38 m` interior wedge inside the `Road 1 / Road 6` Y-fork onto continuous coarse ground and the western skyline (`views/sight-1.jpg`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 420 | 491,302 | 900 / 750,000 |
| survey | clay | 418 | 490,550 | 900 / 750,000 |
| survey | plan | 420 | 491,302 | 900 / 750,000 |
| survey | overview | 395 | 438,862 | 900 / 750,000 |
| survey | road-1-1927 | 358 | 372,864 | 900 / 750,000 |
| survey | road-6-5971 | 616 | 546,384 | 900 / 750,000 |
| survey | landmark-1-1800 | 428 | 450,480 | 900 / 750,000 |
| survey | street-forward | 342 | 370,050 | 900 / 750,000 |
| survey | street-back | 602 | 540,532 | 900 / 750,000 |
| survey | street-left | 521 | 553,620 | 900 / 750,000 |
| survey | street-right | 108 | 273,014 | 900 / 750,000 |
| survey | stop-lantern-alley | 421 | 426,498 | 900 / 750,000 |
| batch | plan-clay | 375 | 465,232 | 900 / 750,000 |
| batch | overview | 395 | 438,862 | 900 / 750,000 |
| batch | street | 341 | 370,026 | 900 / 750,000 |
| sightline | sight-1 | 387 | 439,588 | 900 / 750,000 |
| sightline | sight-2 | 385 | 444,234 | 900 / 750,000 |
| sightline | sight-3 | 628 | 586,164 | 900 / 750,000 |
| sightline | sight-4 | 355 | 383,658 | 900 / 750,000 |
| sightline | edge-n | 413 | 428,566 | 900 / 750,000 |
| sightline | edge-s | 423 | 457,698 | 900 / 750,000 |
| sightline | edge-w | 582 | 622,616 | 900 / 750,000 |
| sightline | edge-e | 371 | 428,788 | 900 / 750,000 |

- Survey maxima: max calls **616** (`road-6-5971`), max triangles **553,620** (`street-left`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| B12 | 420 → 420 | +0.0% | 491,302 → 491,302 | +0.0% | 395 → 395 | +0.0% | 438,862 → 438,862 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B12` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-B12.txt`, `artifacts/tokyo/sectors/B12/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B12` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-B12.txt`, `artifacts/tokyo/void/B12.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B12` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-B12.txt`, `artifacts/tokyo/sectors/B12/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
