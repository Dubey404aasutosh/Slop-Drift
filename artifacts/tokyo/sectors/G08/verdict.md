# G08 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses G08 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **90 instances**, **9 solids** (5 crossing), **0 glows**, **7 city tiles** (6 shared → **158** instanced meshes / **36,056** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **6** owned/probed in G08 (**6** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-960 G08/G09 (155/155 covered, 0 voids, 0 sinks, y -0.38..73.94); x@1280 G08/H08 (155/155 covered, 0 voids, 0 sinks, y -0.35..99.12); z@-1280 G07/G08 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35); x@960 F08/G08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 70.15 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 121; Tokyo city floor (MeshStandardMaterial): 168.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/sight-1.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Eastern Z06 backdrop bordering `H08` (`90` instances, `9` sector solids / `6` FR-003 owned, `0` glows) covered by `-0.38/-0.35 m` ground and peripheral tower roofs up to `70.15 m`. `views/sight-1.jpg` shows an enclosed brick service alley between illuminated game-hall/konbini storefronts opening toward the distant lit blocks over continuous pavement and covered apron.
- Nearest road / station / distance: nearest edge-probe station is **road 8 s=812** (31.4 m from sector bounds, 191.4 m from sector centre, via `edge-e`); batch `street` shot from road 8 s=784 (y=3.2 m, d=188.5 m); clear sightlines arrive from road 0 s=1536 (y=0 m, d=158.7 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **446** road stations sampled (range 0.4–299.7 m) across 36 grid targets → **1 visible / 1 clear** (blocker hits: `instanced`: 15433, `RoadAsphalt sector`: 192, `RoadMarkings sector`: 2, `RoadShouldersAndVerges sector`: 10). 446 stations sampled within 300 m produce `1 visible / 1 clear` sightline from `road 0 s=1536` (`d=158.7 m`), passing through an alleyway slot onto the covered `-0.35 m` ground with no unlit hole.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 301 | 335,742 | 900 / 750,000 |
| survey | clay | 299 | 334,990 | 900 / 750,000 |
| survey | plan | 301 | 335,742 | 900 / 750,000 |
| survey | overview | 299 | 363,858 | 900 / 750,000 |
| batch | plan-clay | 260 | 318,144 | 900 / 750,000 |
| batch | overview | 299 | 363,858 | 900 / 750,000 |
| batch | street | 278 | 370,206 | 900 / 750,000 |
| sightline | sight-1 | 315 | 347,760 | 900 / 750,000 |
| sightline | edge-n | 392 | 381,850 | 900 / 750,000 |
| sightline | edge-s | 304 | 308,050 | 900 / 750,000 |
| sightline | edge-w | 347 | 375,524 | 900 / 750,000 |
| sightline | edge-e | 291 | 371,832 | 900 / 750,000 |

- Survey maxima: max calls **301** (`top`), max triangles **363,858** (`overview`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| G08 | 301 → 301 | +0.0% | 335,742 → 335,742 | +0.0% | 299 → 299 | +0.0% | 363,858 → 363,858 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs G08` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-G08.txt`, `artifacts/tokyo/sectors/G08/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs G08` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-G08.txt`, `artifacts/tokyo/void/G08.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs G08` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-G08.txt`, `artifacts/tokyo/sectors/G08/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
