# A11 — shibuya / core — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 3 roads: road 1 Shibuya Neon Circuit (s 1364.9–1721.8; y 0–0 m, 360.39 m); road 6 Grand Tokyo Tour (s 6193.2–6434.5; y -8.93–-1.28 m, 244.95 m); road 7 District link (s 1668.6–1689.1; y 0–0 m, 23.81 m).
- Road probes: **311 stations in-sector** (Shibuya Neon Circuit (179 st), Grand Tokyo Tour (121 st), District link (11 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **3** benign at-grade merge samples (road 7 (3 overlap samples at s=1685, 1687, 1689 owned by road 1); 0.00 m height mismatch, 0.00 m sink, matching the accepted merge pattern in C11/C12/D09/D11/F10/F13/G10/G13/H12/H13).
- Barrier edge (road 6 Grand Tokyo Tour): **56** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **11** probed, **0** blocked (max ground gap **0.00 m**, station range **1367–1719**).
- Terminal gates: **0** in sector.
- Landmarks: **Shinjuku Yokocho gateway** (gateway, road 1 @ 1390, `(-789.17, -295.97)`).
- Content & tiles: **3,737 instances**, **230 solids** (9 crossing), **88 glows**, **7 city tiles** (4 shared → **138** instanced meshes / **72,942** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **225** owned/probed in A11 (**211** self, **14** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3): z@-320 A10/A11 (155/155 covered, 0 voids, 0 sinks, y -0.38..57.03); x@-640 A11/B11 (155/155 covered, 0 voids, 0 sinks, y -0.38..67.11); z@0 A11/A12 (155/155 covered, 0 voids, 0 sinks, y -0.38..34.99).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 45.42 m**.
- Materials: `MeshStandardMaterial`: 284, `MeshBasicMaterial`: 5.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 50; Mesh (MeshStandardMaterial): 223; RoadAsphalt sector (MeshStandardMaterial): 11; Mesh (MeshBasicMaterial): 5.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-left.jpg`, `landmark-1-1390.jpg`, `road-6-6314.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-1-1543.jpg`, `road-6-6314.jpg`, `landmark-1-1390.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Shibuya West multi-level gateway (`road 1 s=1364.9..1721.8, y=0 m`; ascending `road 6` tunnel `s=6193.2..6434.5, y=-8.93..-1.28 m`; `road 7` spur `s=1668.6..1689.1, y=0 m`; `11` parking slots, `3,737` instances, `88` glows) housing the `Shinjuku Yokocho gateway` at `(-789.17, -295.97)`. `street-left.jpg`, `landmark-1-1390.jpg`, and `views/sight-1.jpg` confirm crisp Yokocho arch signage (`新宿横丁`), `Bayshore Route 7 B` gantry at the lit `road 6` bore mouth, and post-cull `street-left` down to `633 calls / 584,964 tris`. Note: high-mount `road-6-6314.jpg` (`up: 4.0 m`) sits above the `-0.38 m` floor cover sheet over the bore (`Z03` `G02` pattern); driver-height tunnel capture (`up=1.6 m`) verified clean carriageways and ceiling luminaires.
- In-sector / nearest stations: 311 in-sector road stations; nearest edge-probe origins span `edge-n` road 1 s=1372, `edge-s` road 1 s=1632, `edge-w` road 1 s=1484, `edge-e` road 6 s=6240.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **313** road stations sampled (range 0–299.4 m) across 36 grid targets → **9 visible / 7 clear** (blocker hits: `instanced`: 9821, `Guardrails sector`: 9, `RoadAsphalt sector`: 10, `RoadShouldersAndVerges sector`: 3). 313 stations yield `9 visible / 7 clear` (`2` `solidBlocked`) from `road 1`, `road 7`, and rising `road 6` portal throat (`s=6080..6192`), looking across the covered `-0.35/-0.38 m` plaza floor around the gateway intersection.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 293 | 359,048 | 900 / 750,000 |
| survey | clay | 291 | 358,296 | 900 / 750,000 |
| survey | plan | 293 | 359,048 | 900 / 750,000 |
| survey | overview | 260 | 318,710 | 900 / 750,000 |
| survey | road-1-1543 | 479 | 462,726 | 900 / 750,000 |
| survey | road-6-6314 | 232 | 314,938 | 900 / 750,000 |
| survey | landmark-1-1390 | 286 | 361,636 | 900 / 750,000 |
| survey | street-forward | 469 | 452,464 | 900 / 750,000 |
| survey | street-back | 136 | 264,198 | 900 / 750,000 |
| survey | street-left | 633 | 584,964 | 900 / 750,000 |
| survey | street-right | 76 | 223,634 | 900 / 750,000 |
| batch | plan-clay | 249 | 334,490 | 900 / 750,000 |
| batch | overview | 260 | 318,710 | 900 / 750,000 |
| batch | street | 469 | 452,464 | 900 / 750,000 |
| sightline | sight-1 | 284 | 329,878 | 900 / 750,000 |
| sightline | sight-2 | 335 | 355,328 | 900 / 750,000 |
| sightline | sight-3 | 379 | 389,646 | 900 / 750,000 |
| sightline | sight-4 | 436 | 418,710 | 900 / 750,000 |
| sightline | edge-n | 307 | 362,216 | 900 / 750,000 |
| sightline | edge-s | 183 | 287,810 | 900 / 750,000 |
| sightline | edge-w | 289 | 353,704 | 900 / 750,000 |
| sightline | edge-e | 143 | 258,434 | 900 / 750,000 |

- Survey maxima: max calls **633** (`street-left`), max triangles **584,964** (`street-left`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| A11 | 293 → 293 | +0.0% | 359,048 → 359,048 | +0.0% | 260 → 260 | +0.0% | 318,710 → 318,710 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A11` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-A11.txt`, `artifacts/tokyo/sectors/A11/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A11` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-A11.txt`, `artifacts/tokyo/void/A11.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A11` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-A11.txt`, `artifacts/tokyo/sectors/A11/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
