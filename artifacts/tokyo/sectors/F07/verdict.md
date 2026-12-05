# F07 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 8894.8–9214.2; y 9–10.42 m, 322.96 m).
- Road probes: **160 stations in-sector** (Grand Tokyo Tour (160 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 6 Grand Tokyo Tour): **80** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **797 instances**, **54 solids** (6 crossing), **9 glows**, **6 city tiles** (5 shared → **87** instanced meshes / **17,612** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **52** owned/probed in F07 (**52** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-1600 F06/F07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@640 E07/F07 (155/155 covered, 0 voids, 0 sinks, y -0.38..64.83); x@960 F07/G07 (155/155 covered, 0 voids, 0 sinks, y -0.38..74.3); z@-1280 F07/F08 (155/155 covered, 0 voids, 0 sinks, y -0.35..57.04).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 91.16 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 102; Mesh (MeshStandardMaterial): 173; RoadAsphalt sector (MeshStandardMaterial): 14.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `road-6-9055.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-6-9055.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Carries the elevated `road 6` Grand Tokyo Tour viaduct (`s=8894.8..9214.2, y=9..10.42 m`) through dense high-rise blocks (`797` instances, `9` glows). `road-6-9055.jpg` and `views/zone/sheet.jpg` show continuous concrete parapets at `9.05 m`, crisp asphalt markings, illuminated tower facades, and distant skyline with zero gaps or unlit voids.
- In-sector / nearest stations: 160 in-sector road stations; nearest edge-probe origins span `edge-n` road 6 s=9072, `edge-s` road 6 s=9052, `edge-w` road 6 s=8916, `edge-e` road 6 s=9216.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **221** road stations sampled (range 0–299.7 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 6561, `RoadAsphalt sector`: 1252, `RoadShouldersAndVerges sector`: 89, `RoadMarkings sector`: 44). All 221 road stations in 300 m range are screened by flanking buildings and road deck geometry (`0 visible / 0 clear`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 226 | 257,456 | 900 / 750,000 |
| survey | clay | 224 | 256,704 | 900 / 750,000 |
| survey | plan | 226 | 257,456 | 900 / 750,000 |
| survey | overview | 185 | 256,466 | 900 / 750,000 |
| survey | road-6-9055 | 268 | 301,118 | 900 / 750,000 |
| survey | street-forward | 266 | 299,018 | 900 / 750,000 |
| survey | street-back | 229 | 292,430 | 900 / 750,000 |
| survey | street-left | 120 | 240,110 | 900 / 750,000 |
| survey | street-right | 428 | 426,566 | 900 / 750,000 |
| batch | plan-clay | 183 | 236,714 | 900 / 750,000 |
| batch | overview | 185 | 256,466 | 900 / 750,000 |
| batch | street | 266 | 299,018 | 900 / 750,000 |
| sightline | edge-n | 108 | 236,474 | 900 / 750,000 |
| sightline | edge-s | 114 | 238,872 | 900 / 750,000 |
| sightline | edge-w | 192 | 276,172 | 900 / 750,000 |
| sightline | edge-e | 193 | 258,692 | 900 / 750,000 |

- Survey maxima: max calls **428** (`street-right`), max triangles **426,566** (`street-right`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| F07 | 226 → 226 | +0.0% | 257,456 → 257,456 | +0.0% | 185 → 185 | +0.0% | 256,466 → 256,466 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs F07` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-F07.txt`, `artifacts/tokyo/sectors/F07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs F07` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-F07.txt`, `artifacts/tokyo/void/F07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs F07` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-F07.txt`, `artifacts/tokyo/sectors/F07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
