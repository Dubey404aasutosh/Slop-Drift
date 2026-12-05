# M05 - expressway / highway - acceptance

Verdict: **pass** (2026-12-05, High, 1280x720, base `46cd978`).

## 1 - Structure, physics, collision

- 1 road / **74 stations in-sector**: Metropolitan Expressway (road 2, y 19.00, span 2911.9-3058.1, 149.6 m): **0 obstacle hits - 0 barrier intrusions - 0 wheel-line ground gaps - 0 terminal gates in the sweep - 0 centreline height mismatches - 0 same-height junction overlaps - 0.00 m max sink - 0 off-road samples**.
- Barrier edge: road 2, **37** raised stations, asphalt edge 8.5 m, shoulder rail 9.55-9.55 m, **0** entrance openings, **0** gaps. No parking slots in-sector and no terminal road ends.
- Content: **357** instances, **29** solids (12 crossing - the highest crossing count in Z05), **2** glow sources (expressway/street lights). The crossing solids are the four corner frontage blocks at the M04/N04/M06/N05 junctions, each audited at 0 road and 0 sector intrusions.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **23/23** M05-owned solids answer at their own footprint (23 self, 0 masked, 0 missed, 0 not indexed); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to 107.37 m**.
- Breakdown: **160** on the -0.38 m **Tokyo city floor**, **114** on the -0.35 m coarse ground plane, **5** on the elevated expressway asphalt at 19 m, and **10** on built surfaces/decks from 26.26 to 107.37 m (the tallest roof in Z05). Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** and -0.35 m ground plane are solid and continuous; the deck cells are the expressway itself. No holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `plan`, `overview`, `road-2-2985`, `street-forward`, `street-back`, `street-left`, `street-right`, `views/zone/sheet.jpg`, and `views/sight-1.jpg` alongside the batch `views/zone/plan-clay|overview|street.jpg`.
- `top`/`plan` show the deck crossing the row between the tall M05/N05 frontage (roofs to 107.37 m); `overview` shows the N04 deck north, the N05 deck east and the accepted L05 frontage west. Street and road stills show clean matte asphalt, dashed yellow centreline, continuous white edge lines, seamless parapet rails, lit storefront/interior windows, and street lights with no floating geometry, clipping, or missing plate.
- Sightline audit from **125 road stations** within 300 m (range 0-296.3 m) to the 36-point, 24 m-inset floor grid finds **1 visible / 1 clear**: target (3067.2, -2052.8) from road 2 station 2912 (x 3171.23, y 19, z -1922.92, at the north edge of the deck), **solidBlocked: false**. `views/sight-1.jpg` confirms the clear point is the open expressway/junction apron at the south end of the deck, on the road surface itself - continuous asphalt and parapet, not bare ground or a hole.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | M05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 120 / 202,796 | 900 / 750,000 |
| overview | 226 / 271,354 | 900 / 750,000 |
| street (batch) | 196 / 225,662 | 900 / 750,000 |
| heaviest survey still (street-back) | 357 / 378,722 | 900 / 750,000 |

- Survey stills: top 162/225,354, clay 160/224,602, plan 162/225,354, overview 226/271,354, road-2-2985 200/225,824, street-forward 195/225,650, street-back 357/378,722, street-left 262/417,246, street-right 56/188,912.
- Sightline stills max: `edge-n` 546 / 592,246 (the heaviest edge still in Z05; under 900 / 750,000), `sight-1` 188 / 266,816.
- All counts sit inside the accepted band; the sector adds no new draw bucket.

## Changes in this pass

- No `src/` change. M05 is accepted on the build at HEAD `46cd978`.
- Evidence: `node artifacts/tokyo/sector-survey.cjs M05` (9 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs M05` (289/289), `node artifacts/tokyo/sector-sightline.cjs M05` (125 stations / 36 targets / 1 visible / 1 clear + `sight-1.jpg`), the Z05 batch (`views/zone/plan-clay|overview|street|sheet.jpg`), and the map-wide `solid-probe.cjs` (9,036/9,036 and 214/214).

## Residual risk

- `edge-n` at 546 / 592,246 is the zone's heaviest sightline still (79% of the triangle ceiling) because it looks north along the deck toward N05/M04; it remains inside the ceiling. The single clear sightline point is the deck/apron road surface, not exposed floor. The 12 crossing solids are audited corner frontage blocks.
