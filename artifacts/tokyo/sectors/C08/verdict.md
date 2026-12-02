# C08 — tour / tour — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road / **160 stations in-sector** (Grand Tokyo Tour, the deep cut-and-cover bore at y −8.18 … −4.10): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edge: road 6, 80 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **980 instances / 0 solids / 5 glows / 0 slots** → 4 city tiles (3 shared) = **16 instanced meshes / 6,028 triangles**; shared road renderer 444 meshes / 433,290 triangles. The instances are the bore's recessed ceiling panels, wall band, rails and portal fixtures; the sector owns no surface buildings or frontage props.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 2.00 m**.
- 202 cells answer on the −0.35 m coarse-ground apron, 76 on the −0.38 m base city floor, and 11 are the stepped cut-and-cover roof/portal cells above the bore (−0.03 … 2.00 m). No missing ground tile, no z-fighting, no visible hole in any of the 9 survey stills, the 4 edge stills or the 3 surface stills.

## 3 · Visual quality

- 9 survey stills (`top`, `clay`, `plan`, `overview`, `road-6-7725`, `street-forward/back/left/right`), `views/edge-n/s/w/e.jpg`, `views/sight-1.jpg` and `views/surface-road0.jpg`, `surface-parkade-top.jpg`, `surface-oblique.jpg` reviewed.
- The driveable content is the **deep Grand Tokyo Tour bore**: a clean, ceiling-lit tunnel with concrete walls, a continuous wall light band, guard rails on both shoulders, recessed ceiling panels and the lit portal/city visible at the ends. `road-6-7725` and `street-forward/back` show the bore and its lighting; the side stills show the wall band and rail. No clipping, floating prop or prop in the carriageway. The bore is the same accepted treatment as C09 and the rest of the tour route.
- The surface above the bore is the **far-shore backlot**: 202 coarse-ground cells and 76 base-floor cells, bounded by the C09 shore plain to the south and the skyline beyond. It is the accepted E11/F11/F12/G11/G12/H11/H12/C09 exposed-floor backdrop — a dark night plain above a covered tunnel, not a missing block or a hole. It is not driveable and cannot be reached from the bore. The parkade top-deck and oblique stills show it as a dark band below the skyline; the road-0 stills show it hidden behind the D09/Shibuya frontage, with only a narrow dark street canyon reading at the end of the block.
- The sightline audit from **142 road stations** (range 0–299.5 m) to the 36-point, 24 m-inset floor grid finds **5 visible / 1 clear**. The four blocked visible points are the surface targets seen from the bore station and stopped by the tunnel roof; the one clear point is the surface plain seen from road 0 far outside the sector, and the matching still (`views/sight-1.jpg`) shows it as the dark end of the street canyon behind the frontage, not a bare interior surface. No other visual defect found.
- The four eye-height edge stills show the tunnel bore (north/east) and its wall band/rail; the `top`/`clay`/`plan` plates show the bore, the stepped portal roof and the surrounding dark plain fully formed; placement audit 0 intrusions.

## 4 · Performance

Fixed-pose comparison against the accepted neighbour at identical survey settings:

| View | C08 | C09 (south) |
| --- | --- | --- |
| top | **119 / 236,668** | 232 / 282,410 |
| overview | **59 / 194,784** | 112 / 238,694 |

- C08's own stills: top 119 / 236,668, clay 117 / 235,916, plan 119 / 236,668, overview 59 / 194,784, road-6-7725 478 / 503,682, street 64–545 / 198,516–525,568. The sector is the lightest accepted sector: 16 instanced meshes / 6,028 triangles of its own, and the top/overview poses cull most of the surrounding map. The sector is a Phase 0 build; this pass adds no geometry, so the counts are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting C08 adds no geometry, so every neighbour count is unchanged from the 26-sector state. All previously accepted rows are byte-identical in the frozen baseline; all deltas are inside the ±5% gate.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. C08's very low draw count leaves ample headroom for the rest of the map.

## Changes in this pass

- `src/`: no changes. C08 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs C08` → 9 stills + `survey.json`/`survey.md`; `void-probe.cjs C08` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs C08` → 142 stations / 36 targets / 5 visible / 1 clear, `views/sightline.json` + 1 sight + 4 edge stills; a one-off surface look produced `views/surface-road0.jpg`, `surface-parkade-top.jpg` and `surface-oblique.jpg`; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added C08 and left the 26 existing baseline entries **byte-identical** (27 total); `REGRESSION_MODE=compare` → **overall PASS**, C08 row 119 / 236,668 top, 59 / 194,784 overview, 980 / 0 / 5 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 27-sector probe measures **42 seams · 6,510/6,510 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The new seam is `z@−960 C08/C09` (155/155, −0.38 … 2.72); C08's other edges face the still-unbuilt B08, D08 and C07, so they are not seams yet. The stitched plates remain 2,405 calls / 1,296,892 tris (top) and 3,743 / 1,807,468 (overview), because the acceptance adds no geometry.
