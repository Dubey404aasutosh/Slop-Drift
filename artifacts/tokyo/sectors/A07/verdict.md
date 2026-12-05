# A07 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses A07 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z06 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in A07 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3): z@-1600 A06/A07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-640 A07/B07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-1280 A07/A08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Empty dark outer-ring `Tokyo city floor` (`-0.38 m`) backdrop with `0` instances, `0` solids, and `0` glows. `views/zone/sheet.jpg` (`plan-clay`, `overview`, and `sector-interior` `street`), `contact.jpg`, and stitched plates confirm a continuous dark apron out to the lit Tokyo skyline cylinder with zero gaps, seams, or floating geometry.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=7384** (228.1 m from sector bounds, 454.1 m from sector centre, via `edge-n`); batch `street` uses `sector-interior` (sector-interior).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **39** road stations sampled (range 226.4–298.5 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 1404). Zero surface roads enter the 300 m radius; all 39 sampled `road 6` stations run underground in the `A08`/`B08` bore (`s=7268..7408`), so all `1,404` probes are blocked (`instanced`) with `0 visible / 0 clear` and no interior surface visible from any carriageway.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 60 | 196,936 | 900 / 750,000 |
| survey | clay | 58 | 196,184 | 900 / 750,000 |
| survey | plan | 60 | 196,936 | 900 / 750,000 |
| survey | overview | 16 | 172,412 | 900 / 750,000 |
| batch | plan-clay | 58 | 196,184 | 900 / 750,000 |
| batch | overview | 16 | 172,412 | 900 / 750,000 |
| batch | street | 28 | 181,572 | 900 / 750,000 |
| sightline | edge-n | 30 | 183,912 | 900 / 750,000 |
| sightline | edge-s | 30 | 183,630 | 900 / 750,000 |
| sightline | edge-w | 30 | 183,630 | 900 / 750,000 |
| sightline | edge-e | 28 | 182,816 | 900 / 750,000 |

- Survey maxima: max calls **60** (`top`), max triangles **196,936** (`top`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| A07 | 60 → 60 | +0.0% | 196,936 → 196,936 | +0.0% | 16 → 16 | +0.0% | 172,412 → 172,412 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A07` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-A07.txt`, `artifacts/tokyo/sectors/A07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A07` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-A07.txt`, `artifacts/tokyo/void/A07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A07` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-A07.txt`, `artifacts/tokyo/sectors/A07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
