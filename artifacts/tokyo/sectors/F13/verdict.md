# F13 — Meet / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 308 stations probed on road 6 (Grand Tokyo Tour, 353.35 m, s 3450.6–3800.6, yMax 0.13) and road 0 (Tokyo Midnight Circuit, 268.45 m, s 3719–3984), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples · 0 terminal gates in the sweep.
- 13 junction overlaps on road 6 near (928.12, 508.52) — all same-height `owner 0` around the circuit × tour junction. Same benign class as the six accepted owner overlaps on C12; no step or z-fighting.
- No terminal road ends: road 6 continues east into G13 and west into F11; road 0 continues north into F12. Both junctions sit within 45 m of the sector centre and are carried by the shared road renderer.
- 13 parking slots probed (9 points each): 7 player slots on road 0 at ±7.95 m, s 3735–3959 — 0 blocked, 0 ground gaps; 6 meet display slots at side −14 — 0 ground gaps after the apron fix below. (The seventh display slot at x 963.1 belongs to G13; its 0.35 sampler reading is road-6 runoff beside the kerb — the car is visibly seated on the apron in eye-level captures.)
- No skipped or malformed meshes (`content.tiles.skipped` is empty); `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass; `npm run build` green.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all street stills reviewed against the sector bounds.
- The near-black wedges in the north-west of `top`/`plan` are the solid base city floor at y −0.38 and backdrop roofs, not holes. `clay` renders the floor as one continuous mass with no break or missing mesh.
- A 17 × 17 downward raycast grid over the sector (19 m inset spacing, 289 points, x 648…952 / z 328…632) hit a solid surface at **every** point — no no-hit cells. Lowest hits are the base floor at y −0.38 (`0x232830`); highest are backdrop roofs at 104.65 m.
- Road 6 stays on continuous ground for its full 353.35 m with 0 off-road samples, road 0 for 268.45 m; both frontages are unbroken in the street stills. No driveable or visible void on either carriageway.

## 3 · Visual quality

- 13 JPEGs reviewed (12 stills + the unlabelled plan plate): top/plan/clay/overview diagnostics, the road-6 still at 3626 m, the road-0 still and Midnight Auto Meet approach at 3760/3852 m, the circuit stop-pit lane, and four street panoramas.
- Dense neon frontage through both arms of the junction: Tsukikage ramen, Hoshino department store, Kitaguchi Books, Aoyagi Market, karaoke towers and konbini interiors fully lit, with blade signs, lanterns, wet asphalt, double-yellow centreline, curbs, crosswalks and traffic reading correctly; no stretching, z-fighting or floating props found.
- The Midnight Auto Meet reads as a deliberate display row: seven parked cars on concrete aprons along the circuit, set back from the carriageway, with the meet sign gantry at the row; wheels contact the apron in the lit close-ups.
- The overview frames the sector's bend against the downtown skyline with Tokyo Tower to the north-east; no backdrop gap behind the frontage. The two nearby circuit × tour junctions are legible as one continuous junction complex rather than a seam.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C10 | C11 | D11 | D12 | C12 | D10 | E10 | E12 | F12 | F13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | 440 / 487,678 | 383 / 408,178 | 377 / 373,774 | 321 / 318,118 | 259 / 298,908 | **440 / 377,270** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | 557 / 493,308 | 515 / 475,938 | 443 / 429,808 | 376 / 402,910 | 422 / 467,940 | **496 / 485,582** |

- F13 is mid-pack at the top pose (440 draws / 377,270 tris) and carries the highest overview triangle count of the ten accepted sectors because both junction arms and the meet row are in frame — still inside the same 500-draw envelope as the Shibuya core.
- Content: 3,827 instances / 239 solids (16 crossing) / 89 glows / 13 slots → 10 city tiles (9 shared) = 251 instanced meshes / 105,410 triangles.
- Shared road renderer: 444 meshes intersect the sector / 433,290 triangles, the same whole-map cost carried by the other accepted sectors; merging remains a global optimisation.
- No sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- One render change: the Midnight Auto Meet apron is now registered with `world.tokyoPavements` (`hl 3.6`, `hw 5.5`, `y = f.y + 0.045`), the same pattern used by the alley and corner platforms. Previously the slab was visual-only, so the ground sampler fell through to the −0.35 m city fill under the six F13 display cars; now wheels sample the visible surface. The seventh display slot is across the G13 boundary and was left untouched.
- Harness run: `node artifacts/tokyo/sector-survey.cjs F13` → 13 stills + `survey.json` + `survey.md`; temporary raycast and close-up diagnostics were removed after the evidence was recorded.
