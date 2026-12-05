# M06 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **215 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 2480.2-2908.5, 431.73 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **108** raised stations (the most in Z05), asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **953** instances, **71** solids (8 crossing), **12** glow sources (expressway/street lights and frontage) - the heaviest sector in Z05.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **67/67** M06-owned solids answer at their own footprint (67 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 82.90 m**.
- Breakdown: **37** on the -0.38 m **Tokyo city floor**, **194** on the -0.35 m coarse ground plane, **23** on the elevated expressway asphalt at 19 m, **1** on the shoulders at 19 m, and **34** on built surfaces/decks from 19.05 to 82.90 m. Materials: `MeshStandardMaterial` x287, `MeshBasicMaterial` x2.
- The -0.38 m **Tokyo city floor** and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-2694`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/edge-{n,s}.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the 431.73 m deck crossing the row between continuous frontage; `overview` shows the M05 deck north, the N06 backdrop south and the accepted L06 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- `street-back` at **550 / 576,040** is the heaviest survey still in Z05 (61% of the call ceiling, 77% of the triangle ceiling); it looks south along the deck into the dense M06/N06 approach. The deck, parapets and lit frontage carry the visual gate.
- Sightline audit from **133 road stations** within 300 m (range 0-296.5 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. The continuous frontage and parapet close the corridor; no bare floor is exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | M06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 169 / 214,628 | 900 / 750,000 |
| overview | 286 / 284,874 | 900 / 750,000 |
| street (batch) | 164 / 214,684 | 900 / 750,000 |
| heaviest survey still (street-back) | 550 / 576,040 | 900 / 750,000 |

- Survey stills: top 210/235,594, clay 208/234,842, plan 210/235,594, overview 286/284,874, road-2-2694 172/218,384, street-forward 164/214,684, street-back 550/576,040, street-left 155/260,800, street-right 44/184,898.
- Sightline stills max: `edge-n` 546 / 582,358 (under 900 / 750,000).
- All counts sit inside the accepted band; the sector adds no new draw bucket. Headroom on the heaviest still is 350 calls / 173,960 triangles.

## Changes in this pass

- No `src/` change. M06 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs M06` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs M06` (289/289), `node artifacts/tokyo/sector-sightline.cjs M06` (133 stations / 36 targets / 0 visible / 0 clear), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- M06 is the heaviest sector in Z05 (550 / 576,040 street-back, 286 / 284,874 batch overview); both stay inside 900 / 750,000. The 8 crossing solids are boundary-adjacent frontage blocks audited at 0 road and 0 sector intrusions. The south seams to Z08 M07/N07 are deferred until Z08 is accepted.
