# D09 — minato / core — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads / **309 stations in-sector** (174 Grand Tokyo Tour, 135 circuit): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0.00 m max sink** · 0 off-road samples. The tour's at-grade merge with the circuit (s 8241–8253) reports **7 same-height ownership samples** — the ground height is identical (0.00 m mismatch, 0.00 m sink), so these are the benign junction-overlap class already accepted in C11/C12/D11/F10/F13/G10/G13/H12/H13, not a structural defect. No dressed junction site lies within 45 m. Barrier edge: road 6, 38 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps. 7 parking slots probed, 0 blocked (max ground gap 0.00 m; station range 695–887).
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **2,607 instances / 116 solids (11 crossing) / 48 glows / 7 slots** → 8 city tiles (6 shared) = **153 instanced meshes / 43,990 triangles**; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 76.34 m**.
- 218 cells answer on the −0.35 m coarse-ground apron of the Minato landmark ground, 8 on the −0.38 m base floor, 12 on asphalt/sidewalks, 2 on the stepped cut-and-cover tunnel roof at 0.16 m, and the rest on roofs and facade caps up to 76.34 m. The Grand Tokyo Tour descends to −3.46 m under that roof, but the open cut is roofed: the downward grid sees the cover, not a hole. No missing ground tile, no z-fighting, no visible hole in any of the 11 survey stills or the 8 sightline/edge stills.

## 3 · Visual quality

- 11 survey stills (plus the unlabelled `plan-base`) and `views/sight-1/2/3/4.jpg` + `views/edge-n/s/w/e.jpg` reviewed.
- The sector carries the **Minato Tower** landmark at (288.17, −816.69), lit orange over the open landmark ground, and the **Grand Tokyo Tour tunnel**: the road drops below grade under a stepped cut-and-cover roof into a clean, ceiling-lit bore (the west edge still shows the lit tunnel with its wall rail, and the north/street stills show the portal and the Bayshore Route gantry). The two street corridors are continuous and dense — arcade, konbini, coffee shop, Kitaguchi Books, izakaya/ramen lanterns, trees and street lamps — with the accepted Phase 2 night materials; no cartoon flatness, clipping or floating prop.
- The sightline audit from **273 road stations** (range 0–299.9 m) to the 36-point, 24 m-inset floor grid finds **26 visible / 21 clear**. All 21 clear points lie on the designed open Minato ground and its road/tunnel corridor: 2 on the west inset column, 3 at x 78.4, 3 at x 132.8, 3 at x 187.2, 5 at x 241.6 and 5 at x 296, mostly seen from in-sector circuit/tour stations (d 0) and one from the circuit just south of the edge (d 13.5). They are the tower forecourt/plaza itself, covered at −0.35/−0.38 m and enclosed by kerbs, low walls, frontage and the tunnel roof; the stills (`sight-1`/`sight-2`/`sight-3`) show the dark night park with the lit skyline beyond, and `sight-4` shows the street and tower base. No bare unfinished plain, missing block or prop in a carriageway is visible in the 19 plates.
- The four eye-height edge stills show continuous frontage, walls, the lit tunnel or barriers on every side. The `top`/`clay`/`plan` plates show the circuit, the tour approach and its stepped roof, the tower plinth and the built frontage fully formed; placement audit 0 intrusions.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | D09 | D10 (south) | E09 (east) |
| --- | --- | --- | --- |
| top | **319 / 310,028** | 382 / 408,042 | 449 / 361,932 |
| overview | **284 / 304,352** | 517 / 475,930 | 448 / 371,528 |

- D09's own stills: top 319 / 310,028, overview 284 / 304,352, street 112–550 / 227,232–550,064, road 547–550 / 499,420–550,064, landmark 521 / 475,218. The sector is a Phase 0 build; this pass adds no geometry, so the counts are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting D09 adds no geometry, so every neighbour count is unchanged from the 24-sector state. The compare run still carries the H10-era deltas: D10 −0.3% top draws, −0.0% top triangles, +0.4% overview draws and +0.0% overview triangles, content +0.2% instances / +2.1% glows; E09 is unchanged. All are inside the ±5% gate and content stays above the 5% drop line.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged.

## Changes in this pass

- `src/`: no changes. D09 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs D09` → 11 stills + `survey.json`/`survey.md`; `void-probe.cjs D09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs D09` → 273 stations / 36 targets / 26 visible / 21 clear, `views/sightline.json` + 4 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added D09 and left the 24 existing baseline entries **byte-identical** (25 total); `REGRESSION_MODE=compare` → **overall PASS**, D09 row 319 / 310,028 top, 284 / 304,352 overview, 2,607 / 116 / 48 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 25-sector probe measures **39 seams · 6,045/6,045 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The two new seams are `x@320 D09/E09` (155/155, −0.38 … 93.82) and `z@−640 D09/D10` (155/155, −0.38 … 76.34); D09's other edges face the still-unbuilt C09 and D08, so they are not seams yet. The stitched plates remain 2,405 calls / 1,296,892 tris (top) and 3,743 / 1,807,468 (overview), because the acceptance adds no geometry.
