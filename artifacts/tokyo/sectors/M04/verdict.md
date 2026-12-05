# M04 - backdrop / expressway edge - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- No carriageway crosses M04: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2880..3200, z -2560..-2240` sit west of the N04 expressway corridor, between the M03 and M05 deck rows.
- Content: **11 instances, 0 solids (0 crossing), 0 glow sources** (survey audit). The 11 instances are boundary-adjacent roadside dressing from the N04 corridor, clear of any road.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** M04-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Breakdown: **230** on the -0.38 m **Tokyo city floor**, **59** on the -0.35 m coarse ground plane. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** and -0.35 m apron are solid and continuous; the 59 coarse-ground cells are the outer apron behind the N04 frontage, the accepted backdrop treatment. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `views/zone/sheet.jpg`, and `views/edge-n.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the open backdrop apron with the N04 expressway along the east boundary and the M03/M05 deck rows north and south. `overview` shows the apron, the deck and the skyline; the batch street pose from road 2 station 3360 (222.3 m away) reads as the lit road edge and distant skyline. No seam, floating geometry, unlit hole, or missing plate.
- Sightline audit from **129 road stations** within 300 m (range 34.1-297.2 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The N04 parapet and frontage occlude every target.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | M04 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 119 / 198,162 | 900 / 750,000 |
| overview | 200 / 258,256 | 900 / 750,000 |
| street (batch) | 229 / 352,906 | 900 / 750,000 |
| heaviest survey still (overview) | 200 / 258,256 | 900 / 750,000 |

- Survey stills: top 162/221,560, clay 160/220,808, plan 162/221,560, overview 200/258,256.
- Sightline stills max: `edge-n` 464 / 560,520 (under 900 / 750,000).
- The batch street pose is the zone's heaviest batch triangle count (**229 / 352,906**, 47% of the ceiling) because it looks from 222 m across the dense N04 belt; the sector itself holds only 11 instances, so the cost belongs to the accepted neighbour and adds no new draw bucket.

## Changes in this pass

- No `src/` change. M04 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs M04` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs M04` (289/289), `node artifacts/tokyo/sector-sightline.cjs M04` (129 stations / 36 targets / 0 visible / 0 clear + edge stills), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- The 59 -0.35 m coarse-ground cells are the covered outer apron behind the N04 frontage, not driveable; the accepted L01/N02 backdrop treatment. The batch street triangle count is high but belongs to the accepted neighbour belt.
