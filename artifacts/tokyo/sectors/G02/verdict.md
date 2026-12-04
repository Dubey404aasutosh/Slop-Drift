# G02 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **160 stations in-sector**: Metropolitan Expressway (road 2, 160 stations, y -7.26 to 0.74 m, span 5866.4-6186): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 2, 57 raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **1,307 instances, 37 solids (11 crossing), 23 glows** (survey audit); 6 city tiles (4 shared, 77 meshes, 22,550 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **31/31** G02-owned solids answer at their own footprint (31 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 66.71 m**.
- Surface breakdown: 148 on the -0.38 m **Tokyo city floor**, 122 on the -0.35 m coarse ground plane, 19 on elevated decks/roofs; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in G02; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `road-2-6026`, `street-forward|back|left`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-e|w.jpg`.
- `plan` and `views/zone/plan-clay` show the Metropolitan Expressway descending westward from the lit east frontage (`y +0.74 m`) into the cut-and-cover tunnel portal (`s 5970`, `y -1.8 m`) and continuing underground (`y -7.26 m`). `street-forward` (`up: 2.1 m`), `street-back`, and `street-left` inside the bore show clean concrete walls, blue wall stripes, guardrails, ceiling light panels, emergency door, and wall standpipe; `views/edge-e.jpg` shows the lit eastern frontage and the Bayshore Route gantry ahead of the portal. Note: in `road-2-6026` (`up: 4.0 m`, camera `y +0.85 m` above `-0.38 m`), the continuous `-0.38 m` `Tokyo city floor` plate cuts visually across the open descending portal ramp (`s 5904..5970`)—the exact same map-wide `buildGround()` vs `SINK_Y` design shared with accepted `C09/road-6-7909`, `E09/road-2-8892`, and `F09/road-2-8962`.
- Batch street pose: `in-sector` at road 2 station 6026 (120.9 m from sector centre).
- Sightline audit from **118 road stations** within 300 m (range 0-296.1 m) to the 36-point, 24 m-inset floor grid finds **35 visible / 28 clear** (e.g., (984, -3176) from road 2 station 5832 (y 1.57 m, d 32.8 m) and (984, -3121.6) from road 2 station 5736 (y 3.91 m, d 128 m)). Clear rays land from the `G02` portal approach and east elevated shoulder across the covered `-0.35 m` / `-0.38 m` outer apron (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | G02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 132 / 215,248 | 900 / 750,000 |
| overview (batch) | 115 / 213,452 | 900 / 750,000 |
| street (batch) | 72 / 209,392 | 900 / 750,000 |
| heaviest survey still (street-left) | 441 / 568,882 | 900 / 750,000 |

- All survey stills: top 174/237,238, clay 172/236,486, plan 174/237,238, overview 115/213,452, road-2-6026 75/212,344, street-forward 72/209,392, street-back 274/266,256, street-left 441/568,882, street-right 30/184,802.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. G02 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs G02` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs G02` (289/289), `node artifacts/tokyo/sector-sightline.cjs G02` (118 stations / 36 targets / 35 visible / 28 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
