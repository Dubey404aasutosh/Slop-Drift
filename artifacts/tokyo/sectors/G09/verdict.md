# G09 — akihabara / core — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 4 roads / **545 stations in-sector**: 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 junction overlaps** (no junction in-sector) · **0.00 m max sink** · 0 off-road samples. No terminal road ends; 4 parking slots probed, 0 blocked (max ground gap 0.00 m).
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **8,981/8,981** indexed solids present in their collision bucket, 8,702 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,981`.
- Content: **3,347 instances / 218 solids (21 crossing) / 75 glows / 4 slots** → 10 city tiles (9 shared) = **257 instanced meshes / 91,984 triangles**; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.35 … 111.3 m**.
- The core is no longer an open floor: 18 new back blocks (6 on the north strip beyond the expressway, 12 in the central block between the expressway and the tour) plus 9 service-alley clusters roof the old bare plain. Every downward ray answers on a roof, a facade cap, or the base apron. No missing ground tile, no z-fighting, no visible hole in any of the 22 plates.

## 3 · Visual quality

- 13 survey stills (plus the unlabelled `plan-base`) and `views/sight-1/2/3/4.jpg` + `views/edge-n/s/w/e.jpg` reviewed.
- **Gate-3 repair:** the original interior was a huge exposed base-floor plain with only scattered roofs — the same failure as pre-fill G10, at larger scale. It now carries **18 back blocks** (6 on the north strip, 12 in the central block) in stepped rows, **20–76 m** tall, with 4–11 m service alleys, 5.4–7.1 m glazed/retail ground bands, parapets and roof plant, blade signs and posters, and warm entrance spill. Nine service-alley clusters (crates, vending, bin store, cold light) break up the lanes. Heights, skins, signs and roof plant vary per lot, so the block reads as accumulated Tokyo back-lot massing rather than one extruded slab.
- The old 8-lot central table built only 3 lots; the other 5 failed the live clearance checks. The replacement **12-lot stepped grid** was planned against the original city only, then every lot was re-validated live with `clearsRoads(h)`, `basinClear` and `backBlockClear` (1.1 m pad, four-axis separating test vs oriented solids). **18/18 lots and 9/9 clusters build.** No new geometry sits in a carriageway, no base floats, and no prop intrudes on a wheel line.
- The pocket at (1000, −670) stays open by design: probes show it is enclosed on three sides by existing 27.3 / 34.2 / 63.8 m frontage, so it is a sealed backlot on the covered apron, not a reachable void.
- Sightline audit from **490 road stations** to the 36-point, 24 m-inset floor grid: **4 visible / 3 clear**. The two perimeter rays at (984, −664) from road 0 @ s 1680 and (1256, −664) from road 8 @ s 384 are 30 m rays through narrow service gaps in the circuit and District-link frontage onto the covered −0.35 m backlot apron; the one real open ray is (984, −772.8) from road 0 @ s 1600, 29 m through the same kind of gap. None is driveable, all are covered by the void grid, and the stills show continuous frontage with only narrow service gaps, not a bare plain (the accepted E11 backdrop treatment). The fourth point (1092.8, −827.2) is solid-blocked.
- The four eye-height edge stills show continuous frontage on every side: shopfronts, signage, utility dressing and street trees. No blank facade, floating prop, or prop in a carriageway. The `top`/`clay`/`plan` plates show the core fully built out with a legible alley network; no bare plain is visible from any road.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | G09 | G10 (south) |
| --- | --- | --- |
| top | **473 / 370,050** | 507 / 441,632 |
| overview | **500 / 451,776** | 643 / 508,570 |

- Against its own pre-fill survey the fill costs **+13 draws / +1.4% triangles** at `top` (460 / 365,070 → 473 / 370,050), **+15 / +1.1%** at `overview` (485 / 446,772 → 500 / 451,776), **+9 / +1.0%** at `street-back` (586 / 528,612 → 595 / 533,952), **+8 / +0.9%** at `street-right` (563 / 512,086 → 571 / 516,946), **+2 / +0.6%** at `road-6` (587 / 541,108 → 589 / 544,384), and ≤ +1 draw / +0.3% at `road-0` and the Electric Town stop. The added massing is 362 instances, 36 solids and 27 glows (18 buildings + 9 alley clusters); the shared city tiles grow by 13 meshes / 4,980 triangles.
- Neighbour impact: G10 was re-surveyed after the fill — `top` 507 → 509 draws (+0.4%), 441,632 → 448,412 tris (+1.5%); `overview` 643 → 648 (+0.8%), 508,570 → 512,398 (+0.8%). Content is unchanged (4,233 / 258 / 107). The worst delta is **+1.5%**, inside the ±5% gate.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged.

## Changes in this pass

- `src/render/TokyoCity.js`: the G09 `fillLotGroup()` table replaced the 8-lot central band with a 12-lot stepped grid and 9 service-alley clusters; the 6 north-strip lots are unchanged. `fillBackBlocks()`, `backBlockClear()`, `backBlock()` and `fillLotGroup()` are the G10 additions, unchanged.
- Harness: `node artifacts/tokyo/sector-survey.cjs G09` → 13 stills + `survey.json`/`survey.md`; `void-probe.cjs G09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs G09` → 490 stations / 36 targets / 4 visible / 3 clear, `views/sightline.json` + 4 sight + 4 edge stills; `solid-probe.cjs` → 8,981/8,981 and 214/214; the temporary planner and occupancy scripts were deleted.
- Regression: `REGRESSION_MODE=accept` added G09 and left the 20 existing baseline entries **byte-identical** (21 total); `REGRESSION_MODE=compare` → **overall PASS**, G09 row 473 → 473 / 370,050 → 370,050 top, 500 → 500 / 451,776 → 451,776 overview, 3,347 / 218 / 75 content, 19/19 aprons, 8,981/8,981. G10 re-surveyed: +0.4% / +1.5% top, +0.8% / +0.8% overview, content unchanged.
- Stitch: the 21-sector probe measures **31 seams · 4,805/4,805 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The one new seam is `z@−640 G09/G10` (155/155, −0.35 … 105.43); G09's other three edges face the still-unbuilt F09, H09 and G08, so they are not seams yet.
