# I01 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 2 roads / **179 stations in-sector**: Metropolitan Expressway (road 2, 160 stations, y 8.68 to 16.47 m, span 5220.4-5540) and District link (road 8, 19 stations, y 11.94 to 12.09 m, span 2939.1-2976.5): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 2, 80 raised stations, asphalt edge 8.5 m, shoulder rail 9.55-10.80 m, 3 entrance openings, 0 gaps; road 8, 10 raised stations, asphalt edge 6 m, shoulder rail 7.05-9.30 m, 4 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **747 instances, 57 solids (9 crossing), 8 glows** (survey audit); 6 city tiles (5 shared, 129 meshes, 19,020 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **52/52** I01-owned solids answer at their own footprint (52 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 88.53 m**.
- Surface breakdown: 126 on the -0.38 m **Tokyo city floor**, 122 on the -0.35 m coarse ground plane, 41 on elevated decks/roofs; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in I01; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-5380`, `road-8-2958`, `street-forward|back|left`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-n|s|w|e.jpg`.
- `top`/`plan` show the elevated T-junction where District link (`road 8`, `y 11.94..12.09 m`) meets the climbing Metropolitan Expressway (`road 2`, `y 8.68..16.47 m`). `road-2-5380`, `road-8-2958`, and `street-forward|back` show continuous concrete parapets opening cleanly at the T-junction mouth, illuminated bollards/signage, lit tower frontage along both corridors, and sloped 9 m deck step joints matching accepted `K07`. `overview` shows the continuous `-0.38 m` north apron out to `z -3520` and the skyline panorama.
- Batch street pose: `in-sector` at road 2 station 5380 (118.9 m from sector centre).
- Sightline audit from **159 road stations** within 300 m (range 0-298.9 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | I01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 204 / 220,214 | 900 / 750,000 |
| overview (batch) | 202 / 229,216 | 900 / 750,000 |
| street (batch) | 247 / 270,070 | 900 / 750,000 |
| heaviest survey still (street-left) | 531 / 558,056 | 900 / 750,000 |

- All survey stills: top 246/243,172, clay 244/242,420, plan 246/243,172, overview 202/229,216, road-2-5380 261/279,084, road-8-2958 82/194,768, street-forward 247/270,070, street-back 181/225,608, street-left 531/558,056, street-right 52/188,850.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. I01 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs I01` (`survey.json`/`survey.md` + 10 stills), `node artifacts/tokyo/void-probe.cjs I01` (289/289), `node artifacts/tokyo/sector-sightline.cjs I01` (159 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
