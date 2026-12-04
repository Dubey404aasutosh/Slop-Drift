# K01 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **135 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 4628.8-4897.4, 271.98 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **68** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **645** instances, **43** solids (9 crossing), **7** glow sources (expressway/street lights).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **41/41** K01-owned solids answer at their own footprint (41 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 79.56 m**.
- Breakdown: 114 on the -0.38 m **Tokyo city floor**, 145 on the -0.35 m ground plane, 12 on the elevated expressway asphalt, 1 on road shoulders/verges, 1 on road markings, 16 on roadside building roofs/decks. Materials: `MeshStandardMaterial` x288, `MeshBasicMaterial` x1.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-4763`, `street-left`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, and `views/edge-n.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the Metropolitan Expressway (road 2, station 4763 in-sector, 108.8 m from sector centre) with continuous deck, shoulder rails, and roadside building blocks over the solid ground/floor plates. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **115 road stations** within 300 m (range 0-295.1 m) to the 36-point, 24 m-inset floor grid finds **1 visible / 1 clear**: target (2372.8, -3387.2) from road 2 station 4824 (y 19). `views/sight-1.jpg` confirms this looks between two roadside buildings across the continuous parapet onto the solid -0.35 m ground plane and far skyline, with no hole or bare block exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 160 / 207,894 | 900 / 750,000 |
| overview | 157 / 210,186 | 900 / 750,000 |
| street (batch) | 187 / 231,720 | 900 / 750,000 |
| heaviest survey still (street-left) | 480 / 586,708 | 900 / 750,000 |

- Survey stills: top 203/230,916, clay 201/230,164, plan 203/230,916, overview 157/210,186, road-2-4763 199/240,270, street-forward 187/231,720, street-back 166/217,932, street-left 480/586,708, street-right 48/185,154.
- Sightline stills max: `edge-w` 121 / 206,554 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. K01 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs K01` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs K01` (289/289), `node artifacts/tokyo/sector-sightline.cjs K01` (115 stations / 36 targets / 1 visible / 1 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
