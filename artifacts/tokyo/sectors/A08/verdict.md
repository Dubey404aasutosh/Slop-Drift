# A08 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 7165.1–7185.5; y -9–-9 m, 23.8 m).
- Road probes: **11 stations in-sector** (Grand Tokyo Tour (11 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 6 Grand Tokyo Tour): **6** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **212 instances**, **0 solids** (0 crossing), **1 glows**, **3 city tiles** (3 shared → **9** instanced meshes / **3,584** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in A08 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3): z@-1280 A07/A08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-640 A08/B08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-960 A08/A09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 206; Mesh (MeshStandardMaterial): 83.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Westernmost Z06 curve (`road 6` tunnel `s=7165.1..7185.5, y=-9 m`) under the unbroken `-0.38/-0.35 m` city floor (`212` instances, `1` glow, `0` solids). `street-forward.jpg` confirms `cc22e54` tunnel quality: flush twin-tube ceiling luminaires, flush brown `出口 EXIT` plate mounted cleanly in the teal stripe plane, sealed 1.2 m wall-joint overlap, and unbroken guardrail.
- In-sector / nearest stations: 11 in-sector road stations; nearest edge-probe origins span `edge-n` road 6 s=7272, `edge-s` road 6 s=7076, `edge-w` road 6 s=7092, `edge-e` road 6 s=7280.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **92** road stations sampled (range 0–293.5 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 3312). All 92 tunnel stations within 300 m lie underground inside the enclosed `road 6` bore (`0 visible / 0 clear`).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 88 | 213,246 | 900 / 750,000 |
| survey | clay | 86 | 212,494 | 900 / 750,000 |
| survey | plan | 88 | 213,246 | 900 / 750,000 |
| survey | overview | 39 | 191,160 | 900 / 750,000 |
| survey | street-forward | 96 | 232,576 | 900 / 750,000 |
| survey | street-back | 193 | 281,484 | 900 / 750,000 |
| survey | street-left | 39 | 189,408 | 900 / 750,000 |
| survey | street-right | 366 | 404,172 | 900 / 750,000 |
| batch | plan-clay | 45 | 192,792 | 900 / 750,000 |
| batch | overview | 39 | 191,160 | 900 / 750,000 |
| batch | street | 96 | 232,576 | 900 / 750,000 |
| sightline | edge-n | 35 | 188,474 | 900 / 750,000 |
| sightline | edge-s | 40 | 191,828 | 900 / 750,000 |
| sightline | edge-w | 37 | 190,160 | 900 / 750,000 |
| sightline | edge-e | 35 | 188,474 | 900 / 750,000 |

- Survey maxima: max calls **366** (`street-right`), max triangles **404,172** (`street-right`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| A08 | 88 → 88 | +0.0% | 213,246 → 213,246 | +0.0% | 39 → 39 | +0.0% | 191,160 → 191,160 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A08` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-A08.txt`, `artifacts/tokyo/sectors/A08/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A08` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-A08.txt`, `artifacts/tokyo/void/A08.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A08` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-A08.txt`, `artifacts/tokyo/sectors/A08/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
