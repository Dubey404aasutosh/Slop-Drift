# K10 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses K10: **0 road stations in-sector**, 0 parking slots,
  0 terminal road ends. The sector is the designed outer-edge backdrop south
  of the K09 tour corridor, not a driveable block.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no
  geometry to collide with and no prop to index.
- Placement audit: **1,164/1,164** registered footprints physically present,
  **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19**
  corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** K10-owned solids (nothing to index); map-wide
  **9,036/9,036** indexed, 8,754 self, 282 masked by a neighbour at the same
  depth, **0 no answer**; **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300):
  **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range
  **-0.38 to -0.38 m**.
- All 289 cells answer on the -0.38 m **Tokyo city floor**. The plate is
  continuous and solid; there is no elevated deck, no ground-plane hole and no
  water surface in the sector.
- The plate is the same designed `Tokyo city floor` (#232830) backdrop
  accepted for J07/I07/H08/C09, not a driveable or visible void. It reads as a
  lit dark plane in front of the far-shore skyline from the nearest road.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`) reviewed with
  the Z01 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`) and
  the north edge still (`views/edge-n.jpg`).
- `top`/`plan` show a clean, continuous apron with no missing plate, seam or
  floating geometry. The batch street pose is shot from the nearest real
  carriageway (road 6 station 11792, 438 m away) and reads as a lit road edge
  over a covered apron with the skyline beyond, not an interior hole.
- The 0 glows are correct for an empty backdrop; the visible lighting comes
  from the adjacent road corridor and the skyline, with no unlit black patch
  in the reviewed views.
- Sightline audit from **52 road stations within 300 m** (range 249.0-298.6 m)
  to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The
  tour frontage and parapet close every target; no K10-owned interior point is
  seen.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K10 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 21 / 179,630 | 900 / 750,000 |
| overview | 256 / 383,316 | 900 / 750,000 |
| street (nearest road) | 142 / 282,484 | 900 / 750,000 |

- Survey stills: top 61/196,612, clay 59/195,860, plan 61/196,612,
  overview 256/383,316.
- The counts sit inside the accepted backdrop band (accepted maxima top
  660/557,266 C11, street 800/684,194 C12); the sector adds no new draw
  bucket.
- Regression: the **45-sector** `REGRESSION_MODE=compare` run is **overall
  PASS**. The 45-sector stitch probe measures **71 seams x 11,005/11,005 rays
  covered x 0 voids x 0 sinks** (y -1.37 to 111.63); the Z01 block adds 24
  seams. Stitched plates are **2,403 / 1,296,128** (top) and
  **3,744 / 1,806,600** (overview).

## Changes in this pass

- No `src/` change. K10 is accepted on the build at HEAD `0688652`.
- Evidence: `sector-survey.cjs` (survey.json/md + stills), `void-probe.cjs`
  (289/289), `sector-sightline.cjs` (52 stations / 36 targets / 0 visible /
  0 clear), `solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z01
  batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
- Harness: the Z01 batch now shoots road-less backdrops from the nearest real
  carriageway instead of an unreachable camera inside the empty plate. K10's
  street still is road 6 station 11792, 438 m from the sector centre.
