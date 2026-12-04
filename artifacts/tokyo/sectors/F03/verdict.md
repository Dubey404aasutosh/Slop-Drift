# F03 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses F03: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **3 instances, 0 solids (0 crossing), 0 glows** (survey audit); 1 city tile (1 shared, 1 mesh, 274 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** F03-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 278 on the -0.38 m **Tokyo city floor**, 11 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in F03; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `top`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-n.jpg`.
- `top` and `views/zone/plan-clay|overview` show a continuous, solid `-0.38 m` `Tokyo city floor` plate with `-0.35 m` coarse-ground fringe in the northwest corner (above the neighbouring F02/E03 bore) and zero missing plate, seam, or floating geometry. The batch `street` pose is shot from `road 2 s 5968` (`y -1.7`, `586.2 m` away at the G02 portal mouth) looking southwest across the dark apron toward the skyline; `views/edge-n.jpg` confirms the neighbouring F02 bore wall and guardrail are sealed.
- Nearest carriageway: any road 2 (Metropolitan Expressway) station 6680 (y -9 m, 317.3 m from centre / 93.3 m from edge); surface road (`y >= -2`) is road 2 station 5976 (y -1.93 m, 580.3 m from centre / 355.7 m from edge); batch street still is `nearest-road` at road 2 station 5968 (y -1.7 m, 586.2 m from centre).
- Sightline audit from **119 road stations** within 300 m (range 93.3-298.2 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | F03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 47 / 194,250 | 900 / 750,000 |
| overview (batch) | 61 / 199,740 | 900 / 750,000 |
| street (batch) | 302 / 418,858 | 900 / 750,000 |
| heaviest survey still (top) | 88 / 214,184 | 900 / 750,000 |

- All survey stills: top 88/214,184, clay 86/213,432, plan 88/214,184, overview 61/199,740.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. F03 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs F03` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs F03` (289/289), `node artifacts/tokyo/sector-sightline.cjs F03` (119 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
