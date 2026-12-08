# N02 - backdrop / expressway edge - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- No carriageway crosses N02: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 3200..3520, z -3200..-2880` sit east of the M02 expressway corridor and north of N03.
- Content: **2 instances, 0 solids (0 crossing), 0 glow sources** (survey audit). The two instances are boundary-adjacent roadside dressing from the M02 corridor, clear of any road.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** N02-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Breakdown: **277** on the -0.38 m **Tokyo city floor**, **12** on the -0.35 m coarse ground plane. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** and -0.35 m apron are solid and continuous; the 12 coarse-ground cells are the outer apron behind the M02 frontage, the accepted backdrop treatment. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `views/zone/sheet.jpg`, and `views/edge-s.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the open backdrop apron with the M02 expressway along the west boundary and the accepted N03 frontage south. `overview` shows the apron, the deck and the skyline; the batch street pose from road 2 station 3824 (309.3 m away) reads as the lit road edge and distant skyline. No seam, floating geometry, unlit hole, or missing plate.
- Sightline audit from **72 road stations** within 300 m (range 87.0-297.3 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The M02 parapet and frontage occlude every target.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | N02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 70 / 186,732 | 900 / 750,000 |
| overview | 125 / 218,690 | 900 / 750,000 |
| street (nearest road 2 s3824) | 45 / 181,718 | 900 / 750,000 |
| heaviest survey still (overview) | 125 / 218,690 | 900 / 750,000 |

- Survey stills: top 113/211,026, clay 111/210,274, plan 113/211,026, overview 125/218,690.
- Sightline stills max: `edge-s` 58 / 188,208 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. N02 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs N02` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs N02` (289/289), `node artifacts/tokyo/sector-sightline.cjs N02` (72 stations / 36 targets / 0 visible / 0 clear + edge stills), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- The 12 -0.35 m coarse-ground cells are the covered outer apron behind the M02 frontage, not driveable; this is the same backdrop treatment accepted in L01 and the Z04 backdrop belt.
