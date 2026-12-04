# C05 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses C05: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. The sector is the designed outer-edge backdrop, not a driveable block.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no sector-owned geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **1,164/1,164** physically registered, **214** collidable, **0** road intrusions, **0** sector intrusions, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** C05-owned solids (0 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed, 8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, **0 not indexed**; **214/214** declared colliders answer.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
**289** cells on the Tokyo city floor (#232830) at -0.38 m. The plate is continuous and solid; there is no elevated deck, no ground-plane hole and no water surface in the sector.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `overview`) and the batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`) reviewed. The batch street pose is `sector-interior`: there is no above-ground carriageway within the 700 m vantage search, so it is a documentation view, not a player view.
- It shows the continuous -0.38 m Tokyo city floor (#232830) with the skyline beyond: no missing plate, seam, floating geometry or unlit hole. The plate is the accepted `Tokyo city floor` (#232830) backdrop treatment.
- Sightline audit: **80 road stations** sampled within 300 m (range 131.7 to 299.8 m), **36 target points**, **0 visible / 0 clear**; 7,416 blocker answers (instanced 2,880). No sector-owned interior point can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | C05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 37 / 185,670 | 900 / 750,000 |
| overview (batch) | 25 / 179,802 | 900 / 750,000 |
| street (batch) | 48 / 192,276 | 900 / 750,000 |
| top | 82 / 211,740 | 900 / 750,000 |
| clay | 80 / 210,988 | 900 / 750,000 |
| plan | 82 / 211,740 | 900 / 750,000 |
| overview | 25 / 179,802 | 900 / 750,000 |

- The counts sit inside the 900-call / 750,000-triangle ceiling and add no new draw bucket. The zone maxima are D06 street 405 / 496,172 and D05 street 396 / 517,958.
- Regression: the **75-sector** `REGRESSION_MODE=compare` run is **overall PASS**.
- Stitch: the **75-sector** stitch probe measures **120 seams x 18,600/18,600 rays covered x 0 voids x 0 sinks** (y -1.37 to 111.63). Stitched plates are **2,403 / 1,296,128** (top) and **3,742 / 1,805,928** (overview).

## Changes in this pass

- Tunnel wall joint seal at `3727ff8`: the wall this sector sees from road 2 is in D05. Its 9 m boxes had 0.25 m end overlap, which opened a thin vertical slit on the curve; the previous C05 sightline run saw two surface targets through it. The overlap is now 1.2 m. C05 re-probes at **0 visible / 0 clear**. No sector-local geometry changed.
- Tunnel exit sign fix at `cc22e54` is confined to the D03-E06 tunnel lining; C05's sightline still measures 0 visible / 0 clear.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs C05` -> `survey.json`, `survey.md`, stills
- `node artifacts/tokyo/void-probe.cjs C05` -> `void/C05.json`
- `node artifacts/tokyo/sector-sightline.cjs C05` -> `views/sightline.json`
- `node artifacts/tokyo/solid-probe.cjs` -> map-wide FR-003
- Batch: `artifacts/tokyo/zones/Z02/contact.jpg` and `views/zone/sheet.jpg`
