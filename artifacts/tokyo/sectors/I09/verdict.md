# I09 — tour / tour — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road / **162 stations in-sector**: Grand Tokyo Tour (162 stations, elevated y 6.87 … 10.88): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edge: road 6, 81 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **810 instances / 53 solids (8 crossing) / 8 glows / 0 slots** → 9 city tiles (6 shared) = **144 instanced meshes / 25,316 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is the tour deck climbing through the east end of the dense block: a continuous signage canyon on both sides, with the deck rails, gantries and expansion joints over the street grid.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 99.67 m**.
- 234 cells answer on the −0.35 m ground pavement, 16 on the −0.38 m base city floor, 15 on the tour deck (7.11 … 9.99 m), 3 on the deck crown (10.21 … 10.67 m) and 21 on building roofs (26.30 … 99.67 m). No missing ground tile, no z-fighting, no visible hole in any of the 9 survey stills, the 4 edge stills or the plan-base plate.

## 3 · Visual quality

- 9 survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`, `road-6-12345`, `street-forward/back/left/right`) and `views/edge-n/s/e/w.jpg` reviewed.
- The tour deck reads correctly at 7–11 m: continuous shoulder rails, clean matte asphalt, lane markings and expansion joints, passing through the closest, densest signage canyon in the accepted set. `road-6-12345`, `street-forward` and `street-back` are full signage walls on both sides — the strongest frontage views so far. `edge-e`/`edge-s` show the deck and skyline. No clipping, floating prop, prop in a carriageway or building intersecting the deck.
- The top/plan plates show the tour deck diagonal with its frontage row; the open grey is the −0.35 m ground pavement (234 ground cells), not a void. `overview` shows the corridor climbing through the tower field; placement audit 0 intrusions.
- The sightline audit from **219 road stations** (range 0–300 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Continuous frontage encloses the deck; no road station sees a bare surface. No other visual defect found.
- The 8 glows are the deck/street lights; no missing or floating fixture.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | I09 | H09 (west) |
| --- | --- | --- |
| top | **273 / 269,102** | 401 / 337,128 |
| overview | **402 / 381,874** | 445 / 402,164 |

- I09's own stills: top 273 / 269,102, clay 271 / 268,350, plan 273 / 269,102, overview 402 / 381,874, road-6 510 / 467,344, street 209–508 / 264,434–470,094. The counts sit inside the accepted tour group band and the sector adds no source change in this pass, so they are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting I09 adds no source change; the map is static, so every previously accepted baseline row is byte-identical and all deltas are inside the ±5% gate. The stitch plates are fixed whole-map poses and remain 2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); I09 lies outside the fixed frames, so the plate counts do not change.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The tour is part of the shared road renderer and adds no per-sector draw buckets.

## Changes in this pass

- `src/`: no changes. I09 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs I09` → 9 stills + `survey.json`/`survey.md`; `void-probe.cjs I09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs I09` → 219 stations / 36 targets / 0 visible / 0 clear, `views/sightline.json` + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added I09 and left the 31 existing baseline entries **byte-identical** (32 total); `REGRESSION_MODE=compare` → **overall PASS**, I09 row 273 / 269,102 top, 402 / 381,874 overview, 810 / 53 / 8 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 32-sector probe measures **49 seams · 7,595/7,595 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seams are `x@1600 H09/I09` (155/155, −0.35 … 82.32) and `z@−960 I08/I09` (155/155, −0.38 … −0.35); I09's other edges face the still-unbuilt I10 and J09, so they are not seams yet.
