# G05 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses G05: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **0 instances, 0 solids (0 crossing), 0 glows** (survey audit); 0 city tiles (0 shared, 0 meshes, 0 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** G05-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Surface breakdown: 289 on the -0.38 m **Tokyo city floor**; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in G05; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-e.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show a continuous, solid `-0.38 m` `Tokyo city floor` backdrop plate with zero seams or floating geometry. The batch `street` pose (`road 8 s 1712`, `y 7.0`, `379.1 m` east) and `views/edge-e.jpg` look across the District link parapet and a building facade edge toward the skyline; no bare interior hole is visible.
- Nearest carriageway: any road 8 (District link) station 1720 (y 6.98 m, 379 m from centre / 190.5 m from edge); surface road (`y >= -2`) is road 8 station 1720 (y 6.98 m, 379 m from centre / 190.5 m from edge); batch street still is `nearest-road` at road 8 station 1712 (y 7 m, 379.1 m from centre).
- Sightline audit from **88 road stations** within 300 m (range 190.5-298.1 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | G05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 71 / 202,518 | 900 / 750,000 |
| overview (batch) | 51 / 200,894 | 900 / 750,000 |
| street (batch) | 96 / 232,956 | 900 / 750,000 |
| heaviest survey still (top) | 112 / 221,060 | 900 / 750,000 |

- All survey stills: top 112/221,060, clay 110/220,308, plan 112/221,060, overview 51/200,894.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. G05 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs G05` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs G05` (289/289), `node artifacts/tokyo/sector-sightline.cjs G05` (88 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
