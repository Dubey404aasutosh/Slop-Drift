# H12 — Grand Tokyo Tour × Tokyo Midnight Circuit × Tokyo Bay Run / port — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 477 stations probed on 3 roads, each at the centreline **and both wheel lines** (half-width − 1.1 m): 177 on the Grand Tokyo Tour (356.94 m, s 14048.8–14402.1), 158 on the Tokyo Midnight Circuit (319.51 m, s 2794.8–3110.8) and 142 on the Tokyo Bay Run (288.96 m across its two in-sector spans, s 1.7–168.3 and s 3881.1–3996.7), all flat y 0.
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 33 same-height `owner` overlaps, **0 height mismatches**: 9 on the tour at the circuit merge (s 14259–14273) and 24 on the Bay Run at its circuit mouth (s 2–48). These are the same benign mouth overlaps accepted in F10, not a crossing defect. The circuit × Bay Run junction is recorded at (1465.02, 209) with sA 3002 / sB 3996.5.
- 14 parking slots probed across the sector (station range 55.0–3927.0 m), all with a ground gap of 0.00 m, 0 blocked. No terminal road ends: all three roads continue into neighbouring sectors.
- 0 skipped/malformed meshes. FR-003 probe: **8,923/8,923** solids present in their collision bucket, 8,644 answer as themselves, 279 masked by a neighbour, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,923`; 19/19 corner aprons.
- Content: 3,403 instances / 215 solids (20 crossing) / 70 glows → 6 city tiles (5 shared) = 119 instanced meshes / 54,032 triangles; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; top surfaces span −1.37 … 101.41 m.
- Composition: 239 `MeshStandardMaterial` cells + 50 `MeshBasicMaterial` cells. The **42 water cells at −1.37 m** are the bay itself (x 1492.9–1581.0, z 142.4–301.0); they are 1.37 m below the quay and are a legitimate surface, not a sink. Ground also includes 14 base-floor cells at −0.38 m, 118 coarse-ground cells at −0.35 m, 34 asphalt at 0, 22 sidewalk at 0.16 m, 7 at 0.77 m, plus 3 at −0.23 m, 1 at −0.01 m, 5 at 0.03 m, 3 at 0.05 m and 1 at 1.09 m. Built surfaces run from 5.10 m to 101.41 m.
- The 14 base-floor cells are the quay/backdrop ground at −0.38 m (x 1510.5–1581.0, z 107.1–124.8 north of the Bay Run, and x 1404.8–1422.4, z 248.1–301.0 west of the bay). They are 0.03 m below the coarse-ground apron and read as continuous dark ground in the stills, not holes.
- The bay frontage is continuous: the Bay Run carries a guardrail on the water side, the circuit has the city on one side and the bay on the other, and the tour approaches the junction through the neon canyon. The open port apron north of the Bay Run is a lit quay with the skyline beyond, not a blank plane; the water and the quay both answer the void rays.
- No missing ground tile, no z-fighting at the junction, and no visible hole in any of the 13 plates.

## 3 · Visual quality

- 12 stills reviewed: `top`, `plan`, `clay`, `overview`, `road-6-14225`, `road-0-2953`, `road-3-85`, `road-3-3939`, `street-forward`, `street-back`, `street-left`, `street-right` (plus `plan-base`).
- The waterfront reads as a working port at night: the Bay Run's east span curves along the bay behind a white guardrail, the circuit runs as a lit boulevard with the city on the inland side, and the tour meets the junction through the Hoshino/Aozora/Yako frontage. The Phase 2 night treatment keeps brick and tile dark while windows and signage carry the colour; asphalt stays deliberately matte.
- The junction crop shows the three roads meeting at grade with continuous asphalt and no doubled paint or z-fighting. The 33 same-height overlaps are visually seamless. The tour's merge into the circuit and the Bay Run's mouth both read as normal at-grade forks.
- The port apron north of the Bay Run is open by design; it is lit by the road and carries the skyline beyond, so it reads as quay/backdrop rather than a hole. The bay is dark with the city reflected on it, matching the accepted H13 waterfront.
- No floating props, props in the carriageway, blank frontage or visual structural placement errors: 0 obstacle hits, 0 barrier intrusions, 0 off-road samples. The placement registry is unchanged at 1,163 footprints / 214 declared colliders.
- No other visual defect found in the thirteen plates.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | H12 | G12 | G13 | H13 | F10 | F11 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **341 / 351,588** | 371 / 376,044 | 474 / 394,364 | 280 / 323,214 | 472 / 431,588 | 338 / 374,544 |
| overview | **544 / 540,864** | 469 / 522,296 | 606 / 550,314 | 534 / 540,984 | 500 / 467,946 | 352 / 430,098 |

- `top` is the second-lightest of the group by draws (341; only H13's 280 is lower) and by triangles (351,588; only H13's 323,214 and F11's 374,544 are lower). The sector carries three roads and the bay, so its city batch is 6 tiles / 119 meshes / 54,032 triangles — well below F10's 230 / 112,478.
- `overview` draws are the second-highest of the six (544, after G13's 606) and 1.9% above H13's 534; its triangles (540,864) are 120 below H13's 540,984 and 1.7% below G13's 550,314. The overview camera sees the whole bay and surrounding skyline, not just H12 content.
- Street poses: forward 297 / 341,774 · back 538 / 541,156 · left 211 / 306,946 · right 499 / 478,952. The heaviest is `back` at 538 / 541,156 — 0.7% above H13's 534 / 540,984, 19% below F10's 640-call back, and 4.7% above F13's 516,800 triangles. The light `left` pose (211 / 306,946) is the open waterfront view. All within the accepted range.
- Pose cost is dominated by the shared road renderer (444 meshes / 433,290 triangles), the same whole-map cost carried by every accepted sector. No sector-specific optimisation was added or removed.

## Changes in this pass

- None. H12 passes as built; no `src/` change was needed.
- Harness: `node artifacts/tokyo/sector-survey.cjs H12` → 12 stills + `survey.json` + `survey.md`; `node artifacts/tokyo/void-probe.cjs H12` → 289/289, 0 voids, 0 sinks; `node artifacts/tokyo/solid-probe.cjs` unchanged at 8,923/8,923, 214/214, PASS.
