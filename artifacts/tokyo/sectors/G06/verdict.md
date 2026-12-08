# G06 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses G06: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **1 instance, 0 solids (0 crossing), 0 glows** (survey audit); 1 city tile (1 shared, 29 meshes, 5,758 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** G06-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 288 on the -0.38 m **Tokyo city floor**, 1 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in G06; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-s.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show a solid `-0.38 m` `Tokyo city floor` plate with a single `-0.35 m` coarse-ground fringe cell on the east border (`H06`) and zero seams or floating geometry. The batch `street` pose (`road 8 s 1408`, `y 5.7`, `315.5 m` east) and `views/edge-s.jpg` look past the District link parapet into the illuminated 1F shopfront and signage.
- Nearest carriageway: any road 8 (District link) station 1404 (y 5.7 m, 315.5 m from centre / 126.9 m from edge); surface road (`y >= -2`) is road 8 station 1404 (y 5.7 m, 315.5 m from centre / 126.9 m from edge); batch street still is `nearest-road` at road 8 station 1408 (y 5.7 m, 315.5 m from centre).
- Sightline audit from **184 road stations** within 300 m (range 126.9-298.4 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | G06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 131 / 212,066 | 900 / 750,000 |
| overview (batch) | 81 / 225,350 | 900 / 750,000 |
| street (batch) | 136 / 266,044 | 900 / 750,000 |
| heaviest survey still (top) | 173 / 231,728 | 900 / 750,000 |

- All survey stills: top 173/231,728, clay 171/230,976, plan 173/231,728, overview 81/225,350.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. G06 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs G06` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs G06` (289/289), `node artifacts/tokyo/sector-sightline.cjs G06` (184 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
