# F10 — Grand Tokyo Tour × District link / tour — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 340 stations probed on 2 roads, each at the centreline **and both wheel lines** (half-width − 1.1 m): 175 on the Grand Tokyo Tour (353.41 m, s 13165.3–13515.3) and 165 on the District link (333.39 m, s 1.7–331.7), both flat y 0.
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 16 same-height junction overlaps (4 on the tour, 12 on the link), all owner samples at y 0 with a 0.00 m height gap: the tour × link crossing at (889.40, −494.73), plus the mouths where each road meets the Midnight Circuit at the sector boundary. This is one continuous junction surface, not a step or z-fighting.
- No terminal road ends: the tour continues north/south and the link east/west through neighbouring sectors, so there is no end barrier to probe.
- 0 parking slots is expected here, not a gap: neither carriageway carries on-street parking in-sector, consistent with E10 and F11.
- 0 skipped/malformed meshes. The new frontage building's solids are indexed with the rest. FR-003 probe: **8,923/8,923** solids present in their collision bucket, 8,644 answer as themselves, 279 masked by a neighbour, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 8,923`; 19/19 corner aprons.
- Content: 3,788 instances / 222 solids (16 crossing) / 97 glows → 10 city tiles (9 shared) = 230 instanced meshes / 112,478 triangles; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; top surfaces span −0.38 … 100.83 m.
- Composition: 285 `MeshStandardMaterial` cells + 4 `MeshBasicMaterial` cells; built hits span 3.79 … 100.83 m. `clay` renders the floor as one continuous sheet with no break or missing mesh.
- The 12 base-floor cells at −0.38 m sit behind the continuous frontage line, not on the carriageway: the new block closes the open frontage north of the junction, and the remaining base floor is the accepted backdrop treatment already used in F11/F12. From the road the frontage hides it; only the elevated diagnostic overview sees over it.
- The carriageway keeps continuous ground for both roads for their full in-sector lengths; 0 off-road samples.

## 3 · Visual quality

- 10 stills reviewed: `top`, `plan`, `clay`, `overview`, `road-6-13340`, `road-7-167`, `street-forward`, `street-back`, `street-left`, `street-right` (plus the unlabelled plan plate).
- The junction reads correctly: the tour's double-yellow centreline, the link's lane paint and kerbs, stop/give-way markings, the corner kerbs and the pavement decks all meet without a step. No z-fighting, floating props, or props in the carriageway.
- Both frontages are dense neon: Hoshino department store (星野百貨店), Kitaguchi Books (北口書店), Aozora Market (蒼空市場), karaoke towers, ramen and konbini interiors. The Phase 2 night treatment keeps brick and tile dark while windows and signage carry the colour; asphalt stays deliberately matte.
- The open frontage north of the junction — coarse ground facing the carriageway — is closed by a new 33 m office block at s 13352 (25.5 × 10.8 m, front 12.5 m). It sits in the 67 m gap between the block at s 13294 and the 63 m tower at s 13382, whose middle is the link crossing at s 13330; the remaining 5.5 m slot to the tower is sealed as a service alley, and the junction corner is on the south side. The `road-6-13340` still now reads as a continuous frontage, not a blank lot.
- No other visual defect found in the ten plates.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | F10 | E10 | F11 | F13 | G13 | H13 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **472 / 431,588** | 377 / 373,714 | 338 / 374,544 | 451 / 378,420 | 474 / 394,364 | 280 / 323,214 |
| overview | **500 / 467,946** | 443 / 429,808 | 352 / 430,098 | 499 / 486,106 | 606 / 550,314 | 534 / 540,984 |

- F10 is the heaviest top pose in this group by triangles (431,588) and sits beside G13 by draws (472 vs 474); its overview is lighter than F13/G13/H13 by triangles and much lighter than G13/H13 by draws.
- Street poses: forward 362 / 400,066 · back 640 / 517,158 · left 360 / 421,910 · right 502 / 456,710. The 640-call back pose is the highest call count in the group (F11 520, F13 553, G13 390, H13 492) and 8% above F11's 590-call left pose; its 517,158 triangles are 0.07% above F13's 516,800 street-back and above F11/G13/H13's back poses (477,422 / 418,118 / 419,898). The view sees both link frontages and the junction; no single asset dominates.
- Pose cost is dominated by the shared road renderer (444 meshes / 433,290 triangles), the same whole-map cost carried by every accepted sector. The city batch is 10 tiles / 230 meshes / 112,478 triangles; the new block adds 63 instances / 6 solids / 1,296 triangles and 0–2 draws. No sector-specific optimisation was added or removed.

## Changes in this pass

- `src/render/TokyoCity.js` — added `fillTourGap()` and called it before `sealFrontages()`. It fills the ~30 m of open frontage north of the tour × link junction with one office block at s 13352 on the west side (25.5 × 10.8 m, h 33 m, front 12.5 m), using a private `createRandom(0x13352)` stream so no other block moves; `sealFrontages()` then seals the 5.5 m slot to the 63 m tower at s 13382.
- Harness: `node artifacts/tokyo/sector-survey.cjs F10` → 10 stills + `survey.json` + `survey.md`; `node artifacts/tokyo/void-probe.cjs F10` → 289/289, 0 voids, 0 sinks; `node artifacts/tokyo/solid-probe.cjs` → 8,923/8,923, 214/214, PASS.
- No other game or render code changed.
