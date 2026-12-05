# N04 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **160 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 3238.3-3557.9, 323.0 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **80** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **751** instances, **51** solids (4 crossing), **7** glow sources (expressway/street lights and frontage).
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **47/47** N04-owned solids answer at their own footprint (47 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 84.33 m**.
- Breakdown: **102** on the -0.38 m **Tokyo city floor**, **144** on the -0.35 m coarse ground plane, **13** on the elevated expressway asphalt at 19 m, **3** on the shoulders at 19 m, and **27** on built surfaces/decks from 19.05 to 84.33 m. Materials: `MeshStandardMaterial` x286, `MeshBasicMaterial` x3.
- The -0.38 m **Tokyo city floor** and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-3398`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/edge-n.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the 323 m deck crossing the full row between continuous frontage; `overview` shows the N03 deck north, the N05 deck south and the accepted L05 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate. `street-back` (381 / 435,306) looks along the deck into the dense N05 belt and stays inside the accepted band.
- Sightline audit from **125 road stations** within 300 m (range 0-299 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The continuous frontage and parapet close the corridor; no bare floor is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | N04 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 121 / 199,698 | 900 / 750,000 |
| overview | 221 / 248,548 | 900 / 750,000 |
| street (batch) | 182 / 213,806 | 900 / 750,000 |
| heaviest survey still (street-back) | 381 / 435,306 | 900 / 750,000 |

- Survey stills: top 162/221,560, clay 160/220,808, plan 162/221,560, overview 221/248,548, road-2-3398 167/209,578, street-forward 182/213,806, street-back 381/435,306, street-left 212/332,990, street-right 46/184,582.
- Sightline stills max: `edge-n` 209 / 265,058 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. N04 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs N04` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs N04` (289/289), `node artifacts/tokyo/sector-sightline.cjs N04` (125 stations / 36 targets / 0 visible / 0 clear), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- None beyond the standard map-wide gates. The 4 crossing solids are boundary-adjacent frontage blocks audited at 0 road and 0 sector intrusions.
