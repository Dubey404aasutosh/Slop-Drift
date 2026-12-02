# G10 — akihabara / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 3 roads / **350 stations in-sector**: 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **5 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No terminal road ends; 10 parking slots probed, 0 blocked (max ground gap 0.00 m).
- The five overlaps are junction-mouth ownership, not conflicts: road 8 s 2 is owned by road 0, and road 6 s 13,156–13,162 is owned by road 0. Both roads are at grade there (road 6 y 0.00–0.02, road 8 y 0.01), and the survey records **0 surface mismatches** and **0 height mismatches**.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **8,945/8,945** indexed solids present in their collision bucket, 8,666 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,945`.
- Content: **4,233 instances / 258 solids (23 crossing) / 107 glows / 10 slots** → 13 city tiles (10 shared) = **313 instanced meshes / 150,698 triangles**; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.35 … 108.86 m**.
- The core is no longer an open floor: 14 new back blocks roof the old 150 × 250 m hole, and every downward ray now answers on a roof, a facade cap, or the base apron. No missing ground tile, no z-fighting, no visible hole in any of the eleven survey plates or the five fill views.

## 3 · Visual quality

- 11 survey stills (`top`, `plan`, `clay`, `overview`, four road/street poses, landmark) plus `views/sight-1.jpg`, `views/edge-n/s/w/e.jpg`, `views/lot-aerial/oblique/eye/west.jpg` reviewed.
- **Gate-3 repair:** the original interior was a bare-floor plain visible from the circuit. It now carries 14 fixed back-block buildings in four rows (22–88 m tall), 4–17 m service alleys, 5.4–7.1 m glazed/retail ground bands, parapets and roof plant, blade signs and posters, and warm entrance spill. Four service-alley clusters (crates, vending, bin store, cold light) break up the lanes. Heights, skins, signs and roof plant vary per lot, so the block reads as accumulated Tokyo back-lot massing rather than one extruded slab.
- Every lot was checked at build time against the live road corridors, the bay basin and every existing collider. Two lots that initially clipped rotated rear towers — (1054.3, −629.5) and (1126.8, −375.4) — were moved to (1042, −602) and (1102, −410) rather than deleting the towers. No new geometry sits in a carriageway, no base floats, and no prop intrudes on a wheel line.
- Sightline audit from **544 road stations** within 300 m to the 36-point, 24 m-inset floor grid: **3 points answer an unoccluded visual ray**, the wheel-height solid march stops **2**, leaving **1** point open both visually and physically. That point is at (1256.0, −398.4), seen from road 6 @ s 12,592 at (1515.62, −764.18) in the **still-unbuilt H09**, 448 m away; the ray crosses H09's open ground and lands on G10's **−0.35 m base apron behind the District-link frontage**, not on a hole. The still (`views/sight-1.jpg`) reads as frontage and road at that distance, the cell is covered by the void grid, and the strip is not driveable. This is the same exposed-backdrop treatment accepted at E11, F11, F12, G11, G12, H11 and H12; the ray closes when H09 is built.
- The four edge stills show continuous frontage at eye height on every side: shopfronts, signage, utility dressing and street trees. No blank facade, floating prop, or prop in a carriageway. The `top`/`clay` plates show the core fully built out with a legible alley network; the 20 m service lane behind the District-link frontage is a back-of-block lane, not an open plain.
- No other visual defect found in the sixteen plates.

## 4 · Performance

Fixed-pose comparison against accepted neighbours at identical survey settings:

| View | G10 | F10 | G11 | H11 |
| --- | --- | --- | --- | --- |
| top | **507 / 441,632** | 472 / 431,588 | 481 / 433,732 | 410 / 401,668 |
| overview | **643 / 508,570** | 500 / 467,946 | 466 / 496,770 | 487 / 490,646 |

- G10's local poses are the most expensive of the four because the frame holds three roads, the Electric Town landmark and a continuous four-sided frontage; the cost is whole-map content in view, not sector-specific waste. Every added building is instanced into the existing city batches.
- Against its own pre-fill survey the fill costs only **+5 draws / +1.0% triangles** at `top` (502/437,256 → 507/441,632), **+5 / +0.9%** at `overview` (638/504,194 → 643/508,570), **+6 / +3.1%** at the landmark (548/505,338 → 554/521,194) and **+4 / +1.0%** at `street-left` (589/555,136 → 593/560,688). The added massing is 296 instances and 22 solids for 14 buildings plus 4 alley clusters.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged.

## Changes in this pass

- `src/render/TokyoCity.js`: added `fillBackBlocks()`, `backBlockClear()` and `backBlock()`, called after `buildStreets()` and before the kit is flushed. The 14 lots are fixed because G10 is a one-off superblock; every lot is still validated live against `clearsRoads`, `basinClear` and the existing solids, so a future change can only remove a lot, never push one into a road. Each lot adds a full collider, a roof cap, roof plant, a stair head or mast, a lit crown on tall towers, an alley blade sign and one entrance glow; the four alley clusters add crates, vending and a bin store with colliders.
- Two lots were repositioned after the live check rejected the original footprints against rotated rear towers: (1042, −605) → (1042, −602), and (1102, −405, 44 × 32) → (1102, −410, 44 × 30). The towers are preserved; the final build has **14/14** new lots standing.
- Harness: `node artifacts/tokyo/sector-survey.cjs G10` → 11 stills + `survey.json`/`survey.md`; `void-probe.cjs G10` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs G10` → 544 stations / 36 targets / 1 open, `views/sightline.json` + 5 stills; `solid-probe.cjs` → 8,945/8,945 and 214/214; the temporary occupancy and close-up harnesses were deleted.
- Regression: `REGRESSION_MODE=accept` added G10 and left the 19 existing baseline entries **byte-identical** (20 total); `REGRESSION_MODE=compare` → **overall PASS**, G10 row 507 → 507 / 441,632 → 441,632 top, 643 → 643 / 508,570 → 508,570 overview, 4,233/258/107 content, 19/19 aprons, 8,945/8,945. F10 and H11 — the only accepted neighbours whose fixed poses can see the new massing — were re-surveyed after the fill: F10 top +0.8% calls / +1.0% tris and overview +0.8% / **+4.2%**; H11 top +0.2% / +0.8% and overview unchanged. The worst delta is +4.2%, inside the ±5% gate, and both content audits are unchanged.
- Stitch: the 20-sector probe measures **30 seams · 4,650/4,650 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The two new G10 seams are covered: `x@960 F10/G10` (−0.35 … 76.08) and `z@−320 G10/G11` (−0.35 … 93.54).
