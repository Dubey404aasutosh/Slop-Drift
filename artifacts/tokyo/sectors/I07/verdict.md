# I07 — tour / tour — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road / **158 stations in-sector**: Grand Tokyo Tour (158 stations, elevated y 14.70 … 16.85): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edge: road 6, 79 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **798 instances / 53 solids (12 crossing) / 7 glows / 0 slots** → 6 city tiles (5 shared) = **93 instanced meshes / 15,890 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is the tour deck running along the northern edge of the built block at 15–17 m, frontage on both sides, with the port apron opening behind the north frontage row.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 108.58 m**.
- 153 cells answer on the −0.35 m ground pavement, 102 on the −0.38 m **Tokyo city floor** (the port apron north of the frontage row), 2 on a 4.24 m low deck, 17 on the tour deck (14.83 … 16.74 m) and 15 on building roofs (33.90 … 108.58 m). No missing ground tile, no z-fighting, no visible hole in any of the 9 survey stills, the 4 sight stills or the 4 edge stills.
- The 102 base-floor cells are a single contiguous apron at the map's northern edge, not a per-sector hole. It is the designed `Tokyo city floor` (#232830) backdrop behind the unbroken north frontage — the same accepted outer-edge surface as H08's warehouse plate and the C08/C09 exposed-floor backdrops. From the I07 deck it is completely hidden (0 clear sightlines, below); the overview reads it as the dark port/shore plane in front of the far-shore skyline.

## 3 · Visual quality

- 9 survey stills (`top`, `clay`, `plan`, `plan-base`, `overview`, `road-6-10014`, `street-forward/back/left/right`) and `views/edge-n/s/e/w.jpg` + `views/sight-1/2/3/4.jpg` reviewed.
- The tour deck reads correctly at 15–17 m: continuous shoulder rails, clean matte asphalt, lane markings and expansion joints, with dense lit frontage on both sides. `road-6-10014`, `street-forward` and `street-back` show a full signage canyon at deck level; `edge-n`/`edge-s` show the deck and parapet. No clipping, floating prop, prop in a carriageway or building intersecting the deck.
- The `top`/`plan` plates show the deck with its frontage rows and the dark apron to the north; the `overview` reads the apron as the dark plane in front of the far-shore skyline — a deliberate edge-of-map backdrop, not a hole. Placement audit 0 intrusions.
- The sightline audit from **326 road stations** (range 0–297.7 m) to the 36-point, 24 m-inset floor grid finds **23 visible / 23 clear** — all of them the same apron, and all from a single station **outside** the sector: road 6 at (2153.28, 23.66, −1453.73), 233 m east in J07, looking west over I07's north frontage onto the base floor. **No I07 road station sees the apron (0 clear)**; the five `sight-*.jpg` stills from that J07 deck show the deck parapet, the dark apron and the lit far-shore skyline, consistent with the accepted edge-of-map backdrop policy. When J07 is accepted, its west frontage and this same view must be re-checked; if J07's final content does not close it, the apron treatment is the follow-up.
- The 7 glows are the deck/street lights; no missing or floating fixture.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | I07 | H07 (west) |
| --- | --- | --- |
| top | **301 / 288,846** | 265 / 271,170 |
| overview | **298 / 320,040** | 283 / 292,482 |

- I07's own stills: top 301 / 288,846, clay 299 / 288,094, plan 301 / 288,846, overview 298 / 320,040, road-6 283 / 278,664, street 186–459 / 261,292–428,714. The counts sit inside the accepted tour group band and the sector adds no source change in this pass, so they are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting I07 adds no source change; the map is static, so every previously accepted baseline row is byte-identical and all deltas are inside the ±5% gate. The stitch plates are fixed whole-map poses and remain 2,405 / 1,296,892 (top) and 3,743 / 1,807,468 (overview); I07 lies outside the fixed frames, so the plate counts do not change.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The tour is part of the shared road renderer and adds no per-sector draw buckets.

## Changes in this pass

- `src/`: no changes. I07 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, collision, placement or performance defect. The only open item is the J07-side view of the port apron, recorded above as a future integration check.
- Harness: `node artifacts/tokyo/sector-survey.cjs I07` → 9 stills + `survey.json`/`survey.md`; `void-probe.cjs I07` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs I07` → 326 stations / 36 targets / 23 visible / 23 clear, `views/sightline.json` + 4 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added I07 and left the 32 existing baseline entries **byte-identical** (33 total); `REGRESSION_MODE=compare` → **overall PASS**, I07 row 301 / 288,846 top, 298 / 320,040 overview, 798 / 53 / 7 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 33-sector probe measures **51 seams · 7,905/7,905 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seams are `x@1600 H07/I07` (155/155, −0.38 … 62.09) and `z@−1280 I07/I08` (155/155, −0.35 … −0.35); I07's other edges face the still-unbuilt I06 backdrop and J07, so they are not seams yet.
