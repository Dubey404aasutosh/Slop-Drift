# K02 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **34 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 4557.4-4625.4, 71.4 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **17** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **191** instances, **17** solids (9 crossing), **2** glow sources (expressway/street lights).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **11/11** K02-owned solids answer at their own footprint (11 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 79.90 m**.
- Breakdown: 176 on the -0.38 m **Tokyo city floor**, 104 on the -0.35 m ground plane, 2 on the elevated expressway asphalt, 7 on roadside building roofs/decks. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-4591`, `street-left`, `views/zone/sheet.jpg`, and `views/sight-1.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the Metropolitan Expressway (road 2, station 4591 in-sector, 191.3 m from sector centre) with continuous deck, shoulder rails, and roadside building blocks over the solid ground/floor plates. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **124 road stations** within 300 m (range 0-299.2 m) to the 36-point, 24 m-inset floor grid finds **1 visible / 1 clear**: target (2372.8, -3121.6) from road 2 station 4752 (y 19). `views/sight-1.jpg` confirms this looks between two roadside buildings across the continuous parapet onto the solid -0.35 m ground plane and far skyline, with no hole or bare block exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 151 / 212,856 | 900 / 750,000 |
| overview | 165 / 222,278 | 900 / 750,000 |
| street (batch) | 197 / 230,528 | 900 / 750,000 |
| heaviest survey still (street-left) | 489 / 599,090 | 900 / 750,000 |

- Survey stills: top 194/235,878, clay 192/235,126, plan 194/235,878, overview 165/222,278, road-2-4591 188/230,084, street-forward 197/230,528, street-back 172/220,590, street-left 489/599,090, street-right 59/190,998.
- Sightline stills max: `sight-1` 450 / 570,428 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. K02 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs K02` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs K02` (289/289), `node artifacts/tokyo/sector-sightline.cjs K02` (124 stations / 36 targets / 1 visible / 1 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
