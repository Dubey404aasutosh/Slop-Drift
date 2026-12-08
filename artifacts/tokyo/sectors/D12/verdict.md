# D12 — Shibuya south / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 233 stations probed on road 0 (Tokyo Midnight Circuit), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps (road 0 is the only carriageway in-sector; the scramble junction sits on the D11/D12 corner and is covered by both surveys).
- No terminal road ends in this sector; the single 468.91 m span enters at the D11 scramble corner and exits east into E12.
- 13 parking slots probed (9 points each), 0 blocked, 0 ground gaps; station range 4,535–4,919 m.
- No skipped or malformed meshes; tests `tokyo.test.mjs` and `tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all eye-level stills reviewed against the sector bounds.
- The near-black stepped region in the north-east quadrant of `top` is the **harbour basin** (the same water body seen from D11), not a hole or backdrop roof. The clay pass renders it as an unbroken sheet, and the city floor meets it along a continuous shoreline; no hole under the water or behind it.
- The U-shaped road 0 is fully lined on both frontages for its whole 468.91 m; the superblock inside the U is solid, with continuous sidewalk and building bases. No gap, no driveable void, no missing floor.
- The bay sits behind the north frontage, not against the carriageway; 0 off-road samples confirms the drivable corridor never leaves solid ground.

## 3 · Visual quality

- 15 JPEGs (14 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview, the 468.91 m road-0 still, the shared scramble plan and four corner views, and four street panoramas.
- The four crossing stills reproduce D11's accepted scramble exactly, confirming the sector boundary and the shared junction are continuous from both sides.
- Continuous neon frontage, lit interiors, wet asphalt, lane paint, curbs, street furniture and traffic read at street level; no stretching, z-fighting or floating props found.
- The superblock reads as a dense Shibuya block from above and from the U's inner curve; roofs are solid and lit at the parapets, not blank voids.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 (accepted) | C11 (accepted) | D11 (accepted) | D12 |
| --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | **397 / 377,084** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 |

- D12 has the lightest top pose of the four accepted sectors by 105 draw calls and 88,866 triangles. The overview is 50 draws above D11 but still 59 below C11 and well inside the pack.
- Content: 2,710 instances / 190 solids (20 crossing) / 46 glows → 6 city tiles (1 shared) = 123 instanced meshes / 41,422 triangles.
- Shared road renderer: 445 meshes intersect the sector / 433,302 triangles, the same whole-map cost carried by C10/C11/D11; merging it remains a global optimisation, not a D12 edit.
- No sector-specific optimisation added or removed; no hotspot to fix.

## Changes in this pass

- None to game or render code. D12 passes on the current build.
- Harness run: `node artifacts/tokyo/sector-survey.cjs D12` → 14 stills + `survey.json` + `survey.md`, using the defensive triangle counter and landmark-still support added during D11. D12 has no road landmark, so no landmark still was produced.
