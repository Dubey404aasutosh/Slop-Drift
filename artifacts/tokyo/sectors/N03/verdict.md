# N03 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **121 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 3561.3-3802.7, 244.69 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **61** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **608** instances, **40** solids (6 crossing), **6** glow sources (expressway/street lights and frontage).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **39/39** N03-owned solids answer at their own footprint (39 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 102.07 m**.
- Breakdown: **106** on the -0.38 m **Tokyo city floor**, **150** on the -0.35 m coarse ground plane, **11** on the elevated expressway asphalt at 19 m, **1** on the shoulders, **1** on road markings at 19 m, and **20** on built surfaces/decks from 27.16 to 102.07 m. Materials: `MeshStandardMaterial` x288, `MeshBasicMaterial` x1.
- The -0.38 m **Tokyo city floor** and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-3682`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/sight-1.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the deck crossing the row between the tallest east-side towers in Z05 (roofs to 102.07 m); `overview` shows the M03 deck north, the N04 deck south and the accepted L04 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **112 road stations** within 300 m (range 0-299.7 m) to the 36-point, 24 m-inset floor grid finds **1 visible / 0 clear**: target (3441.6, -2856.0) from road 2 station 3552 (x 3295.13, y 19, z -2550.81, 9.2 m inside the south boundary), **solidBlocked: true**. `views/sight-1.jpg` confirms the point is stopped by collision geometry at wheel height; it does not read as an exposed hole or bare floor.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | N03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 145 / 205,328 | 900 / 750,000 |
| overview | 176 / 238,924 | 900 / 750,000 |
| street (batch) | 180 / 217,186 | 900 / 750,000 |
| heaviest survey still (street-left) | 470 / 561,172 | 900 / 750,000 |

- Survey stills: top 188/229,310, clay 186/228,558, plan 188/229,310, overview 176/238,924, road-2-3682 190/223,334, street-forward 180/217,186, street-back 218/253,566, street-left 470/561,172, street-right 49/185,130.
- Sightline stills max: `edge-s` 96 / 195,542; `sight-1` 188 / 266,816 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. N03 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs N03` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs N03` (289/289), `node artifacts/tokyo/sector-sightline.cjs N03` (112 stations / 36 targets / 1 visible / 0 clear + `sight-1.jpg`), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- The single visible sightline point is solid-blocked at wheel height and reads as the deck/parapet corner in `sight-1.jpg`, not exposed floor. The 6 crossing solids are boundary-adjacent frontage blocks audited at 0 road and 0 sector intrusions.
