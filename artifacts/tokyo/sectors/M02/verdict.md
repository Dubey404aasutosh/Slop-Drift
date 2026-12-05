# M02 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **87 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 4006.7-4180.1, 176.8 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **44** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **418** instances, **25** solids (5 crossing), **2** glow sources (expressway/street lights).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **24/24** M02-owned solids answer at their own footprint (24 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 69.84 m**.
- Breakdown: **121** on the -0.38 m **Tokyo city floor**, **149** on the -0.35 m coarse ground plane, **7** on the elevated expressway asphalt at 19 m, **2** on the shoulders at 19 m, and **10** on built surfaces/decks from 36.85 to 69.84 m. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830) and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-4093`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/edge-e.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the expressway deck crossing the full 320 m row with continuous shoulder rails and dense frontage on both sides. `overview` shows the deck, the M03 continuation south and the accepted L02 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **117 road stations** within 300 m (range 0-297.5 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The continuous frontage and parapet close the corridor; no bare floor is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | M02 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 140 / 202,980 | 900 / 750,000 |
| overview | 168 / 226,856 | 900 / 750,000 |
| street (batch) | 199 / 242,478 | 900 / 750,000 |
| heaviest survey still (street-left) | 460 / 583,564 | 900 / 750,000 |

- Survey stills: top 183/227,274, clay 181/226,522, plan 183/227,274, overview 168/226,856, road-2-4093 200/242,490, street-forward 199/242,478, street-back 197/211,718, street-left 460/583,564, street-right 40/181,212.
- Sightline stills max: `edge-e` 107 / 206,500 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. M02 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs M02` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs M02` (289/289), `node artifacts/tokyo/sector-sightline.cjs M02` (117 stations / 36 targets / 0 visible / 0 clear), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- None beyond the standard map-wide gates. The 5 crossing solids are boundary-adjacent frontage blocks audited at 0 road and 0 sector intrusions.
