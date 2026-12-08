# G11 — Grand Tokyo Tour × Tokyo Midnight Circuit / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 302 stations probed on 2 roads, each at the centreline **and both wheel lines** (half-width − 1.1 m): 184 on the Grand Tokyo Tour (370.56 m, s 13542.5–13909.4) and 118 on the Tokyo Midnight Circuit (237.93 m, s 2094.8–2329.3), both flat y 0.
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps: the two roads do not cross in-sector. The tour runs diagonally through the west half and continues north/south; the main circuit runs along the north edge and continues east/west. The District link mouth sits on the north boundary, so its junction is a seam with G12, not an in-sector crossing.
- No terminal road ends: both roads continue through neighbouring sectors, so there is no end barrier to probe.
- 7 parking slots probed on the main circuit (s 2103–2327, side ±7.95 m), all at 0.00 m ground gap, 0 blocked.
- 0 skipped/malformed meshes. FR-003 probe: **8,923/8,923** solids present in their collision bucket, 8,644 answer as themselves, 279 masked by a neighbour, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,923`; 19/19 corner aprons.
- Content: 3,439 instances / 216 solids (22 crossing) / 93 glows → 7 city tiles (6 shared) = 190 instanced meshes / 84,236 triangles; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; top surfaces span −0.38 … 93.54 m.
- Composition: 284 `MeshStandardMaterial` cells + 5 `MeshBasicMaterial` cells. Ground: 2 base-floor cells at −0.38 m, 209 coarse-ground cells at −0.35 m, 13 asphalt at 0, 14 sidewalk at 0.16 m, 2 at 0.03 m, 3 at 0.05 m and 1 at 0.51 m (kerbs/low props); built surfaces run from 4.24 m to 93.54 m.
- The large interior block east of the tour and south of the main circuit is behind a continuous frontage on both roads; from the carriageway the frontage hides it, and the only clear sightline is the elevated diagnostic overview. This is the accepted backdrop treatment already used in F11/F12.
- The dark L-shaped mass in `top`/`plan` is a solid backdrop roof, not a hole: `clay` and `plan-base` render it as a continuous light mass, and the void rays answer on its roof. No missing ground tile.
- Both carriageways keep continuous ground for their full in-sector lengths; 0 off-road samples.

## 3 · Visual quality

- 10 stills reviewed: `top`, `plan`, `clay`, `overview`, `road-6-13726`, `road-0-2212`, `street-forward`, `street-back`, `street-left`, `street-right` (plus `plan-base`).
- Both frontages are dense Akihabara neon: Hoshino department store (星野百貨店), Aozora Market (蒼空市場), Yako Electric (夜光電機), Kitaguchi Books (北口書店), 7-Eleven, ramen and izakaya interiors, karaoke floors. The Phase 2 night treatment keeps brick and tile dark while windows and signage carry the colour; asphalt stays deliberately matte.
- The tour and the main circuit read as separate streets with their own paint, kerbs, tactile strips, lamps and signals. No z-fighting, floating props, props in the carriageway, or blank frontage; the close-up crops show lit interiors, AC units, sign backs and facade detail rather than flat panels.
- No visual structural placement errors: 0 obstacle hits, 0 barrier intrusions, 0 off-road samples. The placement registry is unchanged at 1,163 footprints / 214 declared colliders.
- The interior block is the only open ground, and it is fully enclosed by the built frontage on both road-facing sides; no other visual defect found in the ten plates.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | G11 | F10 | F11 | F13 | G13 | H13 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **481 / 433,732** | 472 / 431,588 | 338 / 374,544 | 451 / 378,420 | 474 / 394,364 | 280 / 323,214 |
| overview | **466 / 496,770** | 500 / 467,946 | 352 / 430,098 | 499 / 486,106 | 606 / 550,314 | 534 / 540,984 |

- G11 has the highest `top` draw count of the group at 481, but only +1.5% over G13 (474) and +1.9% over F10 (472); its `top` triangles (433,732) are +0.5% over F10 and +10% over G13. The pose sees both the tour and the main circuit, so it carries more of the shared road renderer than F10's single-road top. No single asset dominates.
- Overview draws are the second-lowest of the six (466, above only F11's 352) and well below F10/G13/H13/F13; overview triangles (496,770) sit between F13 (486,106) and G13 (550,314). This is within the accepted range.
- Street poses: forward 463 / 448,954 · back 492 / 483,818 · left 518 / 463,864 · right 331 / 378,068. The heaviest is `left` at 518 / 463,864 — 19% below F10's 640-call back pose and 5% below H13's 544-call left; its triangles are 10% below F10's 517,158 back and 15% below H13's 548,520 left. The back pose (492 / 483,818) is 1.3% above F11's 477,422 triangles but 5% below its 520 draws. All within the accepted range.
- Pose cost is dominated by the shared road renderer (444 meshes / 433,290 triangles), the same whole-map cost carried by every accepted sector. The city batch is 7 tiles / 190 meshes / 84,236 triangles — lighter than F10's 230 / 112,478. No sector-specific optimisation was added or removed.

## Changes in this pass

- None. G11 passes as built; no `src/` change was needed.
- Harness: `node artifacts/tokyo/sector-survey.cjs G11` → 10 stills + `survey.json` + `survey.md`; `node artifacts/tokyo/void-probe.cjs G11` → 289/289, 0 voids, 0 sinks; `node artifacts/tokyo/solid-probe.cjs` unchanged at 8,923/8,923, 214/214, PASS.
