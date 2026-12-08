# K09 - tour / tour - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **135 stations in-sector**: Grand Tokyo Tour (y 14.91-17.75, span
  11586.2-11854.6): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line
  ground gaps - 0 terminal gates in the sweep - 0 centreline height
  mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road
  samples**.
- Barrier edge: road 6, 68 raised stations, asphalt edge 8 m, shoulder rail
  9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector and no
  terminal road ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **44/44** K09-owned solids answer at their own footprint,
  0 missed, 0 not indexed; map-wide **9,036/9,036** indexed, 8,754 self,
  282 masked by a neighbour at the same depth, **0 no answer**; **214/214**
  declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 102.18 m**.
- 131 cells answer on the -0.38 m **Tokyo city floor**, 126 on the -0.35 m
  ground plane, 31 on elevated decks/roofs and 1 on road markings. No missing
  ground tile, no z-fighting and no visible hole in the survey stills.
- The 131 base-floor cells are the outer apron north of the tour deck, the
  same designed `Tokyo city floor` (#232830) backdrop accepted for
  J07/I07/H08/C09. It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-6-11720`, and the four street poses) reviewed with the Z01 batch
  stills (`views/zone/plan-clay|overview|street|sheet.jpg`).
- `top`/`plan` show the tour deck stepping down through the block, with the
  roofscape and the outer apron on the north side. `road-6-11720` shows
  continuous parapets, clean matte asphalt, lane markings and expansion
  joints, with dense lit frontage and signage on both sides.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The 6 glows are deck/street lights; no missing or floating
  fixture.
- Sightline audit from **124 road stations** (range 0-297.6 m) to the 36-point,
  24 m-inset floor grid finds **1 visible / 1 clear**: the outer apron at
  (2427.2, -827.2) from road 6 station 11632, landing on the covered -0.35 m
  ground plane. **No K09-owned interior target is seen**; the frontage and
  parapet close the sector.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K09 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 156 / 210,322 | 900 / 750,000 |
| overview | 378 / 384,700 | 900 / 750,000 |
| street-forward | 465 / 480,670 | 900 / 750,000 |
| heaviest survey still (road-6) | 469 / 484,262 | 900 / 750,000 |

- All survey stills: top 197/228,840, clay 195/228,088, plan 197/228,840,
  overview 378/384,700, road-6 469/484,262, street
  139-465/220,236-480,670.
- The counts sit inside the accepted tour/highway band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. K09 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (124 stations / 36 targets / 1 visible /
  1 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- The Z01 batch harness now shoots road-less backdrops from the nearest real
  carriageway; K09 is road-bearing, so its street still is unchanged.
