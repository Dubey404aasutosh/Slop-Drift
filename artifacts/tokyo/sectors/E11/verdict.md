# E11 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- Backdrop sector with no carriageway of its own: 0 road stations in-sector, therefore 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates · 0 centreline height mismatches · 0 same-height junction overlaps · 0.00 m max sink · 0 off-road samples. No parking slots and no terminal road ends.
- 6 solids, **all six crossing** the sector boundary (neighbouring frontage, not E11 content); 0 road intrusions and 0 sector intrusions in the placement audit; 0 skipped kiosks.
- FR-003 probe: **8,923/8,923** solids present in their collision bucket, 8,644 answer as themselves, 279 masked by a neighbour, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,923`; 19/19 corner aprons.
- Content: 50 instances / 6 solids (all crossing) / 0 glows / 0 slots → 3 city tiles (all shared) = 62 instanced meshes / 25,366 triangles; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; every surface is `MeshStandardMaterial` at **−0.38 … −0.35 m** — the base city floor and coarse-ground apron.
- The dark rectangle in `top`/`plan` is unlit base floor, not a hole; the clay plate's brightness inversion is instanced tint multiplying the clay override material, not a geometry or normal fault. The void ray answers on it at −0.38 m.
- No missing ground tile, no z-fighting, and no visible hole in any of the twelve plates.

## 3 · Visual quality

- 12 stills reviewed: `top`, `plan`, `clay`, `overview` plus `views/sight-1…4` and `views/edge-n/s/w/e` (evidence in `views/sightline.json`).
- The four edge stills show continuous, high-quality frontage on every side at eye height: shopfronts, signage, utility dressing and street trees, with no blank facade, floating prop or prop in a carriageway (the sector has no road to intrude on).
- Eye-height sightline audit from 272 road stations within 300 m (range 12.2–299.9 m) to a 36-point, 24 m-inset floor grid: **19/36 points answer an unoccluded visual ray** through narrow alley slots; the wheel-height collision march then stops 2 of those 19, leaving **17/19 open both visually and physically**. The remaining interior is read as a dark backlot behind frontage — the same exposed-floor backdrop treatment accepted in F11, F12, G11, G12, H11 and H12.
- **No driveable void:** E11 contains no road, and the only interior surfaces any player can reach are behind continuous frontage or the alley slots above. The six solids crossing the boundary are the neighbours' frontage, not gates.
- No other visual defect found in the twelve plates.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | E11 | D11 | D10 | E10 | E12 | F11 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **259 / 330,212** | 500 / 476,324 | 382 / 408,042 | 378 / 373,752 | 321 / 318,044 | 341 / 376,160 |
| overview | **359 / 388,290** | 486 / 443,246 | 517 / 475,930 | 446 / 430,154 | 376 / 402,910 | 354 / 431,118 |

- `top`: 259 draws is the lowest of the six; 330,212 triangles is second-lowest after E12's 318,044.
- `overview`: 359 draws is second-lowest after F11's 354; 388,290 triangles is the lowest of the six.
- Only 62 instanced meshes / 25,366 triangles belong to E11 itself. The rest of the pose is the shared road renderer and neighbouring frontage in frame — the same whole-map cost every accepted sector carries. No sector-specific optimisation was added or removed.

## Changes in this pass

- None in `src/`. E11 passes as built; the six solids are boundary crossings and no content was added or removed.
- Harness: `node artifacts/tokyo/sector-survey.cjs E11` → 4 stills + `survey.json`/`survey.md`; `node artifacts/tokyo/void-probe.cjs E11` → 289/289, 0 voids, 0 sinks; the temporary sightline probe produced `views/sight-1…4`, `views/edge-n/s/w/e` and `views/sightline.json` and was then deleted.
- Regression: `REGRESSION_MODE=accept` is now **additive only** — it added E11 to the frozen baseline (18 → 19) and left the 18 existing entries byte-identical; `REGRESSION_MODE=compare` → **overall PASS**, E11 row 259 → 259 / 330,212 → 330,212 top, 359 → 359 / 388,290 → 388,290 overview, 50/6/0 content, 19/19 aprons, 8,923/8,923.
- Stitch: the 19-sector probe measures **28 seams · 4,340/4,340 rays covered · 0 voids · 0 sinks**. The four E11 seams are all covered — `x@320 D11/E11` (−0.38…92.88), `z@−320 E10/E11` (−0.35…100.19), `z@0 E11/E12` (−0.38…−0.38) and `x@640 E11/F11` (−0.38…−0.35); both empty-edge seams are interior floor, not road frontage.
