# I04 - link / link - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **9 stations in-sector**: District link (road 8, 9 stations, y 9.20 to 9.27 m, span 2266-2283): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 8, 5 raised stations, asphalt edge 6 m, shoulder rail 7.05-7.05 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **68 instances, 10 solids (7 crossing), 0 glows** (survey audit); 5 city tiles (4 shared, 85 meshes, 13,772 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **4/4** I04-owned solids answer at their own footprint (4 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 188 on the -0.38 m **Tokyo city floor**, 101 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in I04; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `street-forward|back`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), and `views/edge-w.jpg`.
- `views/zone/plan-clay` and `views/zone/overview` show the District link (`road 8`, `y 9.20..9.27 m`) clipping the northwest corner of I04 with continuous flanking frontage and a clean `-0.35 m` / `-0.38 m` eastern apron. `street-forward|back` and `views/edge-w.jpg` show continuous deck parapets, asphalt markings, billboards, and lit buildings with zero clipping or carriageway obstructions.
- Batch street pose: `in-sector` at road 8 station 2275 (217.3 m from sector centre).
- Sightline audit from **114 road stations** within 300 m (range 0-297.4 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every ray is blocked by the road frontage, tunnel shell, parapet, or deck structure; no interior target can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | I04 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 123 / 201,488 | 900 / 750,000 |
| overview (batch) | 210 / 234,046 | 900 / 750,000 |
| street (batch) | 238 / 237,090 | 900 / 750,000 |
| heaviest survey still (street-back) | 523 / 580,366 | 900 / 750,000 |

- All survey stills: top 163/222,950, clay 161/222,198, plan 163/222,950, overview 210/234,046, street-forward 238/237,090, street-back 523/580,366, street-left 93/217,320, street-right 104/231,362.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. I04 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs I04` (`survey.json`/`survey.md` + 8 stills), `node artifacts/tokyo/void-probe.cjs I04` (289/289), `node artifacts/tokyo/sector-sightline.cjs I04` (114 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
