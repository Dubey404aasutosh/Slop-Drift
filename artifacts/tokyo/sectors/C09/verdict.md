# C09 — tour / tour — acceptance

Verdict: **pass** (2026-12-03, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road / **21 stations in-sector** (Grand Tokyo Tour, the covered cut-and-cover bore at y −4.05 … −3.51): 0 obstacle hits · 0 barrier intrusions · 0 wheel-line ground gaps · 0 terminal gates in the sweep · 0 centreline height mismatches · **0 same-height junction overlaps** · **0.00 m max sink** · 0 off-road samples. No dressed junction site lies within 45 m. Barrier edge: road 6, 11 raised stations, asphalt edge 8 m, shoulder rail at 9.05 m, 0 entrance openings, 0 gaps. No parking slots in-sector, no terminal road ends.
- Placement audit: 1,163/1,163 registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. FR-003 probe: **9,037/9,037** indexed solids present in their collision bucket, 8,758 answer as themselves, 279 are masked by a neighbour at the same depth, **0 no answer**; **214/214** declared colliders answer, 0 failing. `physicalCount === solidCount === 9,037`.
- Content: **246 instances / 0 solids / 1 glow / 0 slots** → 5 city tiles (3 shared) = **34 instanced meshes / 5,558 triangles**; shared road renderer 444 meshes / 433,290 triangles. The sector is almost entirely the tunnel structure and its lights; it owns no buildings or frontage props.
- `node tests/tokyo.test.mjs`, `tokyo-sectors.test.mjs` and `tokyo-placement.test.mjs` pass; `npm run build` passes.

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below −1.5 m**; surface range **−0.38 … 2.72 m**.
- 104 cells answer on the −0.35 m coarse-ground apron, 184 on the −0.38 m base city floor of the interior backlot behind the C08/C10/D09 frontage, and 1 on the cut-and-cover tunnel roof at 2.72 m. No missing ground tile, no z-fighting, no visible hole in any of the 9 survey stills, the 8 sightline/edge stills or the 3 surface stills.

## 3 · Visual quality

- 9 survey stills (`top`, `clay`, `plan`, `overview`, `road-6-7909`, `street-forward/back/left/right`), `views/sight-1/2/3/4.jpg` + `views/edge-n/s/w/e.jpg`, and `views/surface-parkade-top.jpg`, `surface-parkade-3f.jpg`, `surface-d09-edge.jpg` reviewed.
- The driveable content is the **covered Grand Tokyo Tour bore**: a clean, ceiling-lit tunnel with concrete walls, a continuous wall light band, guard rails on both shoulders, recessed ceiling panels and the lit city visible through the far portal. `road-6-7909` and `street-forward/back` show the bore and its portal; the side stills show the wall band and rail. No clipping, floating prop or prop in the carriageway.
- The surface above the bore is a large **interior backlot**: 184 void cells are the −0.38 m base city floor and 104 are the −0.35 m coarse-ground apron, enclosed by the C08/C10/D09 frontage and the B09 backdrop. This is the same exposed-floor backdrop treatment already accepted in E11, F11, F12, G11, G12, H11 and H12 — a dark night backlot behind an unbroken frontage, not a missing block or a hole. The parkade top-deck and 3F stills and the D09 edge still show it as a dark roofscape below the skyline; the 2.72 m surface structure is the tunnel roof. It is not driveable and cannot be reached from the tunnel.
- The sightline audit from **279 road stations** (range 0–299.9 m) to the 36-point, 24 m-inset floor grid finds **36 visible / 34 clear**. The clear points are the backlot itself, seen from the parkade (road 4) and the Shibuya/D09 roads over the enclosing frontage; the two blocked points are stopped by collision solids. This is the E11/F11/F12/G11/G12/H11/H12 backlot class, not a bare interior block: the stills show continuous frontage around it and the skyline beyond, and the driveable tunnel is fully enclosed. No other visual defect found.
- The four eye-height edge stills show the tunnel bore (north/east) and the dense Shibuya/D09 frontage (south/west); the `top`/`clay`/`plan` plates show the tunnel approach, the backlot and the surrounding built frontage fully formed; placement audit 0 intrusions.

## 4 · Performance

Fixed-pose comparison against the accepted neighbours at identical survey settings:

| View | C09 | C10 (south) | D09 (east) |
| --- | --- | --- | --- |
| top | **232 / 282,410** | 547 / 465,826 | 319 / 310,028 |
| overview | **112 / 238,694** | 475 / 449,802 | 284 / 304,352 |

- C09's own stills: top 232 / 282,410, overview 112 / 238,694, street 74–558 / 200,854–532,748, road-6-7909 536 / 532,748. The sector is the lightest in the accepted set: 34 instanced meshes / 5,558 triangles of its own, and the overview culls most of the surrounding map. The sector is a Phase 0 build; this pass adds no geometry, so the counts are unchanged from the pre-acceptance survey.
- Neighbour impact: accepting C09 adds no geometry, so every neighbour count is unchanged from the 25-sector state. C10's top triangle count and overview triangles differ from its 25-sector row by less than 0.01% (draw-call count and content identical), which is the renderer's frame-to-frame triangle jitter at the same pose; D09 is unchanged. All deltas are inside the ±5% gate.
- No sector-specific optimisation was added or removed; the shared tile cull, instancing and three-light glow pool are unchanged. C09's very low draw count leaves ample headroom for the rest of the map.

## Changes in this pass

- `src/`: no changes. C09 was built in Phase 0 and passes the four gates as-is; the survey, void, sightline and FR-003 probes found no structural, void, placement or performance defect.
- Harness: `node artifacts/tokyo/sector-survey.cjs C09` → 9 stills + `survey.json`/`survey.md`; `void-probe.cjs C09` → 289/289, 0 voids, 0 sinks; `sector-sightline.cjs C09` → 279 stations / 36 targets / 36 visible / 34 clear, `views/sightline.json` + 4 sight + 4 edge stills; a one-off surface look produced `views/surface-parkade-top.jpg`, `surface-parkade-3f.jpg` and `surface-d09-edge.jpg`; `solid-probe.cjs` → 9,037/9,037 and 214/214.
- Regression: `REGRESSION_MODE=accept` added C09 and left the 25 existing baseline entries **byte-identical** (26 total); `REGRESSION_MODE=compare` → **overall PASS**, C09 row 232 / 282,410 top, 112 / 238,694 overview, 246 / 0 / 1 content, 19/19 aprons, 9,037/9,037.
- Stitch: the 26-sector probe measures **41 seams · 6,355/6,355 rays covered · 0 voids · 0 sinks** (y −1.37 … 111.63). The two new seams are `x@0 C09/D09` (155/155, −0.38 … 3.2) and `z@−640 C09/C10` (155/155, −0.38 … −0.35); C09's other edges face the still-unbuilt B09 and C08, so they are not seams yet. The stitched plates remain 2,405 calls / 1,296,892 tris (top) and 3,743 / 1,807,468 (overview), because the acceptance adds no geometry.
