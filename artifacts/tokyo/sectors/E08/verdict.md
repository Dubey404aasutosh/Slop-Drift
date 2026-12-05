# E08 — expressway / highway — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 6 Grand Tokyo Tour (s 8429.2–8789.4; y 2.6–8.42 m, 363.79 m); road 2 Metropolitan Expressway (s 8528.4–8858.2; y -6.89–-2.07 m, 333.24 m).
- Road probes: **345 stations in-sector** (Grand Tokyo Tour (181 st), Metropolitan Expressway (164 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 6 Grand Tokyo Tour): **91** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Barrier edge (road 2 Metropolitan Expressway): **82** samples, asphalt half-width **8.5 m**, barrier span **9.55–9.55 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **1,559 instances**, **55 solids** (5 crossing), **19 glows**, **7 city tiles** (6 shared → **146** instanced meshes / **25,418** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **52** owned/probed in E08 (**52** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-960 E08/E09 (155/155 covered, 0 voids, 0 sinks, y -0.38..97.61); z@-1280 E07/E08 (155/155 covered, 0 voids, 0 sinks, y -0.38..45.25); x@320 D08/E08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@640 E08/F08 (155/155 covered, 0 voids, 0 sinks, y -0.38..4.24).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 107.81 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 268; RoadAsphalt sector (MeshStandardMaterial): 10; Tokyo city floor (MeshStandardMaterial): 11.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `road-2-8693.jpg`, `road-6-8609.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-6-8609.jpg`, `road-2-8693.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Carries descending `road 6` (`s=8429.2..8789.4, y=8.42..2.6 m`) crossing over rising `road 2` tunnel/portal (`s=8528.4..8858.2, y=-6.89..-2.07 m`, `1,559` instances, `19` glows). `road-6-8609.jpg`, `road-2-8693.jpg`, and `views/zone/sheet.jpg` show solid parapets, crisp neon towers, and `cc22e54` tunnel portal walls; `views/sight-1.jpg` confirms `Torihachi` / `Tsukikage` storefronts and roadside trees framing the covered `-0.35 m` floor toward the skyline. A visual-only blade sign near the curved elevated parapet (`s≈8665`, `0` collider) matches the accepted `I01/I09` curve pattern.
- In-sector / nearest stations: 345 in-sector road stations; nearest edge-probe origins span `edge-n` road 6 s=8748, `edge-s` road 6 s=8460, `edge-w` road 6 s=8552, `edge-e` road 2 s=8708.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **381** road stations sampled (range 0–299.9 m) across 36 grid targets → **29 visible / 28 clear** (blocker hits: `instanced`: 5402, `Guardrails sector`: 21, `RoadAsphalt sector`: 234, `RoadShouldersAndVerges sector`: 6, `RoadMarkings sector`: 4, `Minato_lattice`: 1). Of 381 stations in 300 m range, `29` grid targets are visible and `28` are clear (plus `1` blocked by `Minato_lattice` / solid) from `road 0` stations in neighbouring core `D09/E09` (`s=736..856`, `d=183.4..299.9 m`), terminating cleanly on the covered `-0.35 m` apron.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 273 | 313,776 | 900 / 750,000 |
| survey | clay | 271 | 313,024 | 900 / 750,000 |
| survey | plan | 273 | 313,776 | 900 / 750,000 |
| survey | overview | 252 | 309,374 | 900 / 750,000 |
| survey | road-6-8609 | 223 | 273,354 | 900 / 750,000 |
| survey | road-2-8693 | 417 | 387,158 | 900 / 750,000 |
| survey | street-forward | 222 | 273,494 | 900 / 750,000 |
| survey | street-back | 429 | 402,154 | 900 / 750,000 |
| survey | street-left | 72 | 213,202 | 900 / 750,000 |
| survey | street-right | 386 | 412,466 | 900 / 750,000 |
| batch | plan-clay | 230 | 292,018 | 900 / 750,000 |
| batch | overview | 252 | 309,374 | 900 / 750,000 |
| batch | street | 222 | 273,494 | 900 / 750,000 |
| sightline | sight-1 | 295 | 331,642 | 900 / 750,000 |
| sightline | sight-2 | 257 | 306,456 | 900 / 750,000 |
| sightline | sight-3 | 241 | 294,320 | 900 / 750,000 |
| sightline | sight-4 | 240 | 299,616 | 900 / 750,000 |
| sightline | edge-n | 477 | 440,968 | 900 / 750,000 |
| sightline | edge-s | 226 | 283,750 | 900 / 750,000 |
| sightline | edge-w | 228 | 281,508 | 900 / 750,000 |
| sightline | edge-e | 192 | 274,494 | 900 / 750,000 |

- Survey maxima: max calls **429** (`street-back`), max triangles **412,466** (`street-right`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| E08 | 273 → 273 | +0.0% | 313,776 → 313,776 | +0.0% | 252 → 252 | +0.0% | 309,374 → 309,374 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E08` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-E08.txt`, `artifacts/tokyo/sectors/E08/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs E08` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-E08.txt`, `artifacts/tokyo/void/E08.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs E08` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-E08.txt`, `artifacts/tokyo/sectors/E08/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
