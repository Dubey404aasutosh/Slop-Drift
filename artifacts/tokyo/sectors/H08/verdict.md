# H08 — expressway / highway — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads / **268 stations in-sector**: District link (162 stations, elevated y 2.66 … 3.97) and Metropolitan Expressway (106 stations, elevated y 18.09 … 19.00): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edges: road 8, 81 raised stations, asphalt edge 6 m, shoulder rail at 7.05 m, 0 entrance openings, 0 gaps; road 2, 53 raised stations, asphalt edge 8.5 m, shoulder rail at 9.55 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **1,170 instances / 84 solids (17 crossing) / 12 glows / 0 slots** → 6 city tiles (all shared) = **144 instanced meshes / 34,016 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is the expressway/district-link corridor over a dense block: frontage buildings, barriers, gantries, signs, street furniture and the large flat-roofed port/warehouse structure on the east side.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 94.61 m**.
- 210 cells answer on the −0.35 m ground pavement, 27 on the −0.38 m base city floor, 13 on the district-link deck (2.95 … 4.24 m), 11 on the expressway deck (18.38 … 20.36 m) and 28 on building/warehouse roofs (25.52 … 94.61 m). The large dark L-shaped plate in the top/plan view is the flat roof of the east-side warehouse structure at 25.52 m, not a hole or an exposed plain. No missing ground tile, no z-fighting, no visible hole in any of the 10 survey stills or the 4 edge stills.

## 3 · Visual quality

- 10 survey stills (`top`, `clay`, `plan`, `overview`, `road-8-816`, `road-2-943`, `street-forward/back/left/right`) and `views/edge-n/s/w/e.jpg` + `views/sight-1.jpg` reviewed.
- The two elevated carriageways read correctly: the district link at 3–4 m and the expressway at 18–19 m, both with continuous shoulder rails, clean asphalt, lane markings and expansion joints, passing through dense lit frontage and signage. `road-2-943` and `road-8-816` show the decks from on top; `street-back` shows the district link through the canyon; `views/sight-1.jpg` shows the expressway deck barrier with the city skyline beyond. No clipping, floating prop, prop in a carriageway or building intersecting a deck.
- The large east-side warehouse/port roof reads as a solid flat roof from the top, clay and plan plates; it is a built structure, not a void. The ground between the frontage and the elevated roads is the −0.35 m pavement with normal city-block detail. The `top`/`clay`/`plan` plates show the block, the crossing corridors and the surrounding frontage fully formed; placement audit 0 intrusions.
- The sightline audit from **440 road stations** (range 0–299.8 m) to the 36-point, 24 m-inset floor grid finds **1 visible / 1 clear**. The single clear point is the open ground/skyline beside the expressway deck, seen from the deck station at (1456.03, 18.49, −982.03); the matching still shows the deck barrier and the lit city beyond, not a bare interior surface. No other visual defect found.
- The four eye-height edge stills show the deck barriers and the surrounding frontage/skyline; the 12 glows are the deck/street lights; no missing or floating fixture.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | H08 | H09 (south) |
| --- | --- | --- |
| top | **351 / 328,462** | 401 / 337,128 |
| overview | **369 / 368,982** | 445 / 402,164 |

- H08's own stills: top 351 / 328,462, clay 349 / 327,710, plan 351 / 328,462, overview 369 / 368,982, road-8 316 / 311,448, road-2 357 / 321,846, street 277–647 / 311,700–526,432. The counts are in line with the accepted highway neighbours and the sector adds no source change in this pass, so they are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting H08 adds no source change; the map is static, so every previously accepted baseline row is byte-identical and all deltas are inside the ±5% gate. The stitch plates are fixed whole-map poses and remain 2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); H08 lies north of the top pose's fixed frame, so the plate counts do not change.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The expressway and district link are part of the shared road renderer and add no per-sector draw buckets.

## Changes in this pass

- `src/`: no changes. H08 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs H08` → 10 stills + `survey.json`/`survey.md`; `void-probe.cjs H08` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs H08` → 440 stations / 36 targets / 1 visible / 1 clear, `views/sightline.json` + 1 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added H08 and left the 28 existing baseline entries **byte-identical** (29 total); `REGRESSION_MODE=compare` → **overall PASS**, H08 row 351 / 328,462 top, 369 / 368,982 overview, 1,170 / 84 / 12 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 29-sector probe measures **45 seams · 6,975/6,975 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seam is `z@−960 H08/H09` (155/155, −0.35 … 68.48); H08's other edges face the still-unbuilt G08, I08 and H07, so they are not seams yet.
