# B11 — shibuya / core — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 3 roads: road 7 District link (s 1335.3–1665.2; y 0–0 m, 333.39 m); road 1 Shibuya Neon Circuit (s 430–538.8, 1725.2–1762.6; y 0–0 m, 152.94 m); road 6 Grand Tokyo Tour (s 6081.1–6189.8; y -1.24–-0.11 m, 112.19 m).
- Road probes: **294 stations in-sector** (District link (165 st), Shibuya Neon Circuit (74 st), Grand Tokyo Tour (55 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **0**.
- Barrier edge: **0** raised bridge/tunnel barrier edges required on flat at-grade carriageways (0 misses).
- Parking slots: **5** probed, **0** blocked (max ground gap **0.00 m**, station range **439–1751**).
- Terminal gates: **0** in sector.
- Content & tiles: **3,153 instances**, **182 solids** (31 crossing), **68 glows**, **8 city tiles** (7 shared → **176** instanced meshes / **79,132** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **171** owned/probed in B11 (**166** self, **5** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@-320 B11/C11 (155/155 covered, 0 voids, 0 sinks, y -0.35..103.86); z@-320 B10/B11 (155/155 covered, 0 voids, 0 sinks, y -0.38..91.65); x@-640 A11/B11 (155/155 covered, 0 voids, 0 sinks, y -0.38..67.11); z@0 B11/B12 (155/155 covered, 0 voids, 0 sinks, y -0.38..45.42).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z06 has no water).
- Surface range: **-0.38 to 99.65 m**.
- Materials: `MeshStandardMaterial`: 287, `MeshBasicMaterial`: 2.
- Surfaces hit: Mesh (MeshStandardMaterial): 259; Tokyo city floor (MeshStandardMaterial): 13; RoadAsphalt sector (MeshStandardMaterial): 14; Mesh (MeshBasicMaterial): 2; RoadMarkings sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z06/contact.jpg`, `views/zone/sheet.jpg`, `street-back.jpg`, `street-forward.jpg`, `road-6-6135.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `top.jpg`, `clay.jpg`, `plan.jpg`, `overview.jpg`, `road-7-1500.jpg`, `road-1-484.jpg`, `road-6-6135.jpg`, `road-1-1744.jpg`, `street-forward.jpg`, `street-back.jpg`, `street-left.jpg`, `street-right.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/edge-e.jpg`).
- Scene observation: Core triple-corridor hub combining `road 7` District link (`s=1335.3..1665.2, y=0 m`), `road 1` (`s=430..538.8` and `1725.2..1762.6, y=0 m`), and the emerging `road 6` underpass (`s=6081.1..6189.8, y=-1.24..-0.11 m`; `5` parking slots, `3,153` instances, `68` glows). `street-back.jpg` (`704 calls / 584,544 tris` post-cull, down from `770,404`), `street-forward.jpg`, and `views/sight-1.jpg` show clean deep neon street canyons and parkade approach (`C11` border). Note: `road-6-6135.jpg` (`up: 4.0 m`) sits over the `-0.38 m` floor sheet at the ramp mouth (`Z03` `G02` pattern); `street-forward` inside the corridor shows solid asphalt.
- In-sector / nearest stations: 294 in-sector road stations; nearest edge-probe origins span `edge-n` road 1 s=540, `edge-s` road 7 s=1528, `edge-w` road 6 s=6240, `edge-e` road 7 s=1332.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **741** road stations sampled (range 0–299.3 m) across 36 grid targets → **31 visible / 21 clear** (blocker hits: `instanced`: 9692, `RoadShouldersAndVerges sector`: 17, `RoadAsphalt sector`: 440, `Guardrails sector`: 4). 741 stations within 300 m produce `31 visible / 21 clear` (`10` `solidBlocked`) along surface `road 1` (`s=1688..1752`) looking across the covered central courtyard apron (`-0.38..-0.35 m`) toward `B10/B12`.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 596 | 529,206 | 900 / 750,000 |
| survey | clay | 594 | 528,454 | 900 / 750,000 |
| survey | plan | 596 | 529,206 | 900 / 750,000 |
| survey | overview | 500 | 456,638 | 900 / 750,000 |
| survey | road-7-1500 | 267 | 349,744 | 900 / 750,000 |
| survey | road-1-484 | 329 | 353,538 | 900 / 750,000 |
| survey | road-6-6135 | 359 | 366,152 | 900 / 750,000 |
| survey | road-1-1744 | 448 | 474,926 | 900 / 750,000 |
| survey | street-forward | 257 | 349,134 | 900 / 750,000 |
| survey | street-back | 704 | 584,544 | 900 / 750,000 |
| survey | street-left | 407 | 452,202 | 900 / 750,000 |
| survey | street-right | 405 | 386,154 | 900 / 750,000 |
| batch | plan-clay | 553 | 505,906 | 900 / 750,000 |
| batch | overview | 500 | 456,638 | 900 / 750,000 |
| batch | street | 257 | 349,134 | 900 / 750,000 |
| sightline | sight-1 | 686 | 584,672 | 900 / 750,000 |
| sightline | sight-2 | 668 | 578,400 | 900 / 750,000 |
| sightline | sight-3 | 696 | 613,438 | 900 / 750,000 |
| sightline | sight-4 | 494 | 457,468 | 900 / 750,000 |
| sightline | edge-n | 355 | 373,860 | 900 / 750,000 |
| sightline | edge-s | 545 | 509,040 | 900 / 750,000 |
| sightline | edge-w | 644 | 554,920 | 900 / 750,000 |
| sightline | edge-e | 391 | 415,934 | 900 / 750,000 |

- Survey maxima: max calls **704** (`street-back`), max triangles **584,544** (`street-back`) — well below the accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194; Z06 zone max `B11 street-back` 704 calls and `A11 street-left` 584,964 tris).
- 138-sector regression (`REGRESSION_MODE=compare`): **PASS** (`| B11 | 596 → 596 | +0.0% | 529,206 → 529,206 | +0.0% | 500 → 500 | +0.0% | 456,638 → 456,638 | +0.0% |`).

## Changes in this pass

- Render-only horizon cull for distant `RoadView` split road-sector tiles (`src/render/tokyoRoads.js` records `{ mesh, cx, cz, r }` on `view.sectorTiles`; `src/render/RoadView.js` adds `update(pos)` with `maxD = 1800 + Math.max(0, pos.y - 40) * 45` and clears `sectorTiles` on `dispose()`; `src/core/Game.js` passes `roads: this.roads` to `TokyoCity`; `src/render/TokyoCity.js` stores `this.roads` and calls `this.roads?.update?.(pos)` inside `update(...)`). Zero geometry/collider/instance changes; resolves Gate 4 overflows in Z06 (`A11 street-left`, `B11 street-back`) with zero regression impact across all 117 previously accepted sectors.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B11` → exit 0 (`artifacts/tokyo/zones/Z06/log-survey-B11.txt`, `artifacts/tokyo/sectors/B11/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B11` → exit 0 (`artifacts/tokyo/zones/Z06/log-void-B11.txt`, `artifacts/tokyo/void/B11.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B11` → exit 0 (`artifacts/tokyo/zones/Z06/log-sight-B11.txt`, `artifacts/tokyo/sectors/B11/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z06/log-solid-probe.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 21/21 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (138 sectors) → PASS; `node artifacts/tokyo/stitch-probe.cjs` → 250 seams, 38,750/38,750 covered, 0 voids, 0 sinks.
