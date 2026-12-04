# E07 — expressway / highway — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 2 Metropolitan Expressway (s 8191.8–8525; y -9–-6.94 m, 336.62 m); road 6 Grand Tokyo Tour (s 8792.8–8891.4; y 8.46–8.99 m, 101.95 m).
- Road probes: **217 stations in-sector** (Metropolitan Expressway (167 st), Grand Tokyo Tour (50 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 2 Metropolitan Expressway): **84** samples, asphalt half-width **8.5 m**, barrier span **9.55–9.55 m**, **0** entrance openings, **0** misses.
- Barrier edge (road 6 Grand Tokyo Tour): **25** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **1,385 instances**, **19 solids** (8 crossing), **14 glows**, **5 city tiles** (5 shared → **48** instanced meshes / **10,666** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **14** owned/probed in E07 (**14** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-1600 E06/E07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@320 D07/E07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@640 E07/F07 (155/155 covered, 0 voids, 0 sinks, y -0.38..64.83); z@-1280 E07/E08 (155/155 covered, 0 voids, 0 sinks, y -0.38..45.25).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 71.13 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 262; Tokyo city floor (MeshStandardMaterial): 23; RoadAsphalt sector (MeshStandardMaterial): 4.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `road-2-8358.jpg`, `road-6-8842.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-2-8358.jpg`, `road-6-8842.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Carries two vertically separated expressway corridors: subsurface `road 2` Metropolitan Expressway (`s=8191.8..8525, y=-9..-6.94 m`) and elevated `road 6` Grand Tokyo Tour (`s=8792.8..8891.4, y=8.46..8.99 m`), with `1,385` instances and `14` glows. `street-forward.jpg` confirms `cc22e54` flush twin-tube tunnel luminaires, sealed 1.2 m overlapping wall plates, teal stripe steps, and continuous rails. `road-6-8842.jpg` confirms the elevated viaduct carriageway (`0` gaps, standard 9 m deck steps); a visual-only blue `夜光` blade sign (`TokyoCity.js:654`, `y=6.65..14.95`) grazes the outer concrete parapet shoulder (`0` collider / `0` barrier intrusion), matching the pre-existing elevated curve pattern accepted in `I01, I09, H04..H06`.
- In-sector / nearest stations: 217 in-sector road stations; nearest edge-probe origins span `edge-n` road 2 s=8208, `edge-s` road 6 s=8748, `edge-w` road 2 s=8300, `edge-e` road 6 s=8916.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **215** road stations sampled (range 0–296.6 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 7022, `RoadShouldersAndVerges sector`: 27, `RoadAsphalt sector`: 677, `RoadMarkings sector`: 9). 215 road stations sampled within 300 m are completely screened by tunnel linings, elevated road geometry, and flanking buildings (`0 visible / 0 clear`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 172 | 242,922 | 900 / 750,000 |
| survey | clay | 170 | 242,170 | 900 / 750,000 |
| survey | plan | 172 | 242,922 | 900 / 750,000 |
| survey | overview | 144 | 240,018 | 900 / 750,000 |
| survey | road-2-8358 | 332 | 358,280 | 900 / 750,000 |
| survey | road-6-8842 | 218 | 294,744 | 900 / 750,000 |
| survey | street-forward | 427 | 401,620 | 900 / 750,000 |
| survey | street-back | 87 | 220,160 | 900 / 750,000 |
| survey | street-left | 171 | 280,538 | 900 / 750,000 |
| survey | street-right | 95 | 263,812 | 900 / 750,000 |
| batch | plan-clay | 131 | 224,508 | 900 / 750,000 |
| batch | overview | 144 | 240,018 | 900 / 750,000 |
| batch | street | 427 | 401,620 | 900 / 750,000 |
| sightline | edge-n | 355 | 367,696 | 900 / 750,000 |
| sightline | edge-s | 125 | 236,554 | 900 / 750,000 |
| sightline | edge-w | 332 | 364,758 | 900 / 750,000 |
| sightline | edge-e | 108 | 235,386 | 900 / 750,000 |

- Survey maxima: max calls **427** (`street-forward`), max triangles **401,620** (`street-forward`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| E07 | 172 → 172 | +0.0% | 242,922 → 242,922 | +0.0% | 144 → 144 | +0.0% | 240,018 → 240,018 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E07` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-E07.txt`, `artifacts/tokyo/sectors/E07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs E07` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-E07.txt`, `artifacts/tokyo/void/E07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs E07` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-E07.txt`, `artifacts/tokyo/sectors/E07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
