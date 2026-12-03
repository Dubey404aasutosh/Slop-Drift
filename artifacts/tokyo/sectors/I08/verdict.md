# I08 — expressway / highway — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road / **172 stations in-sector**: Metropolitan Expressway (172 stations, elevated y 19.00 … 19.00): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edge: road 2, 86 raised stations, asphalt edge 8.5 m, shoulder rail at 9.55 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **914 instances / 57 solids (5 crossing) / 7 glows / 0 slots** → 9 city tiles (8 shared) = **193 instanced meshes / 34,340 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is the expressway corridor at the east end of the accepted block: a continuous frontage wall of signage towers on the south side and the flat-roofed port/warehouse structures on the north side.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 100.28 m**.
- 238 cells answer on the −0.35 m ground pavement, 7 on the −0.38 m base city floor, 3 on the adjacent low deck (4.24 m), 20 on the expressway deck (19.00 … 20.44 m) and 21 on building/warehouse roofs (38.07 … 100.28 m). No missing ground tile, no z-fighting, no visible hole in any of the 9 survey stills, the 2 sight stills or the 4 edge stills.

## 3 · Visual quality

- 9 survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`, `road-2-1224`, `street-forward/back/left/right`) and `views/edge-n/s/e/w.jpg` + `views/sight-1/2.jpg` reviewed.
- The expressway deck reads correctly at 19 m: continuous shoulder rails, clean matte asphalt, lane markings and expansion joints, with dense lit signage towers tight on both sides at deck height. `road-2-1224` and `street-back` are the strongest views — a full canyon of lit facades with the road threading between them. `street-left`, `sight-1` and `sight-2` look over the parapet at the lit skyline; `edge-w`/`edge-e` show the deck and the frontage. No clipping, floating prop, prop in a carriageway or building intersecting the deck.
- The top/plan plates show the diagonal expressway with its frontage row and the darker port/warehouse roofs to the north; the visible open grey is the −0.35 m ground pavement of the port apron, not a void (void 289/289; 238 ground cells). Placement audit 0 intrusions.
- The sightline audit from **409 road stations** (range 0–299 m) to the 36-point, 24 m-inset floor grid finds **3 visible / 3 clear**. Two are the same district-link station at (1301.03, 3.09, −1064.56) looking east down the open road corridor to the ground at I08's east edge (x 1896); one is the tour deck at (1625.58, 14.86, −1351.27) looking south across the seam to (1624, −1256). The matching stills show the deck parapet, the road canyon and the lit skyline, not a bare plain. No other visual defect found.
- The 7 glows are the deck/street lights; no missing or floating fixture.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | I08 | H08 (west) |
| --- | --- | --- |
| top | **368 / 322,684** | 351 / 328,462 |
| overview | **408 / 380,638** | 369 / 368,982 |

- I08's own stills: top 368 / 322,684, clay 366 / 321,932, plan 368 / 322,684, overview 408 / 380,638, road-2 289 / 301,988, street 295–509 / 303,024–462,500. The counts sit inside the accepted highway group band and the sector adds no source change in this pass, so they are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting I08 adds no source change; the map is static, so every previously accepted baseline row is byte-identical and all deltas are inside the ±5% gate. The stitch plates are fixed whole-map poses and remain 2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); I08 lies outside the fixed frames, so the plate counts do not change.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The expressway is part of the shared road renderer and adds no per-sector draw buckets.

## Changes in this pass

- `src/`: no changes. I08 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs I08` → 9 stills + `survey.json`/`survey.md`; `void-probe.cjs I08` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs I08` → 409 stations / 36 targets / 3 visible / 3 clear, `views/sightline.json` + 2 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added I08 and left the 30 existing baseline entries **byte-identical** (31 total); `REGRESSION_MODE=compare` → **overall PASS**, I08 row 368 / 322,684 top, 408 / 380,638 overview, 914 / 57 / 7 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 31-sector probe measures **47 seams · 7,285/7,285 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seam is `x@1600 H08/I08` (155/155, −0.38 … 98.4); I08's other edges face the still-unbuilt I07, J08 and I09, so they are not seams yet.
