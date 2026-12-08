# G01 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses G01: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **279 instances, 7 solids (6 crossing), 0 glows** (survey audit); 5 city tiles (4 shared, 76 meshes, 22,672 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **3/3** G01-owned solids answer at their own footprint (3 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 76.71 m**.
- Surface breakdown: 202 on the -0.38 m **Tokyo city floor**, 85 on the -0.35 m coarse ground plane, 2 on elevated decks/roofs; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in G01; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `overview`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-s.jpg`.
- `plan` and `views/zone/plan-clay` show the solid `-0.38 m` north-belt apron (`z -3520..-3200`) transitioning cleanly into the `-0.35 m` coarse-ground fringe and the outer row of G02 expressway frontage blocks clipped cleanly inside the southern edge. `overview` shows the lit G02 expressway frontage in the south foreground and the continuous dark apron out to the skyline beyond. The batch `street` pose is shot from `road 2 s 5968` (`y -1.7`, `200.3 m` away) looking past the G02 tunnel portal wall and lit shopfront across the solid apron toward the skyline; `views/edge-s.jpg` shows the neighbouring G02 bore wall and rail.
- Nearest carriageway: any road 2 (Metropolitan Expressway) station 6000 (y -2.52 m, 197.5 m from centre / 19 m from edge); surface road (`y >= -2`) is road 2 station 5976 (y -1.93 m, 199.2 m from centre / 19 m from edge); batch street still is `nearest-road` at road 2 station 5968 (y -1.7 m, 200.3 m from centre).
- Sightline audit from **113 road stations** within 300 m (range 19-298 m) to the 36-point, 24 m-inset floor grid finds **35 visible / 29 clear** (e.g., (984, -3496) from road 2 station 5680 (y 5.27 m, d 183.6 m) and (984, -3441.6) from road 2 station 5720 (y 4.3 m, d 143.9 m)). Clear rays land across the solid `-0.38 m` / `-0.35 m` outer apron past the `G02` portal approach and north frontage flank (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | G01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 119 / 212,062 | 900 / 750,000 |
| overview (batch) | 60 / 203,800 | 900 / 750,000 |
| street (batch) | 36 / 184,982 | 900 / 750,000 |
| heaviest survey still (top) | 162 / 236,164 | 900 / 750,000 |

- All survey stills: top 162/236,164, clay 160/235,412, plan 162/236,164, overview 60/203,800.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. G01 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs G01` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs G01` (289/289), `node artifacts/tokyo/sector-sightline.cjs G01` (113 stations / 36 targets / 35 visible / 29 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
