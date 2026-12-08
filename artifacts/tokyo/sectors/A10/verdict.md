# A10 — shibuya / core — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 6 Grand Tokyo Tour (s 6437.9–6777.7; y -10.21–-7.69 m, 343.36 m); road 1 Shibuya Neon Circuit (s 1062.3–1361.5; y 0–0 m, 302.53 m).
- Road probes: **320 stations in-sector** (Grand Tokyo Tour (170 st), Shibuya Neon Circuit (150 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 6 Grand Tokyo Tour): **85** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **9** probed, **0** blocked (max ground gap **0.00 m**, station range **1079–1335**).
- Terminal gates: **0** in sector.
- Content & tiles: **3,795 instances**, **192 solids** (9 crossing), **80 glows**, **11 city tiles** (6 shared → **170** instanced meshes / **90,788** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **188** owned/probed in A10 (**177** self, **11** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3): z@-640 A09/A10 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35); x@-640 A10/B10 (155/155 covered, 0 voids, 0 sinks, y -0.35..29.52); z@-320 A10/A11 (155/155 covered, 0 voids, 0 sinks, y -0.38..57.03).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 57.03 m**.
- Materials: `MeshStandardMaterial`: 285, `MeshBasicMaterial`: 4.
- Surfaces hit: Mesh (MeshStandardMaterial): 274; Mesh (MeshBasicMaterial): 4; RoadAsphalt sector (MeshStandardMaterial): 7; Tokyo city floor (MeshStandardMaterial): 4.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `road-6-6608.jpg`, `views/sight-1.jpg`, `views/edge-w.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-6-6608.jpg`, `road-1-1212.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: High-density Shibuya north-west core carrying surface `road 1` Shibuya Neon Circuit (`s=1062.3..1361.5, y=0 m`, `9` parking slots) over underground `road 6` (`s=6437.9..6777.7, y=-10.21..-7.69 m`) with `3,795` instances and `80` glows. `street-forward.jpg`, `road-6-6608.jpg`, and `views/edge-w.jpg` confirm `cc22e54` curved tunnel integrity (flush luminaires, sealed joints, unbroken guardrails); `views/sight-1.jpg` confirms continuous Shibuya storefronts (`Yako Denki`, `Tsubaki Coffee`, `Koyama Mart`), street lamps, and skyline.
- In-sector / nearest stations: 320 in-sector road stations; nearest edge-probe origins span `edge-n` road 6 s=6800, `edge-s` road 1 s=1372, `edge-w` road 6 s=6656, `edge-e` road 1 s=1160.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **287** road stations sampled (range 0–299.9 m) across 36 grid targets → **9 visible / 8 clear** (blocker hits: `instanced`: 8582, `RoadShouldersAndVerges sector`: 5). 287 stations yield `9 visible / 8 clear` (`1` `solidBlocked`) along surface `road 1` (`s=1088..1120, d=0 m`) and the emerging `road 6` portal approach (`s=6104..6160, d=245..299 m`), all terminating on covered `-0.35/-0.38 m` ground.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 300 | 345,600 | 900 / 750,000 |
| survey | clay | 298 | 344,848 | 900 / 750,000 |
| survey | plan | 300 | 345,600 | 900 / 750,000 |
| survey | overview | 212 | 296,052 | 900 / 750,000 |
| survey | road-6-6608 | 66 | 216,376 | 900 / 750,000 |
| survey | road-1-1212 | 307 | 349,824 | 900 / 750,000 |
| survey | street-forward | 59 | 211,744 | 900 / 750,000 |
| survey | street-back | 451 | 446,066 | 900 / 750,000 |
| survey | street-left | 39 | 199,548 | 900 / 750,000 |
| survey | street-right | 561 | 510,198 | 900 / 750,000 |
| batch | plan-clay | 257 | 322,468 | 900 / 750,000 |
| batch | overview | 212 | 296,052 | 900 / 750,000 |
| batch | street | 59 | 211,744 | 900 / 750,000 |
| sightline | sight-1 | 444 | 427,032 | 900 / 750,000 |
| sightline | sight-2 | 362 | 388,300 | 900 / 750,000 |
| sightline | sight-3 | 289 | 336,968 | 900 / 750,000 |
| sightline | sight-4 | 360 | 369,140 | 900 / 750,000 |
| sightline | edge-n | 423 | 427,030 | 900 / 750,000 |
| sightline | edge-s | 213 | 297,850 | 900 / 750,000 |
| sightline | edge-w | 776 | 614,140 | 900 / 750,000 |
| sightline | edge-e | 124 | 252,294 | 900 / 750,000 |

- Survey maxima: max calls **561** (`street-right`), max triangles **510,198** (`street-right`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| A10 | 300 → 300 | +0.0% | 345,600 → 345,600 | +0.0% | 212 → 212 | +0.0% | 296,052 → 296,052 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A10` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-A10.txt`, `artifacts/tokyo/sectors/A10/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A10` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-A10.txt`, `artifacts/tokyo/void/A10.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A10` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-A10.txt`, `artifacts/tokyo/sectors/A10/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
