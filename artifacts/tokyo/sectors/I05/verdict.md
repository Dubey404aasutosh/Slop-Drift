# I05 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses I05: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **10 instances, 0 solids (0 crossing), 0 glows** (survey audit); 5 city tiles (4 shared, 89 meshes, 15,836 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** I05-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 251 on the -0.38 m **Tokyo city floor**, 38 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in I05; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-w.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show the continuous `-0.38 m` `Tokyo city floor` backdrop east of the `road 8` corridor (`H05`), with `-0.35 m` coarse-ground fringe along the western border. The batch `street` pose (`road 8 s 1840`, `y 7.5`, `248.3 m` west) and `views/edge-w.jpg` (`road 8 s 1972`) show the District link concrete parapet and vertical building signage blocking sightlines into the backdrop.
- Nearest carriageway: any road 8 (District link) station 1844 (y 7.49 m, 248.2 m from centre / 59.6 m from edge); surface road (`y >= -2`) is road 8 station 1844 (y 7.49 m, 248.2 m from centre / 59.6 m from edge); batch street still is `nearest-road` at road 8 station 1840 (y 7.5 m, 248.3 m from centre).
- Sightline audit from **110 road stations** within 300 m (range 59.7-298.6 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | I05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 115 / 204,624 | 900 / 750,000 |
| overview (batch) | 168 / 237,182 | 900 / 750,000 |
| street (batch) | 103 / 238,236 | 900 / 750,000 |
| heaviest survey still (overview) | 168 / 237,182 | 900 / 750,000 |

- All survey stills: top 156/223,166, clay 154/222,414, plan 156/223,166, overview 168/237,182.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. I05 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs I05` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs I05` (289/289), `node artifacts/tokyo/sector-sightline.cjs I05` (110 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
