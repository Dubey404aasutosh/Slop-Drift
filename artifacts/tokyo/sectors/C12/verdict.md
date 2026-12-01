# C12 — Shibuya west / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 164 stations probed on road 1 (Shibuya Neon Circuit), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 6 same-height junction overlaps at s 2986–2996, all `owner` samples where road 0 (Tokyo Midnight Circuit) owns the same ground at the shared scramble corner. 0 height mismatches confirms none is a step; the junction is also covered by the D11/D12 surveys.
- No terminal road ends in this sector: the single 329.93 m span (s 2670.2–2996.6) starts at the scramble corner and continues south into C13.
- 9 parking slots probed (9 points each) at s 2679–2935 on both sides at ±5.75 m: 0 blocked, 0 ground gaps.
- No skipped or malformed meshes; `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all street stills reviewed against the sector bounds.
- The large near-black stepped area filling the west half of `top`/`plan` is the **base city floor** at y −0.38 (material `0x232830`), left exposed where the detailed 48 m pavement tiles deliberately stop more than ~96 m from any carriageway. It is solid geometry, rendered as a continuous unbroken sheet in `clay`, not a hole or a missing mesh.
- A 21 × 17 downward raycast grid over x −400…0, z 0…320 (20 m spacing) found the floor as the topmost surface across the whole mass, with no no-hit cells; the stepped edge tracks the 48 m tile grid exactly.
- The floor mass sits behind the continuous west frontage of road 1; every alley mouth is closed by its back wall and the low-rise backdrop block behind it (the alley builder's backdrop fill), so the open floor is outside the street sightline. The `overview` black surround matches accepted C10/C11, where the same solid floor carries the skyline beyond the built frontage.
- Road 1 stays on continuous ground for all 329.93 m with 0 off-road samples; no driveable or visible void on the carriageway.

## 3 · Visual quality

- 15 JPEGs (14 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview diagnostics, the 329.93 m road-1 still, the shared scramble plan and four corner views, and four street panoramas.
- The shared corner stills reproduce the accepted scramble exactly; `crossing-se` is byte-identical to C11's capture (SHA-256 `3746841D…6E24F`), confirming the junction is unchanged across the sector boundary.
- Dense neon frontage, lanterns, lit interiors, wet asphalt, lane paint, curbs, vending machines, street furniture and moving traffic all read at street level; no stretching, z-fighting or floating props found.
- The west interior is intentionally bare at roof level (backdrop floor); the frontage carries the detail, consistent with the accepted C10/C11 backdrop treatment.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 (accepted) | C11 (accepted) | D11 (accepted) | D12 (accepted) | C12 |
| --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | **440 / 487,678** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | **557 / 493,308** |

- C12 has the second-fewest draw calls at the top pose (43 above D12, 62 below D11) and its 487,678 triangles sit below C11 while remaining above the lighter C10/D11/D12 plates.
- The overview sits inside the pack: 27 fewer draws and 4,302 fewer triangles than C11, and within 82 draws of the lowest neighbour.
- Content: 2,515 instances / 189 solids (13 crossing) / 72 glows / 9 slots → 5 city tiles (3 shared) = 94 instanced meshes / 55,030 triangles.
- Shared road renderer: 445 meshes intersect the sector / 433,302 triangles, the same whole-map cost carried by C10/C11/D11/D12; merging it remains a global optimisation, not a C12 edit.
- No sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- None to game or render code. C12 passes on the current build.
- Harness run: `node artifacts/tokyo/sector-survey.cjs C12` → 14 stills + `survey.json` + `survey.md`, using the defensive triangle counter and landmark-still support added during D11. C12 has no road landmark, so no landmark still was produced.
- Temporary raycast diagnostics used for the void check were removed after the evidence was recorded; they were never part of the build.
