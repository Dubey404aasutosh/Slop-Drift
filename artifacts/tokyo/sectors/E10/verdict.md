# E10 — District link east / link — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 165 stations probed on road 7 (District link, 333.39 m, s 335.1–665.1), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps; road 7 is the only carriageway in-sector.
- No terminal road ends: road 7 continues east into F10 (s 2–332) and west into D10 (s 669–713).
- **0 parking slots** is expected here, not a gap: the District link carries no on-street parking, consistent with D11 where every registered slot sat on road 0 rather than road 7.
- No skipped or malformed meshes; `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all street stills reviewed against the sector bounds.
- The large dark area filling the north half of `top`/`plan` is the solid base city floor at y −0.38, exposed where the detailed 48 m pavement tiles stop beyond ~96 m from the link. It is continuous geometry, rendered as one unbroken mass in `clay`, not a hole or missing mesh.
- A 17 × 17 downward raycast grid over the sector (20 m spacing, 289 points) hit a solid surface at **every** point — no no-hit cells. The exposed base-floor patch lies in the northern backdrop (z −540…−640), behind the frontage; the drivable half of the sector resolves to ground at y ≈ 0.
- Road 7 stays on continuous ground for its full 333.39 m with 0 off-road samples, and both frontages are unbroken in the street stills. No driveable or visible void on the carriageway.

## 3 · Visual quality

- 10 JPEGs (9 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview diagnostics, the road-7 still at 500 m, and four street panoramas.
- Dense neon frontage on both sides of the District link: lit shop interiors, blade signs, lanterns, wet asphalt, lane paint, curbs, utility poles and vending machines all read correctly; no stretching, z-fighting or floating props found.
- The overview frames **Tokyo Tower** beyond the corridor, with the sector's own skyline terminating cleanly against the night backdrop.
- The northern base-floor backdrop is hidden from street level by the continuous frontage and alley back walls, matching the accepted C10/C11/C12/D10 treatment.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 | C11 | D11 | D12 | C12 | D10 | E10 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | 440 / 487,678 | 383 / 408,178 | **377 / 373,774** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | 557 / 493,308 | 515 / 475,938 | **443 / 429,808** |

- E10 is the lightest accepted sector on both diagnostics: fewest draw calls at the top pose and the lowest triangle count at both top and overview.
- Content: 2,132 instances / 131 solids (14 crossing) / 64 glows / 0 slots → 7 city tiles (6 shared) = 138 instanced meshes / 54,358 triangles. The low content count is the short single-carriageway link plus its backdrop, not reduced frontage detail.
- Shared road renderer: 444 meshes intersect the sector / 433,290 triangles, the same whole-map cost carried by the other accepted sectors; merging remains a global optimisation.
- No sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- None to game or render code. E10 passes on the current build.
- Harness run: `node artifacts/tokyo/sector-survey.cjs E10` → 9 stills + `survey.json` + `survey.md` (no crossing captures, no parking slots, no road landmark). Temporary raycast diagnostics used for the void check were removed after the evidence was recorded.
