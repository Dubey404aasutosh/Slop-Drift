# E05 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses E05: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Content is 78 non-collidable instanced parts (edge dressing from the adjacent carriageway cell), 0 solids, 0 glows.
- Content: **78 instances, 0 solids, 0 glows** (survey audit). There is no sector-owned geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **1,164/1,164** physically registered, **214** collidable, **0** road intrusions, **0** sector intrusions, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** E05-owned solids (0 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed, 8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, **0 not indexed**; **214/214** declared colliders answer.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
**244** cells on the Tokyo city floor (#232830) at -0.38 m; **45** cells on the Mesh (#ffffff) at -0.35 m. The plate is continuous and solid; there is no elevated deck, no ground-plane hole and no water surface in the sector.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `overview`) and the batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`) reviewed. The batch street pose is `sector-interior`: there is no above-ground carriageway within the 700 m vantage search, so it is a documentation view, not a player view.
- It shows the continuous -0.38 m Tokyo city floor (#232830) with the skyline beyond: no missing plate, seam, floating geometry or unlit hole. The 78 non-collidable edge instances sit on the plate; none crosses a lane.
- Sightline audit: **127 road stations** sampled within 300 m (range 40.1 to 296.9 m), **36 target points**, **0 visible / 0 clear**; 7,416 blocker answers (instanced 4,572). No sector-owned interior point can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | E05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 52 / 193,030 | 900 / 750,000 |
| overview (batch) | 60 / 195,048 | 900 / 750,000 |
| street (batch) | 71 / 206,680 | 900 / 750,000 |
| top | 95 / 215,724 | 900 / 750,000 |
| clay | 93 / 214,972 | 900 / 750,000 |
| plan | 95 / 215,724 | 900 / 750,000 |
| overview | 60 / 195,048 | 900 / 750,000 |

- The counts sit inside the 900-call / 750,000-triangle ceiling and add no new draw bucket. The zone maxima are D06 street 405 / 496,172 and D05 street 396 / 517,958.
- Regression: the **75-sector** `REGRESSION_MODE=compare` run is **overall PASS**.
- Stitch: the **75-sector** stitch probe measures **120 seams x 18,600/18,600 rays covered x 0 voids x 0 sinks** (y -1.37 to 111.63). Stitched plates are **2,403 / 1,296,128** (top) and **3,742 / 1,805,928** (overview).

## Changes in this pass

- No `src/` change in this sector. The only `src/` changes in this pass are the tunnel luminaire fix at `9fc0b84`, the tunnel wall joint seal at `3727ff8`, and the tunnel exit sign fix at `cc22e54`, all confined to the road 2 tunnel interiors in D03-E06. Evidence was re-run at `cc22e54`.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E05` -> `survey.json`, `survey.md`, stills
- `node artifacts/tokyo/void-probe.cjs E05` -> `void/E05.json`
- `node artifacts/tokyo/sector-sightline.cjs E05` -> `views/sightline.json`
- `node artifacts/tokyo/solid-probe.cjs` -> map-wide FR-003
- Batch: `artifacts/tokyo/zones/Z02/contact.jpg` and `views/zone/sheet.jpg`
