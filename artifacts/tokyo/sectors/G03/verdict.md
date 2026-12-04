# G03 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses G03: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **0 instances, 0 solids (0 crossing), 0 glows** (survey audit); 0 city tiles (0 shared, 0 meshes, 0 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** G03-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Surface breakdown: 289 on the -0.38 m **Tokyo city floor**; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in G03; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `top`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-n.jpg`.
- `top` and `views/zone/plan-clay|overview` show a uniform, unbroken `-0.38 m` `Tokyo city floor` backdrop plate with zero missing tiles, seams, or floating geometry. The batch `street` pose is shot from `road 2 s 5968` (`y -1.7`, `451.9 m` away at the G02 portal mouth) looking south across the solid dark apron toward the skyline; `views/edge-n.jpg` shows the neighbouring G02 bore wall and blue wall band.
- Nearest carriageway: any road 2 (Metropolitan Expressway) station 6080 (y -4.47 m, 437.5 m from centre / 257.1 m from edge); surface road (`y >= -2`) is road 2 station 5976 (y -1.93 m, 449.9 m from centre / 287.2 m from edge); batch street still is `nearest-road` at road 2 station 5968 (y -1.7 m, 451.9 m from centre).
- Sightline audit from **68 road stations** within 300 m (range 257.1-299.1 m) to the 36-point, 24 m-inset floor grid finds **36 visible / 35 clear** (e.g., (984, -2856) from road 2 station 5952 (y -1.35 m, d 290.2 m) and (984, -2801.6) from road 2 station 5952 (y -1.35 m, d 290.2 m)). Clear rays land from the `G02` tunnel portal mouth (`s 5952..5960`) looking south across the solid `-0.38 m` `Tokyo city floor` backdrop toward the skyline (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | G03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 29 / 183,584 | 900 / 750,000 |
| overview (batch) | 58 / 197,954 | 900 / 750,000 |
| street (batch) | 451 / 583,118 | 900 / 750,000 |
| heaviest survey still (top) | 72 / 207,686 | 900 / 750,000 |

- All survey stills: top 72/207,686, clay 70/206,934, plan 72/207,686, overview 58/197,954.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. G03 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs G03` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs G03` (289/289), `node artifacts/tokyo/sector-sightline.cjs G03` (68 stations / 36 targets / 36 visible / 35 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
