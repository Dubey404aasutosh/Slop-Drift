# J08 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **135 stations in-sector**: Metropolitan Expressway (y 19.00, span
  1399.0-1667.6): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line
  ground gaps - 0 terminal gates in the sweep - 0 centreline height
  mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road
  samples**.
- Barrier edge: road 2, 68 raised stations, asphalt edge 8.5 m, shoulder rail
  9.55 m, 0 entrance openings, 0 gaps. No parking slots in-sector and no
  terminal road ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **41/41** J08-owned solids answer at their own footprint,
  0 missed, 0 not indexed; map-wide **9,036/9,036** indexed, 8,754 self,
  282 masked by a neighbour at the same depth, **0 no answer**; **214/214**
  declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 91.13 m**.
- 69 cells answer on the -0.38 m **Tokyo city floor**, 191 on the -0.35 m
  ground plane, 28 on elevated decks/roofs and 1 on road markings. No missing
  ground tile, no z-fighting and no visible hole in the survey stills.
- The 69 base-floor cells are the outer apron north of the frontage, the same
  designed `Tokyo city floor` (#232830) backdrop accepted for J07/I07/H08/C09.
  It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-2-1533`, `landmark-2-1520`, and the four street poses) reviewed with
  the Z01 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`).
- `top`/`plan` show the expressway running east-west with the J07 hairpin
  terminating to the west and the K08 tour deck starting to the east.
  `road-2-1533` shows the deck, continuous parapet, lane markings and gantry
  lighting with the lit frontage beyond. `landmark-2-1520` shows the
  expressway speed camera on its gantry, clear of the carriageway.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The 8 glows are deck/street lights; no missing or floating
  fixture.
- Sightline audit from **421 road stations** (range 0-299.7 m) to the 36-point,
  24 m-inset floor grid finds **0 visible / 0 clear**. Every target is closed
  by the frontage, parapet or deck structure; the sector has no open sightline
  to the outer apron.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | J08 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 325 / 302,818 | 900 / 750,000 |
| overview | 417 / 384,526 | 900 / 750,000 |
| street-forward | 310 / 285,300 | 900 / 750,000 |
| heaviest survey still (street-back) | 533 / 496,676 | 900 / 750,000 |

- All survey stills: top 366/319,912, clay 364/319,160, plan 366/319,912,
  overview 417/384,526, road-2 282/287,892, landmark 294/285,604, street
  239-533/285,300-496,676.
- The counts sit inside the accepted tour/highway band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. J08 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (421 stations / 36 targets / 0 visible /
  0 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- The Z01 batch harness now shoots road-less backdrops from the nearest real
  carriageway; J08 is road-bearing, so its street still is unchanged.
