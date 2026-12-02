# F09 — akihabara / core — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads / **392 stations in-sector** (215 expressway, 177 circuit): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. The only junction is the Midnight Circuit × Metropolitan Expressway crossing at (657.76, −823.13); the sweep does not flag it. Barrier edge: road 2, 73 raised stations, asphalt edge 8.5 m, shoulder rail at 9.55 m, 0 entrance openings, 0 gaps. 10 parking slots probed, 0 blocked (max ground gap 0.00 m; station range 1303–1591).
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **3,444 instances / 221 solids (9 crossing) / 62 glows / 10 slots** → 12 city tiles (10 shared) = **255 instanced meshes / 91,482 triangles**; shared road renderer 444 meshes / 433,290 triangles.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 109.4 m**.
- 158 cells answer on the −0.35 m coarse-ground apron (the interchange infield and service aprons), 2 on the −0.38 m base floor behind the frontage, and the rest on asphalt, sidewalks, roofs and facade caps up to 109.4 m. No missing ground tile, no z-fighting, no visible hole in any of the 13 survey stills or the 8 sightline/edge stills.

## 3 · Visual quality

- 13 survey stills (plus the unlabelled `plan-base`) and `views/sight-1/2/3/4.jpg` + `views/edge-n/s/w/e.jpg` reviewed.
- The sector carries the **Electric Town gateway** gantry over the Midnight Circuit at (951.85, −773.92) and the **Minato overlook** photo-point on the elevated Metropolitan Expressway at (787.95, −726.92, y 7.93). The street-level frontage is continuous and dense on both roads: Hoshino department store, Kitaguchi Books, ongaku kenkyujo, arcade interiors, ramen/izakaya, the gateway gantry and the elevated deck's lamps and barriers. Night lighting, signage and wet-asphalt materials read as the accepted Phase 2 treatment; no cartoon flatness, clipping or floating prop.
- The open infield inside the circuit hairpin is the interchange's sealed interior, not a missing block: 158 of 289 void cells answer on the covered −0.35 m apron, and the low blocks at its perimeter are the backs of the frontage buildings. The sightline audit from **522 road stations** (range 0–299.7 m) to the 36-point, 24 m-inset floor grid finds **28 visible / 16 clear**: 5 clear points are the circuit's own junction apron at z ≈ −827 (the road ahead from the western approach, `sight-1`), 10 are the covered infield low ground in the south half of the hairpin seen from the elevated expressway and the circuit's east arm (`sight-2`/`sight-3`), and 1 is a service alley between blocks on the north side (`sight-4`), where the ground is visible past a low wall with the distant skyline beyond. The infield is enclosed by the hairpin and the expressway, is not street frontage, and reads as a dark sealed interior at night; the overlook's eye-height view is the skyline (`night-elevated`), not the apron. No bare plain, floating prop or prop in a carriageway is visible in the 21 plates.
- The four eye-height edge stills show continuous frontage or barriers on every side. The `top`/`clay`/`plan` plates show the hairpin, the elevated expressway and the built frontage fully formed; no gap in the road surface, no missing ground tile, and no tree, lamp or signal in a carriageway (placement audit 0 intrusions).

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | F09 | G09 (east) | F10 (south) |
| --- | --- | --- | --- |
| top | **447 / 395,896** | 473 / 370,050 | 476 / 435,952 |
| overview | **414 / 434,882** | 500 / 451,776 | 504 / 487,410 |

- F09's own stills: top 447 / 395,896, overview 414 / 434,882, street 352–543 / 357,350–528,072, landmark 562–613 / 474,016–535,326. The sector is a Phase 0 build; this pass adds no geometry, so the counts are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting F09 adds no geometry, so every neighbour count is unchanged from the 22-sector state. The compare run still carries the H10-era deltas: G10 +4.7% / +3.3% top and +2.2% / +1.4% overview; H11 +2.4% / +1.7% and +2.9% / +1.0%; F10 +0.8% / +1.0% top and +0.8% / +4.2% overview (the F10 overview triangles see the H10 fill). All are inside the ±5% gate and content is unchanged.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged.

## Changes in this pass

- `src/`: no changes. F09 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs F09` → 13 stills + `survey.json`/`survey.md`; `void-probe.cjs F09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs F09` → 522 stations / 36 targets / 28 visible / 16 clear, `views/sightline.json` + 4 sight + 4 edge stills; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added F09 and left the 22 existing baseline entries **byte-identical** (23 total); `REGRESSION_MODE=compare` → **overall PASS**, F09 row 447 / 395,896 top, 414 / 434,882 overview, 3,444 / 221 / 62 content, 19/19 aprons, 9,037/9,037. The compare run's H10-era deltas (G10, H11, F10) are unchanged and inside the ±5% gate; F09 adds no geometry.
- Stitch: the 23-sector probe measures **35 seams · 5,425/5,425 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The two new seams are `z@−640 F09/F10` (155/155, −0.38 … 56.1) and `x@960 F09/G09` (155/155, −0.35 … 111.3); F09's other edges face the still-unbuilt E09 and F08, so they are not seams yet. The stitched plates remain 2,405 calls / 1,296,892 tris (top) and 3,743 / 1,807,468 (overview), because the acceptance adds no geometry.
