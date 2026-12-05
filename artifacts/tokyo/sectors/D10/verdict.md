# D10 — Minato north / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 190 stations probed across both roads, each at the centreline **and both wheel lines** (half-width − 1.1 m): 167 on road 0 (Tokyo Midnight Circuit) and 23 on road 7 (District link).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 0 junction overlaps; the two roads do not share ground in-sector.
- No terminal road ends: road 0 runs 336.51 m (s 334.7–667.7) from D11 in the south through to D09 in the north, and road 7 runs 47.63 m (s 668.5–712.7) across the south-east corner from E10 into D11.
- 11 parking slots probed (9 points each), all on road 0 at ±7.95 m, s 343–663: 0 blocked, 0 ground gaps.
- No skipped or malformed meshes (`content.tiles.skipped` is empty); `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all street stills reviewed against the sector bounds.
- The large near-black areas flanking the road-0 corridor are unlit ground/backdrop, not holes. A 17 × 17 downward raycast grid over the sector (20 m spacing, 289 points) hit a solid surface at **every** point — no no-hit cells. Most cells resolve to ground at y ≈ 0; only a small patch in the north-east corner (x 260–320, z −500…−620) exposes the base city floor at y −0.38, behind the frontage.
- The exposed base-floor patch is the same solid floor treatment accepted in C12 — the detailed 48 m pavement tiles stop beyond ~96 m from a road, and `clay` renders the surface continuously with no gap or missing mesh.
- Both carriageways stay on continuous ground for their full in-sector lengths with 0 off-road samples; the road-0 and road-7 frontages are unbroken in all street stills. No driveable or visible void on either road.

## 3 · Visual quality

- 11 JPEGs (10 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview diagnostics, both road-span views (road 0 at 501 m, road 7 at 691 m) and four street panoramas.
- Dense neon frontage on both sides of road 0 and along the District link: lit shop interiors, blade signs, lanterns, utility poles, wet asphalt, lane paint, curbs, vending machines and traffic all read correctly; no stretching, z-fighting or floating props found.
- The overview places the sector against the Minato skyline, with **Tokyo Tower** framed to the east; no backdrop gap behind the frontage.
- The dark interiors beyond the built strips are the accepted base-floor backdrop treatment, hidden from street level by the continuous frontage and alley back walls.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 (accepted) | C11 (accepted) | D11 (accepted) | D12 (accepted) | C12 (accepted) | D10 |
| --- | --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | 440 / 487,678 | **383 / 408,178** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | 557 / 493,308 | **515 / 475,938** |

- D10 has the fewest draw calls at the top pose of all six accepted sectors, and its 408,178 triangles are second only to D12's 377,084.
- The overview sits inside the pack: 42 fewer draws and 17,370 fewer triangles than C12, within 40 draws of D12.
- Content: 2,574 instances / 186 solids (28 crossing) / 47 glows / 11 slots → 9 city tiles (6 shared) = 183 instanced meshes / 77,296 triangles. The higher tile count is offset by the lightest top-pose draw count.
- Shared road renderer: 444 meshes intersect the sector / 433,290 triangles, the same whole-map cost carried by the other accepted sectors; merging remains a global optimisation.
- No sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- None to game or render code. D10 passes on the current build.
- Harness run: `node artifacts/tokyo/sector-survey.cjs D10` → 10 stills + `survey.json` + `survey.md` (the extra crossing captures only fire for sectors on the scramble corner). Temporary raycast diagnostics used for the void check were removed after the evidence was recorded.
