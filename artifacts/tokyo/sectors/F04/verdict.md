# F04 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses F04: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is a Z03 outer/interior backdrop, not a driveable block.
- Content: **0 instances, 0 solids (0 crossing), 0 glows** (survey audit); 0 city tiles (0 shared, 0 meshes, 0 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** F04-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Surface breakdown: 289 on the -0.38 m **Tokyo city floor**; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in F04; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-e.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show a completely continuous, solid `-0.38 m` `Tokyo city floor` backdrop plate with zero missing tiles, seams, or floating geometry. Because Road 2 passes underground at `y -9 m` (`285.3 m` from the F04 edge) and the nearest surface carriageway (`y >= -2 m`) is District link (`road 8 s 1964`, `756.2 m` from centre / `567.6 m` from edge, outside the `700 m` batch search radius), `zone-survey.cjs` uses the expected `sector-interior` fallback (`(800, 9, -2250)` looking north to `(800, 2, -2400)`). That fallback still is not a player view; `views/edge-e.jpg` from `road 8` shows the elevated parapet and building wall fully blocking sightlines toward F04.
- Nearest carriageway: any road 2 (Metropolitan Expressway) station 6940 (y -9 m, 509.3 m from centre / 285.3 m from edge); surface road (`y >= -2`) is road 8 station 1964 (y 7.98 m, 756.2 m from centre / 567.6 m from edge); batch street still uses `sector-interior` fallback (not a player view; nearest surface road is road 8 station 1964, y 7.98 m, 756.2 m from centre).
- Sightline audit from **23 road stations** within 300 m (range 285.3-299.1 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | F04 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 25 / 180,682 | 900 / 750,000 |
| overview (batch) | 38 / 187,364 | 900 / 750,000 |
| street (batch) | 51 / 196,490 | 900 / 750,000 |
| heaviest survey still (top) | 64 / 200,552 | 900 / 750,000 |

- All survey stills: top 64/200,552, clay 62/199,800, plan 64/200,552, overview 38/187,364.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. F04 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs F04` (`survey.json`/`survey.md` + 4 stills), `node artifacts/tokyo/void-probe.cjs F04` (289/289), `node artifacts/tokyo/sector-sightline.cjs F04` (23 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
