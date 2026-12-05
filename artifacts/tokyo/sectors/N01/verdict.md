# N01 - backdrop / map-edge backdrop - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- No carriageway crosses N01: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 3200..3520, z -3520..-3200` are the north-east map-edge backdrop row of Z05, directly north of N02 and east of M01.
- Content: **0 instances, 0 solids (0 crossing), 0 glow sources** (survey audit is `null` for this map-edge cell; the city tile set does not reach it). The 444 road meshes intersecting the bounds are the map-wide merged road chunks, not a centreline in-sector; the nearest road station is road 2 station 3968, **580.6 m** from the sector centre.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** N01-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: **289** on the -0.38 m **Tokyo city floor** (#232830). Materials: `MeshStandardMaterial` x289.
- The map-edge plate is one continuous city floor with no holes, sinks, or z-fighting. No raised surface exists in-sector because the city tile set stops south of the N01 boundary.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `views/zone/sheet.jpg`, and all four `views/edge-{e,n,s,w}.jpg` stills alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the solid floor plate; `overview` shows the accepted N02/M01 frontage to the south and the skyline plate beyond the north/east envelope. The edge stills show the continuous plate and skyline with no floating geometry, seam, unlit hole, or missing plate. N01 is intentionally empty of city tiles: it is the map-edge apron, not a player-facing block.
- Sightline audit from **0 road stations** within 300 m (the nearest road 2 station 3968 is 580.6 m from the centre) finds **0 visible / 0 clear**. The batch street pose stands on road 2 station 3968 and reads as the lit corridor edge with the distant skyline beyond.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | N01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 15 / 172,460 | 900 / 750,000 |
| overview | 31 / 186,304 | 900 / 750,000 |
| street (nearest road 2 s3968) | 53 / 187,130 | 900 / 750,000 |
| heaviest survey still (top) | 58 / 195,946 | 900 / 750,000 |

- Survey stills: top 58/195,946, clay 56/195,194, plan 58/195,946, overview 31/186,304.
- Sightline stills max: `edge-s` 47 / 180,978 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. N01 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs N01` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs N01` (289/289), `node artifacts/tokyo/sector-sightline.cjs N01` (0 stations / 36 targets / 0 visible / 0 clear + edge stills), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- Map-edge sector with no city content by design; north and east edges face the map envelope, so no seam is stitched there. The only stitched edges are the internal seams to M01 (west) and N02 (south).
