# L02 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **186 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 4183.5-4554, 374.01 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **93** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **860** instances, **58** solids (7 crossing), **9** glow sources (expressway/street lights).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **54/54** L02-owned solids answer at their own footprint (54 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 86.21 m**.
- Breakdown: 19 on the -0.38 m **Tokyo city floor**, 228 on the -0.35 m ground plane, 20 on the elevated expressway asphalt, 22 on roadside building roofs/decks. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-4369`, `street-left`, `views/zone/sheet.jpg`, `views/zone/street.jpg`, and `views/edge-n.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the Metropolitan Expressway (road 2, station 4369 in-sector, 27.5 m from sector centre) with continuous deck, shoulder rails, and roadside building blocks over the solid ground/floor plates. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **128 road stations** within 300 m (range 0-296.6 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every target is blocked by the deck, parapets, or roadside buildings; no interior gap is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | L02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 193 / 219,162 | 900 / 750,000 |
| overview | 168 / 227,200 | 900 / 750,000 |
| street (batch) | 184 / 233,300 | 900 / 750,000 |
| heaviest survey still (street-left) | 477 / 592,212 | 900 / 750,000 |

- Survey stills: top 235/241,856, clay 233/241,104, plan 235/241,856, overview 168/227,200, road-2-4369 197/238,460, street-forward 184/233,300, street-back 170/219,662, street-left 477/592,212, street-right 53/187,272.
- Sightline stills max: `edge-s` 232 / 252,560 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. L02 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs L02` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs L02` (289/289), `node artifacts/tokyo/sector-sightline.cjs L02` (128 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
