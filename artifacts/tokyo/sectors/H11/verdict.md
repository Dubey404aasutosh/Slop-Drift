# H11 — Tokyo Midnight Circuit / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 230 stations probed on the Tokyo Midnight Circuit (462.01 m, s 2332.7–2791.4, flat y 0), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps: the circuit is the only carriageway in-sector. It continues north into H12 (s 2794.8–3110.8) and south into H10 with no gate at either boundary.
- 14 parking slots probed (station range 55.0–3927.0 m across the sector), all with a ground gap of 0.00 m, 0 blocked. No terminal road ends.
- 0 skipped/malformed meshes. FR-003 probe: **8,923/8,923** solids present in their collision bucket, 8,644 answer as themselves, 279 masked by a neighbour, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,923`; 19/19 corner aprons.
- Content: 2,534 instances / 193 solids (12 crossing) / 48 glows → 6 city tiles (3 shared) = 126 instanced meshes / 42,210 triangles; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; top surfaces span −0.38 … 107.84 m.
- Composition: 15 base-floor cells at −0.38 m (x 1299–1334, z −177.6…−107.1, behind the west frontage), **193 coarse-ground cells at −0.35 m**, 7 asphalt at 0, 9 at 0.03 m, 2 at 0.05 m, 10 sidewalk at 0.16 m; built surfaces run from 4.24 m to 107.84 m.
- The east half of the sector is the coarse-ground city apron behind the circuit's east frontage. The street-level stills (`street-forward`, `street-back`, `road-0-2562`) show a continuous shopfront canyon on both sides; the apron is only visible from the elevated diagnostic overview, the same backdrop treatment accepted in F11/F12. It is solid, textured ground at −0.35 m — not a void, not a sink.
- The dark rectangle in `top`/`plan` is a solid backdrop roof (the L-shaped mass in `clay`), not a hole; the void rays answer on its roof.
- No missing ground tile, no z-fighting, and no visible hole in any of the ten plates.

## 3 · Visual quality

- 9 stills reviewed: `top`, `plan`, `clay`, `overview`, `road-0-2562`, `street-forward`, `street-back`, `street-left`, `street-right` (plus `plan-base`).
- The circuit is a dense Akihabara neon canyon for its full 462 m: Yako Electric (夜光電機), Aozora Market (蒼空市場), Hoshino department store (星野百貨店), Tsukikage Ramen (らーめん月影), 7-Eleven, izakaya interiors and game-centre signage on both sides. The Phase 2 night treatment keeps brick and tile dark while windows and signage carry the colour; asphalt stays deliberately matte.
- The close-up plates (`street-left`, `street-right`) show the ramen shop's lit interior, lanterns, menu boards, AC units and sign backs rather than flat panels. The two canyon plates show continuous frontage and a clean road surface with no floating props, props in the carriageway or blank frontage.
- No visual structural placement errors: 0 obstacle hits, 0 barrier intrusions, 0 off-road samples. The placement registry is unchanged at 1,163 footprints / 214 declared colliders.
- No other visual defect found in the ten plates.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | H11 | G12 | G13 | H13 | F10 | F11 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **410 / 401,668** | 371 / 376,044 | 474 / 394,364 | 280 / 323,214 | 472 / 431,588 | 338 / 374,544 |
| overview | **487 / 490,646** | 469 / 522,296 | 606 / 550,314 | 534 / 540,984 | 500 / 467,946 | 352 / 430,098 |

- `top` sits mid-group: 410 draws, below G13's 474 and F10's 472, above G12/F11/H13; its 401,668 triangles are the second-highest of the six (after F10's 431,588) because the circuit is a full 462 m canyon with both frontages in frame. Still within the accepted range.
- `overview` draws (487) are below G13, H13 and F10 and above G12/F11; its triangles (490,646) sit between F13's 486,106 and G13's 550,314. The overview camera sees the whole Akihabara block and the apron beyond, not just H11 content.
- Street poses: forward 378 / 392,666 · back 512 / 465,482 · left 132 / 261,906 · right 594 / 524,596. The close-up `left` pose is the lightest in the accepted set (132 draws, a facade view); the heaviest is `right` at 594 / 524,596 — 7% below F10's 640-call back pose, 4.7% below G13's 550,314 triangles and 1.4% above F10's 517,158. The `back` pose (512 / 465,482) is below H13's 534 / 540,984. All within the accepted range.
- Pose cost is dominated by the shared road renderer (444 meshes / 433,290 triangles), the same whole-map cost carried by every accepted sector. No sector-specific optimisation was added or removed.

## Changes in this pass

- None. H11 passes as built; no `src/` change was needed.
- Harness: `node artifacts/tokyo/sector-survey.cjs H11` → 9 stills + `survey.json` + `survey.md`; `node artifacts/tokyo/void-probe.cjs H11` → 289/289, 0 voids, 0 sinks; `node artifacts/tokyo/solid-probe.cjs` unchanged at 8,923/8,923, 214/214, PASS.
