# L08 - tour / tour - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **40 stations in-sector**: Grand Tokyo Tour (y 18.03-18.67, span
  11440.0-11518.2): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line
  ground gaps - 0 terminal gates in the sweep - 0 centreline height
  mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road
  samples**.
- Barrier edge: road 6, 20 raised stations, asphalt edge 8 m, shoulder rail
  9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector and no
  terminal road ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **11/11** L08-owned solids answer at their own footprint,
  0 missed, 0 not indexed; map-wide **9,036/9,036** indexed, 8,754 self,
  282 masked by a neighbour at the same depth, **0 no answer**; **214/214**
  declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 90.34 m**.
- 185 cells answer on the -0.38 m **Tokyo city floor**, 99 on the -0.35 m
  ground plane and 5 on elevated decks/roofs. No missing ground tile, no
  z-fighting and no visible hole in the survey stills.
- The 185 base-floor cells are the broad outer apron east of the frontage,
  the same designed `Tokyo city floor` (#232830) backdrop accepted for
  J07/I07/H08/C09. It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-6-11479`, and the four street poses) reviewed with the Z01 batch
  stills (`views/zone/plan-clay|overview|street|sheet.jpg`) and the east edge
  still (`views/edge-e.jpg`).
- `top`/`plan` show the tour deck crossing the south edge of the block and
  running out over the broad apron toward the L07 expressway. `road-6-11479`
  shows a continuous parapet, clean asphalt and lane markings, with the lit
  frontage to the north and the apron/skyline to the south.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The single glow is a deck/street light; no missing or floating
  fixture.
- Sightline audit from **204 road stations** (range 0-298.8 m) to the 36-point,
  24 m-inset floor grid finds **4 visible / 3 clear**. The 3 clear rays land on
  the covered apron: (2638.4, -1256.0) and (2856.0, -1201.6) on the -0.38 m
  city floor, and (2692.8, -984.0) on the -0.35 m ground plane. The fourth ray
  at (2856.0, -1038.4) is stopped by a solid. **No L08-owned interior target
  is seen**; the frontage and parapet close the sector.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | L08 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 162 / 234,104 | 900 / 750,000 |
| overview | 320 / 348,982 | 900 / 750,000 |
| street-forward | 168 / 290,472 | 900 / 750,000 |
| heaviest survey still (street-right) | 564 / 524,784 | 900 / 750,000 |

- All survey stills: top 202/250,430, clay 200/249,678, plan 202/250,430,
  overview 320/348,982, road-6 246/333,080, street
  55-564/192,130-524,784.
- The counts sit inside the accepted tour/highway band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. L08 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (204 stations / 36 targets / 4 visible /
  3 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- The Z01 batch harness now shoots road-less backdrops from the nearest real
  carriageway; L08 is road-bearing, so its street still is unchanged.
