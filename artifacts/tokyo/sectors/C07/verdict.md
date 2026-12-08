# C07 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses C07 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in C07 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-1280 C07/C08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-1600 C06/C07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-320 B07/C07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@0 C07/D07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `views/edge-e.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Outer-ring `Tokyo city floor` (`-0.38 m`) backdrop immediately north of accepted anchor `C08` (`0` instances, `0` solids, `0` glows). Batch `street` (`road 6 s=8048, y=-2 m, d=618.4 m` inside the `C08` portal throat) and `views/edge-e.jpg` (`road 6 s=7688`) confirm the sealed tunnel wall plates, continuous guardrail, and flush `EXIT` sign.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=7500** (159.5 m from sector bounds, 378.9 m from sector centre, via `edge-w`); batch `street` shot from road 6 s=8048 (y=-2 m, d=618.4 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **65** road stations sampled (range 157.7–299.1 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 2340). All 65 sampled `road 6` stations in range lie inside the `C08` tunnel bore (`s=7500..7688`), producing `2,340` `instanced`-blocked checks (`0 visible / 0 clear`) with zero open-floor sightlines.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 63 | 198,168 | 900 / 750,000 |
| survey | clay | 61 | 197,416 | 900 / 750,000 |
| survey | plan | 63 | 198,168 | 900 / 750,000 |
| survey | overview | 18 | 172,054 | 900 / 750,000 |
| batch | plan-clay | 19 | 173,882 | 900 / 750,000 |
| batch | overview | 18 | 172,054 | 900 / 750,000 |
| batch | street | 100 | 224,002 | 900 / 750,000 |
| sightline | edge-n | 64 | 213,912 | 900 / 750,000 |
| sightline | edge-s | 57 | 204,384 | 900 / 750,000 |
| sightline | edge-w | 74 | 227,026 | 900 / 750,000 |
| sightline | edge-e | 54 | 199,130 | 900 / 750,000 |

- Survey maxima: max calls **63** (`top`), max triangles **198,168** (`top`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| C07 | 63 → 63 | +0.0% | 198,168 → 198,168 | +0.0% | 18 → 18 | +0.0% | 172,054 → 172,054 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs C07` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-C07.txt`, `artifacts/tokyo/sectors/C07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs C07` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-C07.txt`, `artifacts/tokyo/void/C07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs C07` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-C07.txt`, `artifacts/tokyo/sectors/C07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
