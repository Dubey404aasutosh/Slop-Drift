# E03 - highway / active - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- Road 2 (Metropolitan Expressway) crosses E03 underground at y -9 m: **169 in-sector stations**, 0 obstacles, 0 in-corridor barriers, 0 wheel-line gaps, 0 centreline height mismatches, 0 terminal gates, 0 junction overlaps, **0.00 m max sink**, 0 off-road stations.
- Barrier: road 2 edge samples 85, edge 9.55 to 9.55 m, 0 openings, 0 misses.
- Content: **1,248 instances, 0 solids, 12 glows**, 0 parking slots, 0 stops. The tunnel shell is non-collidable render geometry; the drivable corridor is bounded by the indexed barrier and the road surface.
- Placement audit: **1,164/1,164** registered footprints physically present, **1,164/1,164** physically registered, **214** collidable, **0** road intrusions, **0** sector intrusions, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** E03-owned solids (0 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed, 8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, **0 not indexed**; **214/214** declared colliders answer.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
**254** cells on the Mesh (#ffffff) at -0.35 m; **35** cells on the Tokyo city floor (#232830) at -0.38 m. The white paving lid and the dark city floor are both solid top surfaces; the tunnel ceiling is below them at -2.82 m and is never the first hit. There is no water surface in the sector.

## 3 - Visual quality

- Survey stills (`top`, `clay`, `plan`, `overview`, `road-2-6885`, `street-forward/back/left/right`) and the batch stills (`views/zone/plan-clay|overview|street|sheet.jpg`) reviewed.
- The player is inside the road 2 tunnel: 6.6 m concrete lining, teal service stripe at 1.25 m, steel barrier at 9.55 m, ceiling light panels every 9 m, paired surface luminaires at 108 m intervals, centre line and glow pools. No portal or open cut is visible in-sector; the far tunnel mouth is the next sector.
- The batch street pose is in-sector, road 2 station 6,885 (63.0 m from the sector centre), so it is a real player view.
- Sightline audit: **134 road stations** sampled within 300 m (range 0.0 to 295.1 m), **36 target points**, **0 visible / 0 clear**; 7,416 blocker answers (instanced 4,816). No sector-owned interior point can be seen from the road network.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | E03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 69 / 203,634 | 900 / 750,000 |
| overview (batch) | 69 / 199,532 | 900 / 750,000 |
| street (batch) | 247 / 352,970 | 900 / 750,000 |
| top | 110 / 224,448 | 900 / 750,000 |
| clay | 108 / 223,696 | 900 / 750,000 |
| plan | 110 / 224,448 | 900 / 750,000 |
| overview | 69 / 199,532 | 900 / 750,000 |
| road-2-6885 | 262 / 370,628 | 900 / 750,000 |
| street-forward | 247 / 352,970 | 900 / 750,000 |
| street-back | 88 / 220,458 | 900 / 750,000 |
| street-left | 282 / 441,814 | 900 / 750,000 |
| street-right | 32 / 185,648 | 900 / 750,000 |

- The counts sit inside the 900-call / 750,000-triangle ceiling and add no new draw bucket. The zone maxima are D06 street 405 / 496,172 and D05 street 396 / 517,958.
- Regression: the **75-sector** `REGRESSION_MODE=compare` run is **overall PASS**.
- Stitch: the **75-sector** stitch probe measures **120 seams x 18,600/18,600 rays covered x 0 voids x 0 sinks** (y -1.37 to 111.63). Stitched plates are **2,403 / 1,296,128** (top) and **3,742 / 1,805,928** (overview).

## Changes in this pass

- Tunnel luminaire fix at `9fc0b84`: the old paired fittings were 0.98 m steel spheres centred at y 4.73 m, with their tops 0.73 m below the 5.955 m ceiling, so they read as black orbs floating over the lanes in the D05/E03/D06/E06 stills. They are now surface-mounted 2.2 x 0.28 x 0.72 m housings at y 5.72 m with lit undersides at y 5.55 m and a 62-power warm glow. No collider was added or removed.
- Tunnel wall joint seal at `3727ff8`: the 9 m wall and ceiling boxes had 0.25 m end overlap. On the C05 curve the offset wall chord opened a thin vertical slit at the joint; C05's sightline probe saw two surface targets through it at y -7.3 m. The overlap is now 1.2 m, so the boxes close the wedge. C05 re-probes at 0 visible / 0 clear.
- Tunnel exit sign fix at `cc22e54`: the `出口 / EXIT` sign was a 1.5 x 2.8 m portrait panel carrying a 512 x 144 horizontal texture, floating 0.2 m off the lining at 0.25-3.05 m. It is now a 2.4 x 0.68 m horizontal plate in the teal-stripe plane at 2.11-2.79 m, flush to the wall and above the barrier. No collider was added or removed.
- No other `src/` change in this sector.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E03` -> `survey.json`, `survey.md`, stills
- `node artifacts/tokyo/void-probe.cjs E03` -> `void/E03.json`
- `node artifacts/tokyo/sector-sightline.cjs E03` -> `views/sightline.json`
- `node artifacts/tokyo/solid-probe.cjs` -> map-wide FR-003
- Batch: `artifacts/tokyo/zones/Z02/contact.jpg` and `views/zone/sheet.jpg`
