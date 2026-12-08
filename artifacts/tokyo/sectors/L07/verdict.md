# L07 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **172 stations in-sector**: Metropolitan Expressway (y 19.00, span
  2096.0-2439.4): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line
  ground gaps - 0 terminal gates in the sweep - 0 centreline height
  mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road
  samples**.
- Barrier edge: road 2, 86 raised stations, asphalt edge 8.5 m, shoulder rail
  9.55 m, 0 entrance openings, 0 gaps. No parking slots in-sector and no
  terminal road ends.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **56/56** L07-owned solids answer at their own footprint,
  0 missed, 0 not indexed; map-wide **9,036/9,036** indexed, 8,754 self,
  282 masked by a neighbour at the same depth, **0 no answer**; **214/214**
  declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to 87.62 m**.
- 54 cells answer on the -0.38 m **Tokyo city floor**, 187 on the -0.35 m
  ground plane, 46 on elevated decks/roofs and 2 on road markings. No missing
  ground tile, no z-fighting and no visible hole in the survey stills.
- The 54 base-floor cells are the outer apron east of the frontage, the same
  designed `Tokyo city floor` (#232830) backdrop accepted for J07/I07/H08/C09.
  It is solid at -0.38 m, not a driveable or visible void.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`,
  `road-2-2268`, and the four street poses) reviewed with the Z01 batch
  stills (`views/zone/plan-clay|overview|street|sheet.jpg`).
- `top`/`plan` show the expressway deck running east through the lit block,
  with the Grand Tokyo Tour hairpin immediately west. `road-2-2268` shows a
  continuous parapet on both edges, clean matte asphalt, lane markings and
  gantries, with the city wall and the outer apron beyond.
- No clipping, floating prop, prop in a carriageway, or building intersecting
  the deck. The 9 glows are deck/street lights; no missing or floating
  fixture.
- Sightline audit from **217 road stations** (range 0-299.9 m) to the 36-point,
  24 m-inset floor grid finds **6 visible / 5 clear**. The 5 clear rays land on
  the covered apron: one on the -0.35 m ground plane at (2747.2, -1358.4), and
  four on the -0.38 m city floor at (2801.6, -1358.4), (2801.6, -1304.0),
  (2856.0, -1358.4) and (2856.0, -1304.0). The sixth ray at (2747.2, -1412.8)
  is stopped by a solid. **No L07-owned interior target is seen**; the frontage
  and parapet close the sector.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | L07 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 202 / 245,270 | 900 / 750,000 |
| overview | 298 / 328,688 | 900 / 750,000 |
| street-forward | 183 / 222,220 | 900 / 750,000 |
| heaviest survey still (street-back) | 559 / 549,748 | 900 / 750,000 |

- All survey stills: top 243/263,132, clay 241/262,380, plan 243/263,132,
  overview 298/328,688, road-2 185/224,192, street 129-559/222,220-549,748.
- The counts sit inside the accepted tour/highway band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. L07 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (217 stations / 36 targets / 6 visible /
  5 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- The Z01 batch harness now shoots road-less backdrops from the nearest real
  carriageway; L07 is road-bearing, so its street still is unchanged.
