# H04 - link / link - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **152 stations in-sector**: District link (road 8, 152 stations, y 7.96 to 9.19 m, span 1960-2262.6): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 8, 76 raised stations, asphalt edge 6 m, shoulder rail 7.05-7.05 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **678 instances, 45 solids (5 crossing), 8 glows** (survey audit); 4 city tiles (4 shared, 84 meshes, 13,756 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **44/44** H04-owned solids answer at their own footprint (44 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 103.92 m**.
- Surface breakdown: 124 on the -0.38 m **Tokyo city floor**, 135 on the -0.35 m coarse ground plane, 30 on elevated decks/roofs; materials: MeshStandardMaterial (286), MeshBasicMaterial (3).
- No missing ground tile, no water surface, and no ground-plane void in H04; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `road-8-2111`, `street-forward`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-n.jpg`.
- `plan` and `views/zone/plan-clay` show the District link (`road 8`, `y 7.96..9.19 m`) running NNE-SSW along the eastern third of H04 with unbroken two-sided building frontage and `-0.35 m`/`-0.38 m` ground aprons. `road-8-2111` and `street-forward` show continuous concrete deck parapets, clean lane markings, streetlamps, and dense lit office/shop facades on both sides with zero floating or intersecting props.
- Batch street pose: `in-sector` at road 8 station 2111 (129.8 m from sector centre).
- Sightline audit from **117 road stations** within 300 m (range 0-299 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | H04 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 121 / 201,320 | 900 / 750,000 |
| overview (batch) | 193 / 236,104 | 900 / 750,000 |
| street (batch) | 209 / 228,236 | 900 / 750,000 |
| heaviest survey still (street-back) | 511 / 558,804 | 900 / 750,000 |

- All survey stills: top 163/222,950, clay 161/222,198, plan 163/222,950, overview 193/236,104, road-8-2111 210/229,968, street-forward 209/228,236, street-back 511/558,804, street-left 92/215,384, street-right 103/230,780.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. H04 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs H04` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs H04` (289/289), `node artifacts/tokyo/sector-sightline.cjs H04` (117 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
