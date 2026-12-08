# I06 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses I06: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **1 instance, 0 solids (0 crossing), 0 glows** (survey audit); 1 city tile (1 shared, 29 meshes, 5,350 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** I06-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 287 on the -0.38 m **Tokyo city floor**, 2 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in I06; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-s.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show the continuous `-0.38 m` `Tokyo city floor` backdrop east of `H06` with `-0.35 m` coarse-ground fringe on the far west edge and zero seams or floating geometry. The batch `street` pose (`road 8 s 1536`, `y 6.2`, `311.8 m` west) faces a building wall (`2F` AC unit and yellow sign) across the road parapet. `views/edge-s.jpg` and `views/sight-1.jpg` (from distant elevated `road 6` in `J06`/`I07`) look over the parapet across the lit dark apron toward the skyline.
- Nearest carriageway: any road 8 (District link) station 1536 (y 6.24 m, 311.8 m from centre / 123.2 m from edge); surface road (`y >= -2`) is road 8 station 1536 (y 6.24 m, 311.8 m from centre / 123.2 m from edge); batch street still is `nearest-road` at road 8 station 1536 (y 6.2 m, 311.8 m from centre).
- Sightline audit from **193 road stations** within 300 m (range 123.2-298.5 m) to the 36-point, 24 m-inset floor grid finds **5 visible / 5 clear** (e.g., (1787.2, -1787.2) from road 6 station 10824 (y 23.24 m, d 298.5 m) and (1841.6, -1732.8) from road 6 station 10888 (y 23.92 m, d 286.2 m)). Clear rays land from distant elevated Grand Tokyo Tour (`road 6`, `y 23.24..23.92 m`, `282.7..298.5 m` southeast) over the parapet across the solid `-0.38 m` outer apron toward the skyline (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | I06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 126 / 215,682 | 900 / 750,000 |
| overview (batch) | 186 / 252,466 | 900 / 750,000 |
| street (batch) | 156 / 256,338 | 900 / 750,000 |
| heaviest survey still (overview) | 186 / 252,466 | 900 / 750,000 |

- All survey stills: top 166/231,664, clay 164/230,912, plan 166/231,664, overview 186/252,466.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. I06 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs I06` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs I06` (289/289), `node artifacts/tokyo/sector-sightline.cjs I06` (193 stations / 36 targets / 5 visible / 5 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
