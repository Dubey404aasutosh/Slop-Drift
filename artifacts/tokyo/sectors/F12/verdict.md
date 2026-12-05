# F12 — Downtown east / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 106 stations probed on road 0 (Tokyo Midnight Circuit, 213.99 m, s 3987.4–4198.1), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps; road 0 is the only carriageway in-sector.
- No terminal road ends: road 0 continues west into E12 (s 4201.5–4527.7) and bends south into F13 (s 3719–3984); no terminal gates in the sweep.
- 7 parking slots probed (9 points each), all on road 0 at ±7.95 m, s 3991–4183: 0 blocked, 0 ground gaps.
- No skipped or malformed meshes (`content.tiles.skipped` is empty); `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all street stills reviewed against the sector bounds.
- The large near-black mass filling the north and east of `top`/`plan` is the solid base city floor at y −0.38, exposed where the detailed 48 m pavement tiles stop beyond ~96 m from the road. `clay` renders it as one continuous sheet with no break or missing mesh.
- A 17 × 17 downward raycast grid over the sector (20 m spacing, 289 points) hit a solid surface at **every** point — no no-hit cells. The base-floor exposure covers the northern band (z 0…~80) and the eastern block (x 880…960, z ~100…220); every other cell resolves to ground at y ≈ 0 or a solid backdrop roof.
- Road 0 stays on continuous ground for its full 213.99 m with 0 off-road samples, and both frontages are unbroken in the street stills. No driveable or visible void on the carriageway.

## 3 · Visual quality

- 10 JPEGs (9 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview diagnostics, the road-0 still at 4093 m, and four street panoramas.
- Dense neon frontage through the bend: Tsukikage ramen, Hoshino department store, Kitaguchi Books, Aoyagi Market and konbini interiors fully lit, with blade signs, lanterns, wet asphalt, double-yellow centreline, curbs and traffic all reading correctly; no stretching, z-fighting or floating props found.
- The overview places the sector against the downtown skyline with **Tokyo Tower** framed to the north-east; no backdrop gap behind the frontage.
- The dark interior beyond the built strip is the accepted base-floor backdrop treatment, hidden from street level by the continuous frontage.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 | C11 | D11 | D12 | C12 | D10 | E10 | E12 | F12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | 440 / 487,678 | 383 / 408,178 | 377 / 373,774 | 321 / 318,118 | **259 / 298,908** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | 557 / 493,308 | 515 / 475,938 | 443 / 429,808 | 376 / 402,910 | **422 / 467,940** |

- F12 has the fewest draw calls and lowest triangle count at the top pose of all nine accepted sectors, and the second-fewest overview draw calls after E12.
- Content: 1,600 instances / 129 solids (16 crossing) / 30 glows / 7 slots → 6 city tiles (5 shared) = 94 instanced meshes / 37,134 triangles.
- Shared road renderer: 444 meshes intersect the sector / 433,290 triangles, the same whole-map cost carried by the other accepted sectors; merging remains a global optimisation.
- No sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- None to game or render code. F12 passes on the current build.
- Harness run: `node artifacts/tokyo/sector-survey.cjs F12` → 9 stills + `survey.json` + `survey.md` (no crossing captures — the scramble is in D11 — and no landmark still). Temporary raycast diagnostics used for the void check were removed after the evidence was recorded.
