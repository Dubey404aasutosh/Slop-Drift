# K07 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 2 roads / **371 stations in-sector**: Grand Tokyo Tour (199 stations,
  y 23.31-28.13, spans 10495.3-10757 and 11001.7-11137.6) and Metropolitan
  Expressway (172 stations, y 19.00, span 1749.2-2092.6): **0 obstacle hits -
  0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the
  sweep - 0 centreline height mismatches - 0 same-height junction overlaps -
  0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 6, 100 raised stations, asphalt edge 8 m, shoulder rail
  9.05-9.30 m, 2 junction entrance openings, 0 gaps; road 2, 86 raised
  stations, asphalt edge 8.5 m, shoulder rail 9.55 m, 0 openings, 0 gaps.
  The 2 road-6 openings are the signed junction entrances, not edge gaps.
  No parking slots in-sector and no terminal road ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **73/73** K07-owned solids answer at their own footprint,
  0 missed, 0 not indexed; map-wide **9,036/9,036** indexed, 8,754 self,
  282 masked by a neighbour at the same depth, **0 no answer**; **214/214**
  declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 107.75 m**.
- 24 cells answer on the -0.38 m **Tokyo city floor**, 196 on the -0.35 m
  ground plane and 69 on elevated decks/roofs. No missing ground tile, no
  z-fighting and no visible hole in the survey stills.
- The 24 base-floor cells are the contiguous port apron behind the north
  frontage, the same designed `Tokyo city floor` (#232830) backdrop accepted
  for J07/I07/H08/C09. It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-6-10626`, `road-6-11070`, `road-2-1921`, `landmark-2-1820`, and the
  four street poses) reviewed with the Z01 batch stills
  (`views/zone/plan-clay|overview|street|sheet.jpg`).
- `top`/`plan` show the hairpin loop of the Grand Tokyo Tour crossing the
  diagonal expressway at grade, with the repaired J07 geometry continuous to
  the east. `road-6-10626` and `road-6-11070` show continuous parapets on both
  deck edges, matte asphalt, lane markings and expansion joints, dense lit
  frontage and signage. `road-2-1921` shows the expressway deck, gantries and
  the lit city wall beyond.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The 9 glows are deck/street lights; no missing or floating fixture.
- Sightline audit from **291 road stations** (range 0-299.5 m) to the 36-point,
  24 m-inset floor grid finds **2 visible / 2 clear**: the port apron at
  (2481.6, -1358.4) from road 6 station 11104, and (2536.0, -1576.0) from
  road 2 station 1680. Both land on the covered -0.35 m ground plane. **No
  K07-owned interior target is seen**; the frontage and parapet close the
  sector.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K07 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 293 / 277,500 | 900 / 750,000 |
| overview | 338 / 340,610 | 900 / 750,000 |
| street-forward | 182 / 236,062 | 900 / 750,000 |
| heaviest survey still (street-back) | 538 / 534,282 | 900 / 750,000 |

- All survey stills: top 295/278,252, clay 293/277,500, plan 295/278,252,
  overview 338/340,610, road-2 184/237,930, road-6 232/317,574 and
  208/257,486, landmark 210/257,740, street 151-538/236,062-534,282.
- The counts sit inside the accepted tour/highway band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. K07 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (291 stations / 36 targets / 2 visible /
  2 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- The Z01 batch harness now shoots road-less backdrops from the nearest real
  carriageway; K07 is road-bearing, so its street still is unchanged.
