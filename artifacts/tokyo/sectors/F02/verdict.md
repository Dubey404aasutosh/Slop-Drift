# F02 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720).

## 1 - Structure, physics, collision

- 1 road / **172 stations in-sector**: Metropolitan Expressway (road 2, 172 stations, y -9.00 to -7.37 m, span 6189.4-6532.7): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edges: road 2, 86 raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, 0 entrance openings, 0 gaps. 0 parking slots in-sector and 0 terminal road ends.
- Content: **1,190 instances, 0 solids (0 crossing), 12 glows** (survey audit); 6 city tiles (5 shared, 20 meshes, 8,516 tris, 0 skipped); 444 road meshes (433,302 tris).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** F02-owned solids (nothing to index); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Surface breakdown: 46 on the -0.38 m **Tokyo city floor**, 243 on the -0.35 m coarse ground plane; materials: MeshStandardMaterial (289).
- No missing ground tile, no water surface, and no ground-plane void in F02; the -0.38 m **Tokyo city floor** (#232830) and -0.35 m coarse apron form a continuous solid plate.

## 3 - Visual quality

- Reviewed `plan`, `road-2-6361`, `street-forward|back`, Z03 `contact.jpg`, Z03 batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`), `views/sight-1.jpg`, and `views/edge-e.jpg`.
- `plan` and `views/zone/plan-clay` show the deep cut-and-cover bore of the Metropolitan Expressway curving southwest across F02 at `y -9.00..-7.37 m` under the continuous `-0.35 m` / `-0.38 m` surface plate (matching accepted `C08`). Inside the bore, `road-2-6361` and `street-forward|back` show continuous concrete tunnel walls, blue wall stripes, steel shoulder guardrails, ceiling light panels, surface-mounted twin-tube luminaires, emergency doors, and wall standpipes with zero clipping or carriageway obstructions. Above ground, `views/zone/overview.jpg` shows the dark covered plain with no exposed hole.
- The `cc22e54` re-probe confirms the old 0.98 m floating lamp spheres are gone: the twin-tube fittings now sit flush on the ceiling in `road-2-6361` and `street-forward`, with no clipping into the carriageway. The exit plate is modelled as a horizontal 2.4 x 0.68 m sign in the teal-stripe plane at barrier height (`cc22e54`); it is not in frame in these stills, so the accepted Z02 tunnel stills remain the sign's visual reference.
- Batch street pose: `in-sector` at road 2 station 6361 (61.5 m from sector centre).
- Sightline audit from **131 road stations** within 300 m (range 0-297.2 m) to the 36-point, 24 m-inset floor grid finds **25 visible / 24 clear** (e.g., (664, -3176) from road 2 station 5888 (y 0.21 m, d 297.2 m) and (664, -3012.8) from road 2 station 5888 (y 0.21 m, d 297.2 m)). Clear rays land from the `G02` expressway portal approach across the covered `-0.35 m` / `-0.38 m` ground plane above the buried F02 tunnel bore (verified in `views/sight-1.jpg`); no bare interior block or ground hole is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | F02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 67 / 204,732 | 900 / 750,000 |
| overview (batch) | 61 / 198,072 | 900 / 750,000 |
| street (batch) | 89 / 221,442 | 900 / 750,000 |
| heaviest survey still (street-left) | 412 / 547,492 | 900 / 750,000 |

- All survey stills: top 110/227,674, clay 108/226,922, plan 110/227,674, overview 61/198,072, road-2-6361 103/239,150, street-forward 89/221,442, street-back 166/249,198, street-left 412/547,492, street-right 29/181,926.
- Every view sits well under the 900-call / 750,000-triangle ceiling and inside the accepted maxima (`top` 660/557,266 `C11`, `street-forward` 800/684,194 `C12`); the sector adds no new draw bucket (`0` skipped tile meshes).
- Regression/stitch: deferred to the coordinator (`feat/tokyo-z03` isolation policy; no regression or stitch run here).

## Changes in this pass

- Re-probed at `cc22e54` (2026-12-05) after the Z02 tunnel render fixes: surface-mounted luminaires (`9fc0b84`), 1.2 m wall-joint overlap (`3727ff8`), and flush horizontal exit signs (`cc22e54`). No Z03 source change; the fixes are render-only and add or remove no collider.
- Evidence: `node artifacts/tokyo/sector-survey.cjs F02` (`survey.json`/`survey.md` + 9 stills), `node artifacts/tokyo/void-probe.cjs F02` (289/289), `node artifacts/tokyo/sector-sightline.cjs F02` (131 stations / 36 targets / 25 visible / 24 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z03 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
