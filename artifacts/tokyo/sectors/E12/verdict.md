# E12 — Downtown east / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 164 stations probed on road 0 (Tokyo Midnight Circuit, 329.70 m, s 4201.5–4527.7), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps; road 0 is the only carriageway in-sector.
- No terminal road ends: road 0 continues west into D12 (s 4531.1–4996.6) and east into F12 (s 3987–4198); no terminal gates in the sweep.
- 10 parking slots probed (9 points each), all on road 0 at ±7.95 m, s 4215–4503: 0 blocked, 0 ground gaps.
- No skipped or malformed meshes (`content.tiles.skipped` is empty); `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all street stills reviewed against the sector bounds.
- The near-black mass filling the north half of `top`/`plan` is the solid base city floor at y −0.38, exposed where the detailed 48 m pavement tiles stop beyond ~96 m from a road. `clay` renders it as one continuous sheet with no break or missing mesh.
- A 17 × 17 downward raycast grid over the sector (20 m spacing, 289 points) hit a solid surface at **every** point — no no-hit cells. The base-floor exposure covers the whole northern band (z 0…~90) and the north-west block down to z ~140; every other cell resolves to ground at y ≈ 0.
- Road 0 stays on continuous ground for its full 329.70 m with 0 off-road samples, and both frontages are unbroken in the street stills. No driveable or visible void on the carriageway.

## 3 · Visual quality

- 10 JPEGs (9 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview diagnostics, the road-0 still at 4365 m, and four street panoramas.
- Dense neon canyon on both sides of the circuit: Aoyagi Market, Tsukikage ramen, Stereo Lab and konbini interiors fully lit, blade signs, lanterns, wet asphalt, lane paint, curbs, utility poles and traffic all read correctly; no stretching, z-fighting or floating props found.
- The overview places the sector against the downtown skyline with **Tokyo Tower** framed to the east; no backdrop gap behind the frontage.
- The dark interiors beyond the built strips are the accepted base-floor backdrop treatment, hidden from street level by the continuous frontage and alley back walls.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 | C11 | D11 | D12 | C12 | D10 | E10 | E12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | 440 / 487,678 | 383 / 408,178 | 377 / 373,774 | **321 / 318,118** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | 557 / 493,308 | 515 / 475,938 | 443 / 429,808 | **376 / 402,910** |

- E12 is the lightest sector on both diagnostics: fewest draw calls and lowest triangle count at the top pose, and the lowest overview cost of all eight.
- Content: 2,049 instances / 160 solids (12 crossing) / 39 glows / 10 slots → 6 city tiles (3 shared) = 125 instanced meshes / 51,332 triangles.
- Shared road renderer: 444 meshes intersect the sector / 433,290 triangles, the same whole-map cost carried by the other accepted sectors; merging remains a global optimisation.
- No sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- None to game or render code. E12 passes on the current build.
- Harness run: `node artifacts/tokyo/sector-survey.cjs E12` → 9 stills + `survey.json` + `survey.md` (no crossing captures — the scramble is in D11 — and no landmark still). Temporary raycast diagnostics used for the void check were removed after the evidence was recorded.
