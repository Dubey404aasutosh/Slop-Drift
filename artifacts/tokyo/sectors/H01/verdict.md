# H01 - expressway / highway - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **84 stations in-sector**: Metropolitan Expressway (road 2, 84 stations, y 4.54 to 8.60 m, span 5543.4-5710): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 2, 42 raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **468 instances, 34 solids (14 crossing), 3 glows** (survey audit); 4 city tiles (4 shared, 73 meshes, 16,680 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **28/28** H01-owned solids answer at their own footprint (28 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 85.30 m**.
- Surface breakdown: 160 on the -0.38 m **Tokyo city floor**, 116 on the -0.35 m coarse ground plane, 13 on elevated decks/roofs; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in H01; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `overview`, `road-2-5627`, `street-forward|back`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-w.jpg`.
- `plan` and `views/zone/plan-clay` show the Metropolitan Expressway climbing east across the southern third of H01 (`y 4.54..8.60 m`) with continuous `-0.35 m` apron ground and `-0.38 m` city floor to the north (`z -3520`). `road-2-5627` and `street-forward|back` show continuous concrete parapets along both deck edges, asphalt markings, streetlamps, lit storefronts/billboards, and the 9 m deck slab step joints typical of sloped Phase 0 decks (matching accepted `K07`). `views/edge-w.jpg` shows the clean transition from ground shoulder guardrails to the elevated concrete parapet.
- Batch street pose: `in-sector` at road 2 station 5627 (167.9 m from sector centre).
- Sightline audit from **157 road stations** within 300 m (range 0-298 m) to the 36-point, 24 m-inset floor grid finds **16 visible / 1 clear** (e.g., (1304, -3496) from road 2 station 5648 (y 6.05 m, d 0 m)). Clear rays land through a frontage gap on the north flank of the elevated expressway across the solid `-0.38 m` `Tokyo city floor` outer apron (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | H01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 194 / 223,484 | 900 / 750,000 |
| overview (batch) | 151 / 222,174 | 900 / 750,000 |
| street (batch) | 177 / 239,148 | 900 / 750,000 |
| heaviest survey still (street-left) | 560 / 581,628 | 900 / 750,000 |

- All survey stills: top 237/247,586, clay 235/246,834, plan 237/247,586, overview 151/222,174, road-2-5627 191/254,068, street-forward 177/239,148, street-back 224/235,624, street-left 560/581,628, street-right 53/186,518.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- No `src/` change. H01 is accepted on the build at base commit `8a32e14`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs H01` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs H01` (289/289), `node artifacts/tokyo/sector-sightline.cjs H01` (157 stations / 36 targets / 16 visible / 1 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
