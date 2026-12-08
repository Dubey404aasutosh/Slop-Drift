# E09 — minato / core — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 3 roads / **261 stations in-sector** (158 circuit, 72 tour, 31 expressway): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. The one junction within 45 m is the Midnight Circuit × Metropolitan Expressway crossing at (657.76, −823.13), 179 m from the centre in F09; the sweep does not flag it. Barrier edges: road 6, 14 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps; road 2, 9 raised stations, edge 8.5 m, rail at 9.55 m, 0 openings, 0 gaps. 10 parking slots probed, 0 blocked (max ground gap 0.00 m; station range 951–1239).
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **2,966 instances / 185 solids (9 crossing) / 58 glows / 10 slots** → 11 city tiles (8 shared) = **217 instanced meshes / 70,704 triangles**; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 92.28 m**.
- 180 cells answer on the −0.35 m coarse-ground apron of the Minato landmark plaza, 38 on the −0.38 m base floor of the same open ground (a 3 cm step under one dark surface), 13 on asphalt/sidewalks, and the rest on roofs and facade caps up to 92.28 m. No missing ground tile, no z-fighting, no visible hole in any of the 11 survey stills or the 8 sightline/edge stills.

## 3 · Visual quality

- 11 survey stills (plus the unlabelled `plan-base`) and `views/sight-1/2/3/4.jpg` + `views/edge-n/s/w/e.jpg` reviewed.
- The sector is the Minato landmark ground: the Tokyo Tower lattice stands lit on its square plinth inside a low-walled forecourt, with the open plaza around it reading as a dark night park and the skyline beyond. The two street corridors are continuous and dense — arcade, konbini, Tsukibaki Coffee, Kitaguchi Books, izakaya/ramen lanterns, the Bayshore Route gantry and the lit underpass — with the accepted Phase 2 night materials and signage; no cartoon flatness, clipping or floating prop.
- The sightline audit from **430 road stations** (range 0–300 m) to the 36-point, 24 m-inset floor grid finds **33 visible / 25 clear**. All 25 clear points lie on the designed open landmark ground: 4 on the north inset row beside the expressway underpass, 3 at z ≈ −827, 6 at z ≈ −772.8, 6 at z ≈ −718.4 and 6 at z ≈ −664, seen from the circuit's western approach (d 67–164 m) and the underpass. They are the tower forecourt/plaza itself, covered at −0.35/−0.38 m and enclosed by kerbs, low walls and frontage; the tower stills (`sight-1`/`sight-3`/`sight-4`) show the lit lattice over the plaza with the skyline beyond, and `sight-2` shows the underpass retaining wall. No bare unfinished plain, missing block or prop in a carriageway is visible in the 19 plates.
- The four eye-height edge stills show continuous frontage, walls or barriers on every side. The `top`/`clay`/`plan` plates show the circuit, the tour and expressway approaches, the tower plinth and the built frontage fully formed; placement audit 0 intrusions.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | E09 | E10 (south) | F09 (east) |
| --- | --- | --- | --- |
| top | **449 / 361,932** | 378 / 373,752 | 447 / 395,896 |
| overview | **448 / 371,528** | 446 / 430,154 | 414 / 434,882 |

- E09's own stills: top 449 / 361,932, overview 448 / 371,528, street 315–591 / 335,092–519,924, road 316–606 / 346,416–548,510. The sector is a Phase 0 build; this pass adds no geometry, so the counts are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting E09 adds no geometry, so every neighbour count is unchanged from the 23-sector state. The compare run still carries the H10-era deltas: E10 +0.3% top draws, +0.7% overview draws and +0.1% overview triangles, content +0.3% instances / −1.6% glows; G10, H11 and F10 are unchanged from the F09 record. All are inside the ±5% gate and content stays above the 5% drop line.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged.

## Changes in this pass

- `src/`: no changes. E09 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs E09` → 11 stills + `survey.json`/`survey.md`; `void-probe.cjs E09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs E09` → 430 stations / 36 targets / 33 visible / 25 clear, `views/sightline.json` + 4 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added E09 and left the 23 existing baseline entries **byte-identical** (24 total); `REGRESSION_MODE=compare` → **overall PASS**, E09 row 449 / 361,932 top, 448 / 371,528 overview, 2,966 / 185 / 58 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 24-sector probe measures **37 seams · 5,735/5,735 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The two new seams are `x@640 E09/F09` (155/155, −0.38 … 86.78) and `z@−640 E09/E10` (155/155, −0.38 … −0.35); E09's other edges face the still-unbuilt D09 and E08, so they are not seams yet. The stitched plates remain 2,405 calls / 1,296,892 tris (top) and 3,743 / 1,807,468 (overview), because the acceptance adds no geometry.
