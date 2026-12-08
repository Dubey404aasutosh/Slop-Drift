# G12 — Grand Tokyo Tour / tour — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 67 stations probed on the Grand Tokyo Tour (135.99 m in-sector, s 13912.8–14045.4, flat y 0), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps: the tour is the only carriageway in-sector. It continues south into G11 (s 13542.5–13909.4, 370.56 m) and east into H12 at the sector boundary, with no gate at either end.
- 0 parking slots is expected here, not a gap: the short tour segment carries no on-street parking.
- 0 skipped/malformed meshes. FR-003 probe: **8,923/8,923** solids present in their collision bucket, 8,644 answer as themselves, 279 masked by a neighbour, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,923`; 19/19 corner aprons.
- Content: 1,021 instances / 58 solids (15 crossing) / 21 glows → 6 city tiles (3 shared) = 89 instanced meshes / 33,908 triangles; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; top surfaces span −0.38 … 93.77 m.
- Composition: 287 `MeshStandardMaterial` cells + 2 `MeshBasicMaterial` cells. Ground: **138 base-floor cells at −0.38 m**, **129 coarse-ground cells at −0.35 m**, 5 asphalt at 0, 1 at 0.03 m, 1 sidewalk at 0.16 m; built surfaces run from 6.12 m to 93.77 m.
- The base-floor plain is behind a continuous tour frontage on both sides of the carriageway. From the road the frontage hides it; the only clear sightline is the elevated diagnostic overview. This is the same backdrop treatment accepted in F11 (which had 193 base-floor cells) and F12.
- `clay` renders the plain as one continuous light mass, not a hole; `plan-base` shows the same surface under the tour frontage. No missing ground tile.
- The carriageway keeps continuous ground for its full in-sector length; 0 off-road samples.

## 3 · Visual quality

- 9 stills reviewed: `top`, `plan`, `clay`, `overview`, `road-6-13979`, `street-forward`, `street-back`, `street-left`, `street-right` (plus `plan-base`).
- The tour reads as a continuous neon canyon on both sides: Hoshino department store (星野百貨店), Aozora Market (蒼空市場), Yako Electric (夜光電機), Kitaguchi Books (北口書店), 7-Eleven, ramen and izakaya interiors. The Phase 2 night treatment keeps brick and tile dark while windows and signage carry the colour; asphalt stays deliberately matte.
- No z-fighting, floating props, props in the carriageway, or blank frontage. The frontage line is unbroken for the full 136 m in-sector segment; the base-floor plain is only visible from above.
- No visual structural placement errors: 0 obstacle hits, 0 barrier intrusions, 0 off-road samples. The placement registry is unchanged at 1,163 footprints / 214 declared colliders.
- No other visual defect found in the nine plates.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | G12 | F10 | F11 | F13 | G13 | H13 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **371 / 376,044** | 472 / 431,588 | 338 / 374,544 | 451 / 378,420 | 474 / 394,364 | 280 / 323,214 |
| overview | **469 / 522,296** | 500 / 467,946 | 352 / 430,098 | 499 / 486,106 | 606 / 550,314 | 534 / 540,984 |

- `top` is the third-lightest in the group by draws (371; only F11's 338 and H13's 280 are lower) and by triangles (376,044; only H13's 323,214 and F11's 374,544 are lower). The sector carries a 136 m tour segment and a backdrop plain, so its city batch is 6 tiles / 89 meshes / 33,908 triangles — the lightest of the accepted tour sectors.
- `overview` draws are the second-lowest of the six (469, after F11's 352), but its 522,296 triangles are higher than F10/F11/F13 and below G13/H13. The overview camera sees the whole surrounding city; the extra triangles are neighbouring skyline, not G12 content. Still within the accepted G13/H13 range.
- Street poses: forward 360 / 390,604 · back 518 / 510,274 · left 441 / 460,556 · right 429 / 369,942. The heaviest is `back` at 518 / 510,274 — 19% below F10's 640-call back, 6% below F13's 553, and 0.4% below F11's 520; its triangles are 1.3% below F10's 517,158 and F13's 516,800. All within the accepted range.
- Pose cost is dominated by the shared road renderer (444 meshes / 433,290 triangles), the same whole-map cost carried by every accepted sector. No sector-specific optimisation was added or removed.

## Changes in this pass

- None. G12 passes as built; no `src/` change was needed.
- Harness: `node artifacts/tokyo/sector-survey.cjs G12` → 9 stills + `survey.json` + `survey.md`; `node artifacts/tokyo/void-probe.cjs G12` → 289/289, 0 voids, 0 sinks; `node artifacts/tokyo/solid-probe.cjs` unchanged at 8,923/8,923, 214/214, PASS.
