# H05 - link / link - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **162 stations in-sector**: District link (road 8, 162 stations, y 6.63 to 7.95 m, span 1633.6-1956.6): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 8, 81 raised stations, asphalt edge 6 m, shoulder rail 7.05-7.05 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **750 instances, 52 solids (6 crossing), 7 glows** (survey audit); 6 city tiles (5 shared, 95 meshes, 16,014 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **49/49** H05-owned solids answer at their own footprint (49 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 111.97 m**.
- Surface breakdown: 72 on the -0.38 m **Tokyo city floor**, 182 on the -0.35 m coarse ground plane, 35 on elevated decks/roofs; materials: MeshStandardMaterial (287), MeshBasicMaterial (2).
- No missing ground tile, no water surface, and no ground-plane void in H05; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `road-8-1795`, `street-back`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-s.jpg`.
- `plan` and `views/zone/plan-clay` show the District link (`road 8`, `y 6.63..7.95 m`) spanning H05 cleanly north-south with continuous two-sided frontage and `-0.35 m`/`-0.38 m` aprons. `road-8-1795`, `views/zone/street.jpg`, and `street-back` show crisp concrete parapets, clean asphalt and yellow markings, streetlamps, and dense illuminated storefronts/vertical signs with no defects.
- Batch street pose: `in-sector` at road 8 station 1795 (66.6 m from sector centre).
- Sightline audit from **118 road stations** within 300 m (range 0-298.8 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | H05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 115 / 204,624 | 900 / 750,000 |
| overview (batch) | 191 / 237,170 | 900 / 750,000 |
| street (batch) | 206 / 242,228 | 900 / 750,000 |
| heaviest survey still (street-back) | 510 / 545,142 | 900 / 750,000 |

- All survey stills: top 156/223,166, clay 154/222,414, plan 156/223,166, overview 191/237,170, road-8-1795 207/242,264, street-forward 206/242,228, street-back 510/545,142, street-left 97/230,964, street-right 109/242,200.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. H05 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs H05` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs H05` (289/289), `node artifacts/tokyo/sector-sightline.cjs H05` (118 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
