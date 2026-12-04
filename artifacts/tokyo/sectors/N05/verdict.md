# N05 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **87 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 3061.5-3234.9, 176.8 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **44** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **426** instances, **28** solids (7 crossing), **5** glow sources (expressway/street lights and frontage).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **25/25** N05-owned solids answer at their own footprint (25 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 82.57 m**.
- Breakdown: **151** on the -0.38 m **Tokyo city floor**, **121** on the -0.35 m coarse ground plane, **6** on the elevated expressway asphalt at 19 m, and **11** on built surfaces/decks from 18.98 to 82.57 m. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-3148`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/edge-n.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the deck crossing the row between continuous frontage; `overview` shows the N04 deck north, the N06 backdrop south and the accepted L05 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate. `street-back` (363 / 402,116) looks along the deck into the N06 approach and stays inside the accepted band.
- Sightline audit from **115 road stations** within 300 m (range 0-294.9 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The continuous frontage and parapet close the corridor; no bare floor is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | N05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 121 / 204,388 | 900 / 750,000 |
| overview | 243 / 267,564 | 900 / 750,000 |
| street (batch) | 208 / 222,136 | 900 / 750,000 |
| heaviest survey still (street-back) | 363 / 402,116 | 900 / 750,000 |

- Survey stills: top 162/225,354, clay 160/224,602, plan 162/225,354, overview 243/267,564, road-2-3148 167/215,262, street-forward 208/222,136, street-back 363/402,116, street-left 236/383,428, street-right 58/188,010.
- Sightline stills max: `edge-n` 117 / 208,668 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. N05 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs N05` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs N05` (289/289), `node artifacts/tokyo/sector-sightline.cjs N05` (115 stations / 36 targets / 0 visible / 0 clear), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- None beyond the standard map-wide gates. The 7 crossing solids are boundary-adjacent frontage blocks audited at 0 road and 0 sector intrusions.
