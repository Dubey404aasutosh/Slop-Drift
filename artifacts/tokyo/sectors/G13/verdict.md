# G13 — Meet / core — acceptance

Verdict: **pass** (2026-12-02, High, 1280×720).

## 1 · Structure, physics, collision

- 345 stations probed on road 0 (Tokyo Midnight Circuit, 329.62 m, s 3389.4–3715.6, flat y 0), road 9 (District link, 227.71 m in-sector, s 1.7–226, flat y 0) and road 6 (Grand Tokyo Tour, 139.38 m, s 3311.3–3447.2, y 0.15–1.26), each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 55 junction overlaps on road 9, all sampled at **y 0 with a 0.00 m height gap**: the link leaves road 0 at a T junction at (1055, 538) and shares the circuit's corridor for s 2–114. This is one continuous junction mouth, not a step or z-fighting. The link runs 1169.2 m overall; only its first ~227.7 m lies in G13.
- 7 parking slots probed (9 points each, stations 3447–3703): 6 with no ground gap. The seventh meet display slot at (963.1, 534.6) reports `maxGap 0.37` because the sampler picks road 6's 0.35–0.36 m ramp under three wheel points and the registered apron at 0.04 m under the fourth; night and lit close-ups show the car visibly seated on the apron. Same documented probe artifact as F13's seventh display slot — accepted as-is.
- No skipped or malformed meshes (`content.tiles.skipped` is empty); `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass; `npm run build` green.

## 2 · Void

- 12 JPEGs reviewed (11 survey stills + the unlabelled plan-base plate): top/plan/clay/overview diagnostics, road stills at 3553 m (road 0), 114 m (road 9) and 3379 m (road 6), and four street panoramas.
- The near-black wedges in `top`/`plan` are solid backdrop roofs and the exposed base city floor at y −0.38; `clay` renders the floor as one continuous mass with no break or missing mesh. Solid backdrop behind an unbroken frontage is the accepted E12 precedent.
- A 17 × 17 downward raycast grid over the sector (19 m inset, 289 points, x 979…1260 / z 339…620, cast from y 300 against visible non-sky meshes) hit a solid surface at **every** point — 0 no-hit cells. Lowest hits are the base floor at y −0.38 (`0x232830`); highest are backdrop roofs at 88.9 m.
- Road 0 stays on continuous ground for 329.62 m, road 9 for 227.71 m and road 6 for 139.38 m, all with 0 off-road samples. Both sides of the District link are now fronted for the arm's full length; no driveable or visible void on any carriageway.

## 3 · Visual quality

- The District-link frontage is continuous through the T-junction wedge: forced office blocks at s 30 and s 60 plus a 13 m tall infill shop close the previously bare ~94 m of south side. `plan`/`clay` show an unbroken building row there and the eye-level plates show shopfront glass at the kerb, not base floor.
- Dense neon frontage throughout: Hoshino / Shibuya department store, Tsukikage, Torihachi izakaya, Aoyagi Market, Kitaguchi Books, konbini interiors and karaoke towers fully lit, with blade signs, lanterns, AC units, wet asphalt, dual-yellow centreline, curbs, crosswalks and traffic reading correctly. No stretching, z-fighting or floating props found.
- The Midnight Auto Meet display row reads as a deliberate set-back parking apron along the circuit; wheels contact the slab in the close-ups, and the seventh car across the G13/F13 line is seated on the shared apron.
- The `road-9-114` still now shows a full shop wall on the link's south side where the bare plane used to be; `street-left` is a proper lit shopfront close-up. The overview frames both junction arms as one legible junction complex against the downtown skyline, with no backdrop gap behind the frontage.

## 4 · Performance

Fixed-pose comparison against the ten accepted sectors at identical survey settings:

| View | C10 | C11 | D11 | D12 | C12 | D10 | E10 | E12 | F12 | F13 | G13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | 502 / 476,600 | 397 / 377,084 | 440 / 487,678 | 383 / 408,178 | 377 / 373,774 | 321 / 318,118 | 259 / 298,908 | 440 / 377,270 | **472 / 395,156** |
| overview | 475 / 449,914 | 584 / 497,610 | 485 / 443,316 | 525 / 479,692 | 557 / 493,308 | 515 / 475,938 | 443 / 429,808 | 376 / 402,910 | 422 / 467,940 | 496 / 485,582 | **604 / 550,992** |

- G13 sits mid-pack at the top pose (472 draws / 395,156 tris). The overview is the heaviest of the eleven because both junction arms, the meet row and the new link frontage are all in frame; it is still inside the ~600-draw envelope already carried by C11 and C12, and below C11's top-pose peak.
- Content after the frontage fix: 2,575 instances / 169 solids (10 crossing) / 65 glows / 7 slots → 9 city tiles (7 shared) = 219 instanced meshes / 73,316 triangles. The fix added 111 instances, 11 solids, 5 glows and 1,608 tile triangles.
- Shared road renderer: 444 meshes intersect the sector / 433,290 triangles — the same whole-map cost carried by the other accepted sectors; merging remains a global optimisation.
- No other sector-specific optimisation was added or removed; no hotspot to fix.

## Changes in this pass

- `fillDistrictLink()` runs after `sealFrontages()`: it locates the District link's G13 arm by road name and `frameAt(30)`, bails if a lot with `s < 80` already exists, and uses a private RNG stream (`0x51ed270b`) so every other block in the city stays byte-identical.
- It places two forced office blocks (s 30: 19.1 × 12 m; s 60: 19.4 × 11.4 m) on the link's south side, then seals only the gaps that involve a newly added lot. Where the full-depth alley fails the lane check — the link is still hugging the circuit there — `districtInfill()` closes the leftover 10.7 m slot with a 13 m tall low-rise shop (shop skin, cornice, market awning, blade sign, glow and reflection).
- `building()` gained a `force` flag, default false; every existing caller is unchanged.
- Why: both roads' cross-road heuristics rejected the wedge, so the link's south side had no frontage for its first ~94 m and exposed base floor directly beside the pavement, readable from both carriageways.
- Harness run: `node artifacts/tokyo/sector-survey.cjs G13` → 11 stills + `survey.json` + `survey.md`; temporary raycast, draw and close-up probes were removed after the evidence was recorded.
