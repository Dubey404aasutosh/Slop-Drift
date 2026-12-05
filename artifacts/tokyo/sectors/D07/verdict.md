# D07 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses D07 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **2 instances**, **0 solids** (0 crossing), **0 glows**, **1 city tiles** (1 shared → **1** instanced meshes / **74** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in D07 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-1600 D06/D07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@0 C07/D07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@320 D07/E07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-1280 D07/D08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 283; Mesh (MeshStandardMaterial): 6.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Outer backdrop north of `D08` carrying `2` peripheral city instances (`0` solids, `1` shared tile / `74` tris) along its eastern margin near `E07`; `void-probe` hits `283` `Tokyo city floor` (`-0.38 m`) and `6` apron `Mesh` cells (`-0.35 m`). Batch `street` (`road 6 s=8704, y=7.3 m, d=405 m`) on `views/zone/sheet.jpg` shows the elevated `E07` viaduct parapet and lit skyline across the covered apron.
- Nearest road / station / distance: nearest edge-probe station is **road 2 s=8064** (127.2 m from sector bounds, 349.8 m from sector centre, via `edge-n`); batch `street` shot from road 6 s=8704 (y=7.3 m, d=405 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **169** road stations sampled (range 103.2–299.4 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 6084). All 169 sampled stations within 300 m (`road 2` / `road 6` bores and distant elevated spans behind building frontage) are `instanced`-blocked (`6,084` checks, `0 visible / 0 clear`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 105 | 230,614 | 900 / 750,000 |
| survey | clay | 103 | 229,862 | 900 / 750,000 |
| survey | plan | 105 | 230,614 | 900 / 750,000 |
| survey | overview | 51 | 200,910 | 900 / 750,000 |
| batch | plan-clay | 62 | 208,856 | 900 / 750,000 |
| batch | overview | 51 | 200,910 | 900 / 750,000 |
| batch | street | 94 | 229,918 | 900 / 750,000 |
| sightline | edge-n | 172 | 310,902 | 900 / 750,000 |
| sightline | edge-s | 98 | 232,034 | 900 / 750,000 |
| sightline | edge-w | 88 | 243,328 | 900 / 750,000 |
| sightline | edge-e | 72 | 226,900 | 900 / 750,000 |

- Survey maxima: max calls **105** (`top`), max triangles **230,614** (`top`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| D07 | 105 → 105 | +0.0% | 230,614 → 230,614 | +0.0% | 51 → 51 | +0.0% | 200,910 → 200,910 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs D07` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-D07.txt`, `artifacts/tokyo/sectors/D07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs D07` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-D07.txt`, `artifacts/tokyo/void/D07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs D07` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-D07.txt`, `artifacts/tokyo/sectors/D07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
