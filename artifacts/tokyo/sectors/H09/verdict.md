# H09 — expressway / highway — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads / **223 stations in-sector**: Grand Tokyo Tour (160 stations, elevated y 4.03 … 6.83) and Metropolitan Expressway (63 stations, elevated y 17.20 … 18.07): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edges: road 6, 80 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps; road 2, 32 raised stations, asphalt edge 8.5 m, shoulder rail at 9.55 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **1,034 instances / 86 solids (18 crossing) / 11 glows / 0 slots** → 6 city tiles (all shared) = **138 instanced meshes / 29,890 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is the elevated tour/expressway crossing over a dense block: frontage buildings, barriers, gantries, signs and street furniture.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.35 … 79.28 m**.
- 238 cells answer on the −0.35 m ground pavement, 19 on the tour deck (4.05 … 6.65 m), 6 on the expressway deck (17.34 … 19.00 m) and 26 on building roofs (25.07 … 79.28 m). No missing ground tile, no z-fighting, no visible hole in any of the 10 survey stills, the 8 sightline/edge stills or the plan-base plate.

## 3 · Visual quality

- 10 survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`, `road-6-12669`, `road-2-772`, `street-forward/back/left/right`), `views/sight-1/2/3/4.jpg` and `views/edge-n/s/w/e.jpg` reviewed.
- The two elevated carriageways read correctly: the tour deck at 4–7 m and the expressway at 17–18 m, both with continuous shoulder rails, clean asphalt, lane markings and expansion joints, crossing over a dense block of lit frontage, signage and towers. `road-2-772` and `road-6-12669` show the decks from on top; `street-forward/back` show the tour deck through the street canyon; `views/sight-1/2/3/4.jpg` show the underside of the deck crossing the street with piers and the lit city beyond. No clipping, floating prop, prop in a carriageway or building intersecting a deck.
- The ground below is the −0.35 m pavement between the frontage and the elevated roads; it is the normal city-block surface, not a bare plain. The `top`/`clay`/`plan` plates show the block, the crossing decks and the surrounding frontage fully formed; placement audit 0 intrusions.
- The sightline audit from **347 road stations** (range 0–299.4 m) to the 36-point, 24 m-inset floor grid finds **7 visible / 7 clear**. All seven clear points are the open ground/street surface under and beyond the tour deck, seen from the district-link road 8 at s 336–384 (x 1216–1226, z −649 … −696); the matching stills show the street canyon and the deck underside, not a bare interior surface. No other visual defect found.
- The four eye-height edge stills show the deck barrier and the surrounding frontage/skyline; the `plan-base` plate confirms the block layout. The 11 glows are the deck/street lights; no missing or floating fixture.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | H09 | G09 (west) | H10 (south) |
| --- | --- | --- | --- |
| top | **401 / 337,128** | 473 / 370,050 | 351 / 393,710 |
| overview | **445 / 402,164** | 500 / 451,776 | 462 / 440,280 |

- H09's own stills: top 401 / 337,128, clay 399 / 336,376, plan 401 / 337,128, overview 445 / 402,164, road-6 675 / 531,474, road-2 381 / 344,354, street 306–685 / 299,412–535,866. The counts are in line with the accepted highway/backdrop neighbours and the sector adds no source change in this pass, so they are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting H09 adds no source change; the map is static, so every previously accepted baseline row is byte-identical and all deltas are inside the ±5% gate. The stitch plates are fixed whole-map poses and remain 2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); H09 lies at the north edge of the top plate and is outside the fixed frame, so the plate counts do not change.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The expressway and tour are part of the shared road renderer and add no per-sector draw buckets.

## Changes in this pass

- `src/`: no changes. H09 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs H09` → 10 stills + `survey.json`/`survey.md`; `void-probe.cjs H09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs H09` → 347 stations / 36 targets / 7 visible / 7 clear, `views/sightline.json` + 4 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added H09 and left the 27 existing baseline entries **byte-identical** (28 total); `REGRESSION_MODE=compare` → **overall PASS**, H09 row 401 / 337,128 top, 445 / 402,164 overview, 1,034 / 86 / 11 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 28-sector probe measures **44 seams · 6,820/6,820 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seams are `x@1280 G09/H09` (155/155, −0.35 … 87.6) and `z@−640 H09/H10` (155/155, −0.38 … 78.54); H09's other edges face the still-unbuilt H08, G08 and I09, so they are not seams yet.
