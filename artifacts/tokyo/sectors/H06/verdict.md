# H06 - link / link - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **162 stations in-sector**: District link (road 8, 162 stations, y 5.31 to 6.62 m, span 1307.2-1630.2): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 8, 81 raised stations, asphalt edge 6 m, shoulder rail 7.05-7.05 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **792 instances, 55 solids (7 crossing), 10 glows** (survey audit); 6 city tiles (4 shared, 109 meshes, 16,648 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **52/52** H06-owned solids answer at their own footprint (52 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 80.20 m**.
- Surface breakdown: 9 on the -0.38 m **Tokyo city floor**, 243 on the -0.35 m coarse ground plane, 37 on elevated decks/roofs; materials: MeshStandardMaterial (287), MeshBasicMaterial (2).
- No missing ground tile, no water surface, and no ground-plane void in H06; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `road-8-1469`, `street-back`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-s.jpg`.
- `plan` and `views/zone/plan-clay` show the District link (`road 8`, `y 5.31..6.62 m`) crossing H06 cleanly with continuous two-sided building rows and `-0.35 m`/`-0.38 m` flanking aprons. `road-8-1469`, `views/zone/street.jpg`, and `street-back` show continuous concrete parapets, matte asphalt, crisp signage (`青空市場`, `夜光電機`), streetlamps, and zero clipping or carriageway obstructions.
- Batch street pose: `in-sector` at road 8 station 1469 (1.9 m from sector centre).
- Sightline audit from **200 road stations** within 300 m (range 0-299 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | H06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 136 / 215,806 | 900 / 750,000 |
| overview (batch) | 212 / 250,808 | 900 / 750,000 |
| street (batch) | 206 / 251,042 | 900 / 750,000 |
| heaviest survey still (street-back) | 593 / 546,496 | 900 / 750,000 |

- All survey stills: top 176/231,788, clay 174/231,036, plan 176/231,788, overview 212/250,808, road-8-1469 203/248,964, street-forward 206/251,042, street-back 593/546,496, street-left 118/252,324, street-right 173/272,118.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. H06 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs H06` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs H06` (289/289), `node artifacts/tokyo/sector-sightline.cjs H06` (200 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
