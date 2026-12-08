# H10 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- **0 roads in-sector**, so no drive stations, terminal gates or junctions: the Midnight Circuit runs along the south edge at z ≈ −319.7, outside the sector. All 943 placements are off the carriageway.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **943 instances / 86 solids (5 crossing) / 51 glows / 0 slots** → 7 city tiles (5 shared) = **121 instanced meshes / 36,224 triangles**; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 93.29 m**. All 289 answers are `MeshStandardMaterial`.
- The fill roofs the old bare plain: 30 back blocks in a 5 × 6 grid (x 1286 … 1594, z −630 … −384) plus 2 south-east corner lots (z −367 … −333). Every downward ray answers on a roof, a facade cap, or the base apron. The remaining exposed strips are the 10 m north edge (H09, unbuilt), the 8 m east edge (I10, unbuilt), the 4 m west alley (G10 frontage), and the 13 m coarse-ground service yard behind the south-east corner — all covered, textured ground at −0.35/−0.38 m, none driveable.
- The south frontage row (z ≈ −340 … −358, x ≈ 1288 … 1450) is untouched and still separates the circuit from the new grid. No missing ground tile, no z-fighting, no visible hole in any of the four plates or four edge stills.

## 3 · Visual quality

- 4 survey stills (`top`, `clay`, `plan`, `overview`) plus `views/edge-n/s/w/e.jpg` reviewed.
- **Gate-3 repair:** the original interior was a 320 × 320 m bare-floor plain behind a single frontage row — a black rectangle from `overview`, not an E11-style sealed backdrop. It now carries **32 lots** in stepped rows, **22–88 m** tall, with 4–12 m service alleys, 5.4–7.1 m ground bands, parapets, roof plant and warm window spill. Twelve service-alley clusters (vending, crates, bin store, cold light) break up the lanes.
- The lot table was planned against the existing solids and then re-validated live: **32/32 lots and 12/12 clusters build**, every lot passes the four-axis separating test with a 1.1 m pad. The main grid's south face is at z −384, **26 m clear** of the frontage's north face (z ≈ −358) and **64 m clear** of the circuit centreline (z ≈ −319.7); the two south-east lots sit east of the frontage, 13 m north of the H11 seam. No base floats, no prop intrudes on a wheel line.
- The fill is a **backdrop variant** of the accepted G10/G09 back-block language: the base band uses the facade skin and per-lot blade signs, posters, masts and office corner frames are skipped, because this row is read over the frontage at 30–300 m and the shared G10/H10 180 m cell must stay inside the neighbour budget. Massing, lit window bands, ground spill and roof plant are unchanged, so it reads as accumulated Tokyo back-lot massing rather than one extruded slab.
- Sightline audit from **352 road stations** to the 36-point, 24 m-inset floor grid: **0 visible / 0 clear**, 7,421 blockers (12,670 instanced + 2 road-shoulder hits). The new blocks close every sightline into the interior floor; no bare plain is visible from any road.
- The four eye-height edge stills show the Hoshino / Tsukikage frontage on the south, the G10 frontage on the west, and a lit service entry at the south-east corner; no blank facade, floating prop or prop in a carriageway. The `top`/`clay`/`plan` plates show the sector fully built out with a legible alley network.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | H10 | G10 (west) | H11 (south) |
| --- | --- | --- | --- |
| top | **351 / 393,710** | 531 / 456,056 | 420 / 408,452 |
| overview | **462 / 440,280** | 657 / 515,854 | 501 / 495,506 |

- Against its own pre-fill survey the fill costs **+23 draws / +2.0% triangles** at `top` (328 / 386,018 → 351 / 393,710) and **+23 / +1.8%** at `overview` (439 / 432,588 → 462 / 440,280). The added massing is 521 instances, 56 solids and 44 glows (32 lots plus 12 multi-prop alley clusters); the shared city tiles grow by 24 meshes / 7,708 triangles (97 / 28,516 → 121 / 36,224).
- Neighbour impact after the final backdrop pass: G10 `top` 507 → 531 draws (**+4.7%**), 441,632 → 456,056 tris (+3.3%); `overview` 643 → 657 (+2.2%), 508,570 → 515,854 (+1.4%). H11 `top` 410 → 420 (+2.4%), 401,668 → 408,452 (+1.7%); `overview` 487 → 501 (+2.9%), 490,646 → 495,506 (+1.0%). The worst delta is **+4.7%**, inside the ±5% gate. G10 content is unchanged (4,233 / 258 / 107); H11 content is unchanged (2,534 / 193 / 48).
- No renderer-level optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. The backdrop flag only trims per-lot dressing on the new fill.

## Changes in this pass

- `src/render/TokyoCity.js`: added the H10 `fillLotGroup()` group — a 30-lot 5 × 6 main grid and 2 south-east corner lots, 12 service-alley clusters — and threaded an optional `backdrop` flag through `fillLotGroup()` → `backBlock()`. Backdrop lots reuse the facade skin for the base band and skip per-lot blade signs, posters, masts and office corner frames; all existing 7-element lot tables keep the original behaviour.
- Harness: `node artifacts/tokyo/sector-survey.cjs H10` → 4 stills + `survey.json`/`survey.md`; `void-probe.cjs H10` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs H10` → 352 stations / 36 targets / 0 visible / 0 clear, `views/sightline.json` + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214; the temporary planner, lot-check and tile-probe scripts were deleted.
- Regression: `REGRESSION_MODE=accept` added H10 and left the 21 existing baseline entries **byte-identical** (22 total); `REGRESSION_MODE=compare` → **overall PASS**, H10 row 351 / 393,710 top, 462 / 440,280 overview, 943 / 86 / 51 content, 19/19 aprons, 9,037/9,037. G10 re-surveyed: +4.7% / +3.3% top, +2.2% / +1.4% overview, content unchanged. H11 re-surveyed: +2.4% / +1.7% top, +2.9% / +1.0% overview, content unchanged.
- Stitch: the 22-sector probe measures **33 seams · 5,115/5,115 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The two new seams are `x@1280 G10/H10` (155/155, −0.35 … 89.16) and `z@−320 H10/H11` (155/155, −0.38 … 76.71). H10's other two edges face the still-unbuilt H09 and I10, so they are not seams yet.
