# H02 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **75 stations in-sector**: Metropolitan Expressway (road 2, 75 stations, y 0.82 to 4.46 m, span 5713.4-5863): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 2, 31 raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **575 instances, 41 solids (16 crossing), 11 glows** (survey audit); 3 city tiles (3 shared, 67 meshes, 16,522 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **35/35** H02-owned solids answer at their own footprint (35 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 83.70 m**.
- Surface breakdown: 140 on the -0.38 m **Tokyo city floor**, 133 on the -0.35 m coarse ground plane, 16 on elevated decks/roofs; materials: MeshStandardMaterial (288), MeshBasicMaterial (1).
- No missing ground tile, no water surface, and no ground-plane void in H02; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `overview`, `road-2-5788`, `street-forward|back`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-e.jpg`.
- `plan` and `views/zone/plan-clay` show the Metropolitan Expressway crossing the northern edge of H02 (`y 0.82..4.46 m`) with dense lit frontage along both shoulders and the District link brushing the southeast corner. `road-2-5788` and `street-forward|back` show continuous concrete parapets, lane markings, storefronts, signage, and the distant G02 tunnel portal to the west, with the 9 m sloped deck step joints matching accepted `K07`. `overview` shows the elevated corridor and dark south-central apron with zero holes or floating props.
- Batch street pose: `in-sector` at road 2 station 5788 (172.2 m from sector centre).
- Sightline audit from **199 road stations** within 300 m (range 0-297.9 m) to the 36-point, 24 m-inset floor grid finds **22 visible / 6 clear** (e.g., (1304, -2904) from road 2 station 5648 (y 6.05 m, d 7.9 m) and (1358.4, -2904) from road 2 station 5648 (y 6.05 m, d 7.9 m)). Clear rays land over the `I01` junction shoulder and the `H02` southwest frontage gap onto the covered `-0.38 m` / `-0.35 m` outer apron (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | H02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 240 / 238,788 | 900 / 750,000 |
| overview (batch) | 196 / 242,152 | 900 / 750,000 |
| street (batch) | 141 / 234,696 | 900 / 750,000 |
| heaviest survey still (street-left) | 535 / 588,172 | 900 / 750,000 |

- All survey stills: top 283/261,978, clay 281/261,226, plan 283/261,978, overview 196/242,152, road-2-5788 149/236,882, street-forward 141/234,696, street-back 245/248,508, street-left 535/588,172, street-right 54/188,802.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. H02 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs H02` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs H02` (289/289), `node artifacts/tokyo/sector-sightline.cjs H02` (199 stations / 36 targets / 22 visible / 6 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
