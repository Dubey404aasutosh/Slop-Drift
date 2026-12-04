# A12 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 5741.3–5860.2; y 0–0 m, 122.39 m).
- Road probes: **60 stations in-sector** (Grand Tokyo Tour (60 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge: **0** raised bridge/tunnel barrier edges required on flat at-grade carriageways (0 misses).
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **960 instances**, **53 solids** (13 crossing), **23 glows**, **4 city tiles** (3 shared → **97** instanced meshes / **76,164** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **46** owned/probed in A12 (**45** self, **1** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (2): z@0 A11/A12 (155/155 covered, 0 voids, 0 sinks, y -0.38..34.99); x@-640 A12/B12 (155/155 covered, 0 voids, 0 sinks, y -0.35..87.41).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 71.64 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 145; Mesh (MeshStandardMaterial): 140; RoadAsphalt sector (MeshStandardMaterial): 3; Mesh (MeshBasicMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `road-6-5801.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-6-5801.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: South-west `road 6` surface transition corridor (`s=5741.3..5860.2, y=0 m`, `960` instances, `23` glows) feeding northward into `B12`. `road-6-5801.jpg` and `views/zone/sheet.jpg` show double-sided Shibuya storefronts, continuous kerbs, clean lane markings, and smooth skyline fog blend; no floating props or missing tiles.
- In-sector / nearest stations: 60 in-sector road stations; nearest edge-probe origins span `edge-n` road 1 s=1632, `edge-s` road 6 s=5696, `edge-w` road 6 s=5776, `edge-e` road 6 s=5908.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **284** road stations sampled (range 0–298.1 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 10173, `Guardrails sector`: 45, `RoadShouldersAndVerges sector`: 4). All 284 road stations sampled within 300 m are completely enclosed by flanking surface buildings and roadside walls (`0 visible / 0 clear`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 306 | 377,264 | 900 / 750,000 |
| survey | clay | 304 | 376,512 | 900 / 750,000 |
| survey | plan | 306 | 377,264 | 900 / 750,000 |
| survey | overview | 248 | 343,056 | 900 / 750,000 |
| survey | road-6-5801 | 407 | 454,048 | 900 / 750,000 |
| survey | street-forward | 403 | 453,982 | 900 / 750,000 |
| survey | street-back | 253 | 293,310 | 900 / 750,000 |
| survey | street-left | 66 | 153,622 | 900 / 750,000 |
| survey | street-right | 419 | 429,454 | 900 / 750,000 |
| batch | plan-clay | 261 | 351,194 | 900 / 750,000 |
| batch | overview | 248 | 343,056 | 900 / 750,000 |
| batch | street | 403 | 453,982 | 900 / 750,000 |
| sightline | edge-n | 274 | 355,702 | 900 / 750,000 |
| sightline | edge-s | 298 | 375,196 | 900 / 750,000 |
| sightline | edge-w | 219 | 330,156 | 900 / 750,000 |
| sightline | edge-e | 79 | 244,366 | 900 / 750,000 |

- Survey maxima: max calls **419** (`street-right`), max triangles **454,048** (`road-6-5801`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| A12 | 306 → 306 | +0.0% | 377,264 → 377,264 | +0.0% | 248 → 248 | +0.0% | 343,056 → 343,056 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A12` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-A12.txt`, `artifacts/tokyo/sectors/A12/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A12` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-A12.txt`, `artifacts/tokyo/void/A12.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A12` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-A12.txt`, `artifacts/tokyo/sectors/A12/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
