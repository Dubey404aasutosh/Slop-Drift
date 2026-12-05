# G07 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 9217.6–9533.6; y 10.44–12.49 m, 319.58 m).
- Road probes: **158 stations in-sector** (Grand Tokyo Tour (158 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 6 Grand Tokyo Tour): **79** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **752 instances**, **50 solids** (1 crossing), **8 glows**, **6 city tiles** (5 shared → **117** instanced meshes / **25,816** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **49** owned/probed in G07 (**49** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1280 G07/H07 (155/155 covered, 0 voids, 0 sinks, y -0.35..67.62); z@-1600 G06/G07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@960 F07/G07 (155/155 covered, 0 voids, 0 sinks, y -0.38..74.3); z@-1280 G07/G08 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 84.52 m**.
- Materials: `MeshStandardMaterial`: 286, `MeshBasicMaterial`: 3.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 96; Mesh (MeshStandardMaterial): 175; Mesh (MeshBasicMaterial): 3; RoadAsphalt sector (MeshStandardMaterial): 15.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `road-6-9376.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-6-9376.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Carries the ascending eastern leg of elevated `road 6` (`s=9217.6..9533.6, y=10.44..12.49 m`) entering from accepted `H07` (`752` instances, `8` glows). `road-6-9376.jpg` and `views/zone/sheet.jpg` confirm unbroken bridge parapets, glowing billboards, warm interior tower windows, and distant horizon with no seams or missing deck plates.
- In-sector / nearest stations: 158 in-sector road stations; nearest edge-probe origins span `edge-n` road 6 s=9376, `edge-s` road 6 s=9376, `edge-w` road 6 s=9216, `edge-e` road 6 s=9532.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **225** road stations sampled (range 0–299.6 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 6510, `RoadAsphalt sector`: 1489, `RoadMarkings sector`: 71, `RoadShouldersAndVerges sector`: 12). All 225 road stations within 300 m are screened by dense corridor towers and elevated viaduct slabs (`0 visible / 0 clear`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 254 | 265,352 | 900 / 750,000 |
| survey | clay | 252 | 264,600 | 900 / 750,000 |
| survey | plan | 254 | 265,352 | 900 / 750,000 |
| survey | overview | 211 | 280,328 | 900 / 750,000 |
| survey | road-6-9376 | 329 | 308,106 | 900 / 750,000 |
| survey | street-forward | 327 | 309,686 | 900 / 750,000 |
| survey | street-back | 217 | 297,766 | 900 / 750,000 |
| survey | street-left | 158 | 254,568 | 900 / 750,000 |
| survey | street-right | 390 | 379,512 | 900 / 750,000 |
| batch | plan-clay | 212 | 245,690 | 900 / 750,000 |
| batch | overview | 211 | 280,328 | 900 / 750,000 |
| batch | street | 327 | 309,686 | 900 / 750,000 |
| sightline | edge-n | 156 | 254,532 | 900 / 750,000 |
| sightline | edge-s | 156 | 254,532 | 900 / 750,000 |
| sightline | edge-w | 272 | 293,942 | 900 / 750,000 |
| sightline | edge-e | 205 | 271,496 | 900 / 750,000 |

- Survey maxima: max calls **390** (`street-right`), max triangles **379,512** (`street-right`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| G07 | 254 → 254 | +0.0% | 265,352 → 265,352 | +0.0% | 211 → 211 | +0.0% | 280,328 → 280,328 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs G07` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-G07.txt`, `artifacts/tokyo/sectors/G07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs G07` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-G07.txt`, `artifacts/tokyo/void/G07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs G07` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-G07.txt`, `artifacts/tokyo/sectors/G07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
