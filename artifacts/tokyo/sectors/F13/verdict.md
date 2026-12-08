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

## Post-acceptance fix — corner apron at (901.0, 486.9)

- The 5.6 m paved disc at this corner fails the disc predicate (its west rim laps road 0 by 1.68–1.92 m, the allowed kerb-return budget is 1.6 m), so it was dropped. That left a measured notch: **33 of 129** downward rays hit bare base city floor 0.38 m below the kerb.
- The corner is now paved by a clipped apron instead of being dropped: 36 radial spokes are extended in 0.2 m steps to the largest radius (≤3.6 m) that still passes `clearsRoads` with the −1.6 m kerb-return allowance, `clearsRoads` against third roads at 0 margin, and `basinClear`. The result is a single star-shaped mesh with a full 0.4 m skirt (flush with the neighbouring pavement boxes) — one draw, no coplanar slice overlap, and the paved edge follows the kerb.
- Re-measured with the tile cull refreshed: **129/129 cells hit, 0 below the −1.5 m sink bar, 2 cells at −0.23 m** (a 0.15 m-high service ledge at the fan's west edge, 0.15 m above the −0.38 m base floor — not an exposed-floor cell), and 94 cells on pavement at 0.16 m. G13's clipped apron is unchanged at 0 low cells; the control disc corner is unchanged.
- Ground contact for the fan is registered as one thin OBB per spoke (`hl = r/2`, `hw = 0.33`, same `y`), so a car on the base floor or in the kerb lane is no longer lifted to pavement height by a blanket 7.2 m square.
- Tooling correction: the corner probe and the void probe now refresh the city batch's 650 m tile cull around the sampled position before casting (`Game.js` culls by camera position). Earlier runs measured a hidden tile group; the F13 and H13 void conclusions are unchanged, and H13's corrected surface range now includes its buildings (up to 72.65 m).
- Evidence: `node artifacts/tokyo/corner-probe.cjs` → `corner-probe.json` + six corner plates; `node artifacts/tokyo/corner-check.cjs` → instance-level hit list and batch-bin listing.

