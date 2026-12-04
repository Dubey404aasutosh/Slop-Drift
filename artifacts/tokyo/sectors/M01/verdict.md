# M01 - backdrop / map-edge backdrop - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- No carriageway crosses M01: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2880..3200, z -3520..-3200` are the north-west map-edge backdrop row of Z05, directly north of accepted M02 and east of accepted L01.
- Content: **0 instances, 0 solids (0 crossing), 0 glow sources** (survey audit is `null` for this map-edge cell; the city tile set does not reach it). The 444 road meshes intersecting the bounds are the map-wide merged road chunks whose bounding boxes overlap the cell, not a centreline in-sector; the nearest road station is road 2 station 4240, **415.9 m** from the sector centre.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** M01-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: **289** on the -0.38 m **Tokyo city floor** (#232830). Materials: `MeshStandardMaterial` x289.
- The map-edge plate is one continuous city floor with no holes, sinks, or z-fighting. No raised surface exists in-sector because the city tile set stops south of the M01 boundary.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `views/zone/sheet.jpg`, and all four `views/edge-{e,n,s,w}.jpg` stills alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the solid floor plate and the Metropolitan Expressway deck entering from the south; `overview` shows the deck, parapet and the accepted L01/M02 frontage to the south, with the skyline plate beyond the north envelope. The edge stills show the continuous parapet line and skyline with no floating geometry, seam, unlit hole, or missing plate. M01 is intentionally empty of city tiles: it is the map-edge apron, not a player-facing block.
- Sightline audit from **60 road stations** within 300 m (range 196.4-297.5 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The neighbouring corridor parapets and the L01/M02 frontage occlude every target.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | M01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 69 / 204,482 | 900 / 750,000 |
| overview | 46 / 192,118 | 900 / 750,000 |
| street (nearest road 2 s4240) | 43 / 184,536 | 900 / 750,000 |
| heaviest survey still (top) | 71 / 205,234 | 900 / 750,000 |

- Survey stills: top 71/205,234, clay 69/204,482, plan 71/205,234, overview 46/192,118.
- Sightline stills max: `edge-w` 54 / 187,394 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. M01 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs M01` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs M01` (289/289), `node artifacts/tokyo/sector-sightline.cjs M01` (60 stations / 36 targets / 0 visible / 0 clear + edge stills), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- Map-edge sector with no city content by design; north and east edges face the map envelope, so no seam is stitched there. The only stitched edges are the internal seams to N01 (east) and M02 (south) and the west seam to accepted L01.
