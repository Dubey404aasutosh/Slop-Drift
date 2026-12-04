# H03 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses H03: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **57 instances, 6 solids (4 crossing), 0 glows** (survey audit); 2 city tiles (2 shared, 34 meshes, 3,522 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **5/5** H03-owned solids answer at their own footprint (5 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 75.97 m**.
- Surface breakdown: 190 on the -0.38 m **Tokyo city floor**, 98 on the -0.35 m coarse ground plane, 1 on elevated decks/roofs; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in H03; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `overview`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-n|e.jpg`.
- `views/zone/plan-clay` and `overview` show the continuous `-0.38 m` `Tokyo city floor` backdrop west of the `road 8` corridor (`I03`), with `-0.35 m` coarse-ground apron and the western `I03` frontage/towers along the east margin. The batch `street` pose (`road 8 s 2416`, `y 9.8`, `192.6 m` east) and `views/edge-e.jpg` (`road 8 s 2284`) look straight into the continuous District link parapet and lit building facade blocking any view of the backdrop interior.
- Nearest carriageway: any road 8 (District link) station 2412 (y 9.79 m, 192.5 m from centre / 4 m from edge); surface road (`y >= -2`) is road 8 station 2412 (y 9.79 m, 192.5 m from centre / 4 m from edge); batch street still is `nearest-road` at road 8 station 2416 (y 9.8 m, 192.6 m from centre).
- Sightline audit from **121 road stations** within 300 m (range 4.4-299.7 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | H03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 138 / 202,708 | 900 / 750,000 |
| overview (batch) | 166 / 231,772 | 900 / 750,000 |
| street (batch) | 98 / 218,492 | 900 / 750,000 |
| heaviest survey still (top) | 181 / 226,810 | 900 / 750,000 |

- All survey stills: top 181/226,810, clay 179/226,058, plan 181/226,810, overview 166/231,772.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. H03 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs H03` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs H03` (289/289), `node artifacts/tokyo/sector-sightline.cjs H03` (121 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
