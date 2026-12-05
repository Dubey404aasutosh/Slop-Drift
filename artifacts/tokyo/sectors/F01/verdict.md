# F01 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses F01: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **40 instances, 0 solids (0 crossing), 0 glows** (survey audit); 2 city tiles (2 shared, 10 meshes, 4,978 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** F01-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 259 on the -0.38 m **Tokyo city floor**, 30 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in F01; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-s.jpg`.
- `plan` and `views/zone/plan-clay` show a clean, continuous outer-edge apron along the northern map boundary (`z -3520..-3200`) with the `-0.35 m` coarse-ground fringe at the south-east corner and no missing plate, seam, or floating geometry. `overview` shows the solid `-0.38 m` floor meeting the north boundary and the skyline panorama cylinder beyond. The batch `street` pose is shot from the nearest surface (`y >= -2`) station (`road 2 s 5968`, `y -1.7`, `423.7 m` away at the G02 tunnel portal approach) and looks past the tunnel mouth across the solid dark apron toward the skyline; `views/edge-s.jpg` confirms the neighbouring F02 bore wall and guardrail are sealed.
- Nearest carriageway: any road 2 (Metropolitan Expressway) station 6292 (y -8.99 m, 246.3 m from centre / 58.9 m from edge); surface road (`y >= -2`) is road 2 station 5976 (y -1.93 m, 417.1 m from centre / 212.4 m from edge); batch street still is `nearest-road` at road 2 station 5968 (y -1.7 m, 423.7 m from centre).
- Sightline audit from **99 road stations** within 300 m (range 59-298.8 m) to the 36-point, 24 m-inset floor grid finds **36 visible / 33 clear** (e.g., (664, -3496) from road 2 station 5944 (y -1.15 m, d 243.3 m) and (664, -3387.2) from road 2 station 5936 (y -0.96 m, d 251.1 m)). Clear rays land across the solid `-0.38 m` `Tokyo city floor` / `-0.35 m` outer apron past the `G02` tunnel portal edge (verified in `views/sight-1.jpg` showing the lit dark apron and skyline, not a void or missing plate); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | F01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 75 / 210,956 | 900 / 750,000 |
| overview (batch) | 32 / 184,416 | 900 / 750,000 |
| street (batch) | 59 / 197,962 | 900 / 750,000 |
| heaviest survey still (top) | 77 / 211,708 | 900 / 750,000 |

- All survey stills: top 77/211,708, clay 75/210,956, plan 77/211,708, overview 32/184,416.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. F01 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs F01` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs F01` (289/289), `node artifacts/tokyo/sector-sightline.cjs F01` (99 stations / 36 targets / 36 visible / 33 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
