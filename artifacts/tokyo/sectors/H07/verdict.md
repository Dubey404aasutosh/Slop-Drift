# H07 — tour / tour — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads / **320 stations in-sector**: District link (162 stations, elevated y 3.98 … 5.29) and Grand Tokyo Tour (158 stations, elevated y 12.51 … 14.67): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edges: road 8, 81 raised stations, asphalt edge 6 m, shoulder rail at 7.05 m, 0 entrance openings, 0 gaps; road 6, 79 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **1,309 instances / 94 solids (10 crossing) / 12 glows / 0 slots** → 4 city tiles (all shared) = **90 instanced meshes / 20,002 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is the diagonal district link climbing to meet the tour deck over a dense frontage block: signage towers, barriers, gantries and street furniture.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 98.39 m**.
- 203 cells answer on the −0.35 m ground pavement, 18 on the −0.38 m base city floor, 14 on the district-link deck (4.06 … 5.23 m), 17 on the tour deck (12.62 … 14.56 m) and 37 on building roofs (25.97 … 98.39 m). No missing ground tile, no z-fighting, no visible hole in any of the 10 survey stills, the 4 edge stills or the plan-base plate.

## 3 · Visual quality

- 10 survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`, `road-8-1142`, `road-6-9694`, `street-forward/back/left/right`) and `views/edge-n/s/w/e.jpg` reviewed.
- The two elevated carriageways read correctly: the district link at 4–5 m and the tour deck at 12–15 m, both with continuous shoulder rails, clean matte asphalt, lane markings and expansion joints, crossing over a dense block of lit frontage, signage and towers. `road-8-1142` and `road-6-9694` show the decks from on top; `street-forward`/`street-back` show the corridor between the signage towers and the deck passing over the street; `edge-n`/`edge-e` show the deck, parapet and the lit signage wall beside it. No clipping, floating prop, prop in a carriageway or building intersecting a deck.
- The ground below is the −0.35 m pavement between the frontage and the elevated roads; the `top`/`clay`/`plan` plates show the diagonal link, the tour deck and the surrounding frontage fully formed; placement audit 0 intrusions. The `overview` still is one of the strongest skyline views in the accepted union: a full field of lit towers with the decks threading through it.
- The sightline audit from **289 road stations** (range 0–298.8 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. No road station sees a bare or interior surface; the two decks are enclosed by continuous frontage. No other visual defect found.
- The four eye-height edge stills show the deck barriers and the surrounding frontage/skyline; the 12 glows are the deck/street lights; no missing or floating fixture.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | H07 | H08 (south) |
| --- | --- | --- |
| top | **265 / 271,170** | 351 / 328,462 |
| overview | **283 / 292,482** | 369 / 368,982 |

- H07's own stills: top 265 / 271,170, clay 263 / 270,418, plan 265 / 271,170, overview 283 / 292,482, road-8 226 / 270,002, road-6 294 / 300,874, street 223–531 / 270,778–496,098. The counts are the lightest of the accepted highway/tour group and the sector adds no source change in this pass, so they are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting H07 adds no source change; the map is static, so every previously accepted baseline row is byte-identical and all deltas are inside the ±5% gate. The stitch plates are fixed whole-map poses and remain 2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); H07 lies north of the top pose's fixed frame, so the plate counts do not change.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The district link and tour are part of the shared road renderer and add no per-sector draw buckets.

## Changes in this pass

- `src/`: no changes. H07 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs H07` → 10 stills + `survey.json`/`survey.md`; `void-probe.cjs H07` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs H07` → 289 stations / 36 targets / 0 visible / 0 clear, `views/sightline.json` + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added H07 and left the 29 existing baseline entries **byte-identical** (30 total); `REGRESSION_MODE=compare` → **overall PASS**, H07 row 265 / 271,170 top, 283 / 292,482 overview, 1,309 / 94 / 12 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 30-sector probe measures **46 seams · 7,130/7,130 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seam is `z@−1280 H07/H08` (155/155, −0.35 … 61.71); H07's other edges face the still-unbuilt G07, H06 and I07, so they are not seams yet.
