# D11 — Shibuya east / core — acceptance

Verdict: **pass** (2026-12-01, High, 1280×720).

## 1 · Structure, physics, collision

- 236 stations probed on 3 roads, each at the centreline **and both wheel lines** (half-width − 1.1 m).
- 0 obstacle hits · 0 barrier intrusions into the drivable corridor · 0 wheel-line ground gaps · 0 centreline height mismatches · 0.00 m max sink · 0 off-road samples.
- 17 same-height junction overlaps, all benign (another carriageway owns the same ground height at the crossings of roads 0/7 and 0/1). 0 height mismatches confirms none is a step.
- No terminal road ends in this sector: roads 7, 0 and 1 all run through into neighbouring sectors, so there is no end barrier to probe.
- 5 parking slots probed (9 points each), 0 blocked, 0 ground gaps; all on road 0 at ±7.95 m.
- The probe pass exposed a malformed instanced mesh at the Shibuya Central gateway: the sign was the only mesh in the sector with no position attribute. Root cause was the `part()` argument order — `'box'` was passed as the tint and `Math.PI/2` as the shape, so `CityBatch` built an InstancedMesh on an empty default geometry and the 9.2 m gateway sign rendered nothing. Added the missing `0xffffff` tint; the same defect existed on the road 2 speed-camera sign and was fixed with it. The survey now reports no skipped meshes.
- Regression: `node tests/tokyo.test.mjs` and `node tests/tokyo-sectors.test.mjs` pass.

## 2 · Void

- `top`, `plan`, `clay`, `overview` and all eye-level stills reviewed against the sector bounds.
- The large near-black stepped area filling the east half of D11 in `top`/`plan` is the **harbour basin inside the Bay Run**, not a hole or a backdrop roof. `clay` renders it as a continuous unbroken sheet, and the shoreline carries the quay coping, safety parapet and waterfront lamps. `crossing-ne` looks across the same water to the far shore skyline.
- No driveable or visible void: all 3 roads stay on continuous ground for the full 479.46 m of carriageway in-sector, with 0 off-road samples and no open end. The basin is outside the carriageway and closed by the quay wall.
- City floor remains continuous under every block; the dark waterfront is water, not missing geometry.

## 3 · Visual quality

- 18 JPEGs (17 captures + the unlabelled plan plate) reviewed: top/plan/clay/overview diagnostics, 3 road-span views, the gateway approach, the scramble plan plus 4 eye-level corner views, and 4 street panoramas.
- The scramble reads correctly from all four approaches: ladder crossings, stop bars, lane arrows, curbs, signals and street furniture are all in place; no z-fighting or floating props.
- Shopfront neon, lit interiors, wet asphalt, lane paint, parked/moving traffic and the waterfront skyline carry the same detail level as accepted C10/C11; the shared facade kit is unchanged.
- The repaired gateway now reads as a supported 9.2 m sign over road 0 — `渋谷中央通り / SHIBUYA CENTRAL` on its dark-red panel, posts outside the carriageway at 4.4 m lit columns. No floating geometry.

## 4 · Performance

Fixed-pose comparison against the two accepted neighbours at identical survey settings. The Phase 0 per-sector baseline is Low quality at 942×504 in a different chase pose, so it is not directly comparable to these High 1280×720 plates.

| View | C10 (accepted) | C11 (accepted) | D11 |
| --- | --- | --- | --- |
| top | 547 / 465,950 | 658 / 557,596 | **502 / 476,600** |
| overview | 475 / 449,914 | 584 / 497,610 | **485 / 443,316** |

- D11 has the fewest draw calls of the three at the top pose and the lowest triangle count at overview; it sits inside the accepted Shibuya pack with no sector-specific hotspot.
- Content: 2,443 instances / 164 solids (29 crossing) / 62 glows → 6 city tiles (3 shared) = 117 instanced meshes / 50,638 triangles. The low tile share is the harbour: the land frontage is carried by shared tiles, not duplicated per sector.
- Shared road renderer: 445 meshes intersect the sector / 433,302 triangles, the same whole-map cost carried by C10/C11; merging it remains a global optimisation, not a D11 edit.
- No optimisation was added or removed in this pass. The gateway fix replaces an existing (empty) instanced mesh, so draw count is unchanged and the visible sign costs 12 triangles.

## Changes in this pass

- `src/render/TokyoCity.js` — restored the missing tint argument on the Shibuya Central gateway sign and the road 2 speed-camera sign (`0xffffff`), so both build as valid box geometry instead of an empty InstancedMesh.
- `artifacts/tokyo/sector-survey.cjs` — defensive triangle counting with a skipped-mesh report (attributes, material, first instance position); added a generic landmark approach still so a gateway can no longer pass unseen.
- Harness run: `node artifacts/tokyo/sector-survey.cjs D11` → 17 stills + `survey.json` + `survey.md`. Re-run after the sign fix and after the landmark view was added; all structural totals identical across runs.
