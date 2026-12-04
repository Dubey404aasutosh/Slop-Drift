# N06 - backdrop / map-edge approach - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- No carriageway crosses N06: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 3200..3520, z -1920..-1600` are the south-east backdrop approach of Z05, east of the M06 expressway corridor and west of the map envelope.
- Content: **8 instances, 1 solid (1 crossing), 0 glow sources** (survey audit). The single solid is a boundary-adjacent frontage block from the M06 corridor, audited at 0 road and 0 sector intrusions.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** N06-owned solids in-sector (the single crossing solid is indexed at its own footprint under the map-wide count); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Breakdown: **226** on the -0.38 m **Tokyo city floor**, **63** on the -0.35 m coarse ground plane. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** and -0.35 m apron are solid and continuous; the 63 coarse-ground cells are the open map-edge apron behind the M06 frontage, the accepted backdrop treatment. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, and `views/edge-{n,e,s}.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the open backdrop apron with the M06 expressway along the west boundary and the accepted M06 frontage north. `overview` shows the apron, the deck and the skyline; the batch street pose from road 2 station 2816 (222.1 m away) reads as the lit road edge and distant skyline. No seam, floating geometry, unlit hole, or missing plate.
- Sightline audit from **93 road stations** within 300 m (range 28.9-293.2 m) to the 36-point, 24 m-inset floor grid finds **1 visible / 1 clear**: target (3224.0, -1678.4) from road 2 station 2648 (x 3053.97, y 19, z -1693.22, 146.0 m west of the N06 boundary), **solidBlocked: false**. `views/sight-1.jpg` confirms the clear point is the open -0.35 m map-edge apron behind the frontage, read as a dark covered backlot below the skyline, not a bare driveable void. The same treatment is accepted at L01, N02 and M04.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | N06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 107 / 198,732 | 900 / 750,000 |
| overview | 228 / 273,106 | 900 / 750,000 |
| street (nearest road 2 s2816) | 48 / 187,412 | 900 / 750,000 |
| heaviest survey still (overview) | 228 / 273,106 | 900 / 750,000 |

- Survey stills: top 148/220,266, clay 146/219,514, plan 148/220,266, overview 228/273,106.
- Sightline stills max: `edge-n` 64 / 194,740; `sight-1` 63 / 191,290 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. N06 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs N06` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs N06` (289/289), `node artifacts/tokyo/sector-sightline.cjs N06` (93 stations / 36 targets / 1 visible / 1 clear + `sight-1.jpg`), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- The single clear sightline point is the covered -0.35 m map-edge apron, the accepted L01/N02/M04 backdrop treatment; it is enclosed by the M06 frontage and not driveable. The south seams to Z08 N07 are deferred until Z08 is accepted.
