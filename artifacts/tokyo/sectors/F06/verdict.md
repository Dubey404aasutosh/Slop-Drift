# F06 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses F06: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **0 instances, 0 solids (0 crossing), 0 glows** (survey audit); 0 city tiles (0 shared, 0 meshes, 0 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** F06-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Surface breakdown: 289 on the -0.38 m **Tokyo city floor**; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in F06; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-s.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show a continuous, solid `-0.38 m` `Tokyo city floor` backdrop plate with zero seams, holes, or floating geometry. The batch `street` pose (`road 6 s 9072`, `y 9.6`, `408.8 m` south) and `views/edge-s.jpg` look straight across the Grand Tokyo Tour parapet into the illuminated 2F/1F restaurant facade (`焼肉`), completely sealing the road view.
- Nearest carriageway: any road 2 (Metropolitan Expressway) station 8196 (y -9 m, 398.5 m from centre / 187.7 m from edge); surface road (`y >= -2`) is road 6 station 9076 (y 9.64 m, 408.7 m from centre / 243.2 m from edge); batch street still is `nearest-road` at road 6 station 9072 (y 9.6 m, 408.8 m from centre).
- Sightline audit from **133 road stations** within 300 m (range 187.8-299.3 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | F06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 35 / 188,008 | 900 / 750,000 |
| overview (batch) | 66 / 206,824 | 900 / 750,000 |
| street (batch) | 139 / 257,914 | 900 / 750,000 |
| heaviest survey still (top) | 77 / 209,598 | 900 / 750,000 |

- All survey stills: top 77/209,598, clay 75/208,846, plan 77/209,598, overview 66/206,824.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. F06 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs F06` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs F06` (289/289), `node artifacts/tokyo/sector-sightline.cjs F06` (133 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
