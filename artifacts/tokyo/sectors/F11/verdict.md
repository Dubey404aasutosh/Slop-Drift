# F11 — Grand Tokyo Tour / tour — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 11 stations probed on road 6 (Grand Tokyo Tour, 23.8 m in-sector, s 13518.7–13539.1, flat y 0), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps; the tour road is the only carriageway in-sector. It continues north into F10 (s 13165.3–13515.3, 353.41 m) and south-east into G11 (s 13542.5–13909.4, 370.56 m) with no gate at either boundary.
- 19 solids (12 crossing) · 4 glow sources · 257 instances · 0 parking slots · 0 skipped/malformed meshes (acceptance snapshot; Phase 4 re-survey: 5 glows / 260 instances, see below). Map-wide solids stay 8,917/8,917 in the index with 214/214 declared colliders answering, 0 road intrusions and 19/19 corner aprons.
- Content: 5 city tiles touching (4 shared) → 74 instanced meshes / 39,058 triangles; shared road renderer 444 meshes / 433,290 triangles.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; top surfaces span −0.38 … 64.77 m.
- Composition: 193 cells on the base city floor at y −0.38 (`#232830`), 93 on pavement at y −0.35, and three built surfaces (6.55 / 20.71 / 64.77 m). `clay` renders the floor as one continuous sheet with no break or missing mesh.
- The exposed floor is the accepted base-floor backdrop: detailed pavement stops beyond ~96 m from the road, and the exposed area sits behind the continuous east frontage. From street level the frontage hides it; the only clear sightline is the elevated diagnostic overview.
- The carriageway itself keeps continuous ground for its full 23.8 m; 0 off-road samples.

## 3 · Visual quality

- 8 stills reviewed: `top`, `plan`, `clay`, `overview` and the four street panoramas.
- The tour road reads as a full neon canyon: Aozora Market (蒼空市場), Hoshino department store (星野百貨店), Kitaguchi Books (北口書店), karaoke towers, ramen and konbini interiors, blade signs and lanterns. The Bayshore Route gantry (湾岸線 / Bayshore Route 8) stands over the carriageway with both posts on the kerb.
- The Phase 2 night treatment is correct here: brick and tile read as dark masses, windows and signage carry the colour, asphalt stays deliberately matte. No stretching, z-fighting, floating props, missing frontage or blank panels found.
- The sector's road span is the north rim of the same frontage block that already passes in F12; the dark interior beyond it is the accepted base-floor backdrop, hidden from the road by the unbroken shopfront line.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | F11 | E12 | F12 | F13 | G13 | H13 |
| --- | --- | --- | --- | --- | --- | --- |
| top | **338 / 374,544** | 321 / 318,080 | 259 / 298,868 | 451 / 378,420 | 474 / 394,364 | 280 / 323,214 |
| overview | **352 / 430,098** | 376 / 402,910 | 422 / 467,830 | 499 / 486,106 | 606 / 550,314 | 534 / 540,984 |

- F11 has the lowest overview draw count of the group and the third-lowest top pose (after F12 and H13); triangles sit mid-pack at both poses.
- Street poses: forward 408 / 450,950 · back 520 / 477,422 · left 590 / 492,764 · right 339 / 407,448. The 590-call left pose is inside the accepted range (F13 street-back 553 / 516,800, G13 street-right 537 / 561,972, H13 street-left 544 / 548,520).
- No sector-specific content was added or removed; there is no hotspot to fix. Pose cost is dominated by the shared road renderer, the same whole-map cost carried by every accepted sector.

## Changes in this pass

- None to game or render code. F11 passes on the current build (`d09b657`, Phase 2 night realism).
- Harness: `node artifacts/tokyo/sector-survey.cjs F11` → 8 stills + `survey.json` + `survey.md`; `node artifacts/tokyo/void-probe.cjs F11` → 289/289, 0 voids, 0 sinks.

## Phase 4 re-survey (2026-12-02)

- Re-surveyed at HEAD after the F10 frontage fix (`069ca7b`). Current audit: **260 instances · 19 solids (12 crossing) · 5 glow sources · 0 parking slots**. Top **341 / 376,160** · overview **354 / 431,118** (+0.9% calls / +0.4% tris top; +0.6% / +0.2% overview — inside the ±5% regression gate).
- The +3 instances and +1 glow are a benign side effect of that fix. `fillTourGap()` adds one lot to the Grand Tokyo Tour's west frontage, which adds one sealed service gap; `sealGap()` draws its tint and wall height from the shared `this.rand` stream, so later wide-gap dressing shifts. The extra source is a 28-power door light at (951.3, −288.7, y 1.3), the `gap >= 12` frontage-shop door. The new office block itself is at (910.6, −475.9), sector **F10**.
- No solids, stations, barriers, void cells or sinks changed. The re-surveyed stills replace the acceptance stills; the only scene change is that alley dressing.
