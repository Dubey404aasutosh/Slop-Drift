# A09 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 6781.1–7161.7; y -9–-9 m, 384.15 m).
- Road probes: **191 stations in-sector** (Grand Tokyo Tour (191 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge (road 6 Grand Tokyo Tour): **96** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **1,356 instances**, **0 solids** (0 crossing), **15 glows**, **8 city tiles** (6 shared → **62** instanced meshes / **33,790** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in A09 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3): z@-960 A08/A09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@-640 A09/B09 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-640 A09/A10 (155/155 covered, 0 voids, 0 sinks, y -0.35..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to -0.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 19; Mesh (MeshStandardMaterial): 270.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-6-6971.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/sight-1.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Western subterranean `road 6` leg (`s=6781.1..7161.7, y=-9 m`, `1,356` instances, `15` glows, `0` solids) sealed under `-0.38/-0.35 m` ground. `street-forward.jpg` confirms `cc22e54` tunnel finishes: flush ceiling luminaires, clean 1.2 m wall-joint overlaps, teal wall band, flush `EXIT` sign, and continuous guardrails; `views/sight-1.jpg` confirms the surface alley slot between brick courtyard and yakitori shopfront.
- In-sector / nearest stations: 191 in-sector road stations; nearest edge-probe origins span `edge-n` road 6 s=7076, `edge-s` road 6 s=6800, `edge-w` road 6 s=6876, `edge-e` road 6 s=7048.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **199** road stations sampled (range 0–296.3 m) across 36 grid targets → **5 visible / 2 clear** (blocker hits: `instanced`: 6374, `Guardrails sector`: 5). 199 stations sampled within 300 m yield `5 visible / 2 clear` points (`3` `solidBlocked`) looking across from surface `road 1` (`s=1112, d=88.6 m`) onto the solid `-0.35/-0.38 m` apron toward the distant skyline.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 161 | 270,914 | 900 / 750,000 |
| survey | clay | 159 | 270,162 | 900 / 750,000 |
| survey | plan | 161 | 270,914 | 900 / 750,000 |
| survey | overview | 70 | 220,554 | 900 / 750,000 |
| survey | road-6-6971 | 98 | 231,920 | 900 / 750,000 |
| survey | street-forward | 99 | 232,032 | 900 / 750,000 |
| survey | street-back | 156 | 270,416 | 900 / 750,000 |
| survey | street-left | 31 | 183,880 | 900 / 750,000 |
| survey | street-right | 403 | 438,914 | 900 / 750,000 |
| batch | plan-clay | 117 | 248,948 | 900 / 750,000 |
| batch | overview | 70 | 220,554 | 900 / 750,000 |
| batch | street | 99 | 232,032 | 900 / 750,000 |
| sightline | sight-1 | 92 | 231,886 | 900 / 750,000 |
| sightline | edge-n | 156 | 267,248 | 900 / 750,000 |
| sightline | edge-s | 78 | 213,378 | 900 / 750,000 |
| sightline | edge-w | 85 | 220,704 | 900 / 750,000 |
| sightline | edge-e | 129 | 259,568 | 900 / 750,000 |

- Survey maxima: max calls **403** (`street-right`), max triangles **438,914** (`street-right`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| A09 | 161 → 161 | +0.0% | 270,914 → 270,914 | +0.0% | 70 → 70 | +0.0% | 220,554 → 220,554 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A09` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-A09.txt`, `artifacts/tokyo/sectors/A09/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A09` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-A09.txt`, `artifacts/tokyo/void/A09.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A09` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-A09.txt`, `artifacts/tokyo/sectors/A09/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
