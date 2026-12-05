# M03 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **99 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 3806.1-4003.3, 200.59 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **50** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **445** instances, **31** solids (4 crossing), **6** glow sources (expressway/street lights and frontage).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **29/29** M03-owned solids answer at their own footprint (29 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 80.85 m**.
- Breakdown: **101** on the -0.38 m **Tokyo city floor**, **167** on the -0.35 m coarse ground plane, **9** on the elevated expressway asphalt at 19 m, **1** on the shoulders at 19 m, and **11** on built surfaces/decks from 34.59 to 80.85 m. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-3905`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/edge-e.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the deck crossing the row between continuous frontage; `overview` shows the M02 deck north, the N03 deck east and the accepted L03 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **146 road stations** within 300 m (range 0-300 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The continuous frontage and parapet close the corridor; no bare floor is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | M03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 165 / 214,744 | 900 / 750,000 |
| overview | 221 / 250,792 | 900 / 750,000 |
| street (batch) | 217 / 247,742 | 900 / 750,000 |
| heaviest survey still (street-left) | 509 / 601,752 | 900 / 750,000 |

- Survey stills: top 208/238,726, clay 206/237,974, plan 208/238,726, overview 221/250,792, road-2-3905 231/251,802, street-forward 217/247,742, street-back 142/204,624, street-left 509/601,752, street-right 45/180,834.
- Sightline stills max: `edge-e` 431 / 484,012 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. M03 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs M03` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs M03` (289/289), `node artifacts/tokyo/sector-sightline.cjs M03` (146 stations / 36 targets / 0 visible / 0 clear), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- `street-left` at 509 / 601,752 is the third-heaviest survey still in Z05 (80% of the triangle ceiling) because it looks along the deck into the dense M03/N03 belt; it remains inside the accepted band and adds no new draw bucket. The 4 crossing solids are boundary-adjacent frontage blocks audited at 0 road and 0 sector intrusions.
