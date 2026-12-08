# J09 - tour / tour - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **162 stations in-sector**: Grand Tokyo Tour (y 10.92-14.87, span
  11858.0-12180.8): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line
  ground gaps - 0 terminal gates in the sweep - 0 centreline height
  mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road
  samples**.
- Barrier edge: road 6, 81 raised stations, asphalt edge 8 m, shoulder rail
  9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector and no
  terminal road ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **46/46** J09-owned solids answer at their own footprint,
  0 missed, 0 not indexed; map-wide **9,036/9,036** indexed, 8,754 self,
  282 masked by a neighbour at the same depth, **0 no answer**; **214/214**
  declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 82.74 m**.
- 71 cells answer on the -0.38 m **Tokyo city floor**, 178 on the -0.35 m
  ground plane, 39 on elevated decks/roofs and 1 on road markings. No missing
  ground tile, no z-fighting and no visible hole in the survey stills.
- The 71 base-floor cells are the outer apron north of the tour deck, the same
  designed `Tokyo city floor` (#232830) backdrop accepted for J07/I07/H08/C09.
  It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-6-12019`, and the four street poses) reviewed with the Z01 batch
  stills (`views/zone/plan-clay|overview|street|sheet.jpg`).
- `top`/`plan` show the tour deck running east through the lower block, with
  the city wall and roofscape on both sides. `road-6-12019` shows continuous
  parapets, clean matte asphalt, lane markings and expansion joints, with
  dense lit frontage and signage on both sides of the corridor.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The 9 glows are deck/street lights; no missing or floating
  fixture.
- Sightline audit from **183 road stations** (range 0-299.6 m) to the 36-point,
  24 m-inset floor grid finds **0 visible / 0 clear**. Every target is closed
  by the frontage, parapet or deck structure; the sector has no open sightline
  to the outer apron.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | J09 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 201 / 225,842 | 900 / 750,000 |
| overview | 357 / 380,622 | 900 / 750,000 |
| street-forward | 471 / 458,218 | 900 / 750,000 |
| heaviest survey still (street-forward) | 471 / 458,218 | 900 / 750,000 |

- All survey stills: top 242/246,896, clay 240/246,144, plan 242/246,896,
  overview 357/380,622, road-6 468/456,844, street
  150-471/253,478-458,218.
- The counts sit inside the accepted tour/highway band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. J09 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (183 stations / 36 targets / 0 visible /
  0 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- The Z01 batch harness now shoots road-less backdrops from the nearest real
  carriageway; J09 is road-bearing, so its street still is unchanged.
