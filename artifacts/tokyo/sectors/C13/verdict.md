# C13 — core / shibuya — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 1 Shibuya Neon Circuit (s 2398.3–2666.8; y 0–0 m, 271.93 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **135 stations in-sector** (Shibuya Neon Circuit (135 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **8** probed in sector (**0** blocked, **0.00 m** max gap).
- Terminal gates: **0** in sector.
- Content & tiles: **2,294 instances**, **176 solids** (7 crossing), **60 glows**, **7 city tiles** (5 shared → **133** instanced meshes / **72,974** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **172** owned/probed in C13 (**160** self, **12** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@320 C12/C13 (155/155 covered, 0 voids, 0 sinks, y -0.35..37.79); x@-320 B13/C13 (155/155 covered, 0 voids, 0 sinks, y -0.38..36.94); x@0 C13/D13 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@640 C13/C14 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 58.1 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Mesh (MeshStandardMaterial): 169; RoadAsphalt sector (MeshStandardMaterial): 12; Mesh (MeshBasicMaterial): 1; RoadMarkings sector (MeshStandardMaterial): 1; Tokyo city floor (MeshStandardMaterial): 106.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-1-2533.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`).
- Scene observation: Active Shibuya `core` sector (`x -320..0, z 640..960`) carrying `Shibuya Neon Circuit` (`road 1`, `271.93 m`, `8` parking slots `0` blocked `0.00 m` max gap) as the circuit turns north toward `C12`. `top.jpg`, `overview.jpg`, `sheet.jpg`, and `views/sight-1.jpg` (`5v/2c` along `road 1`) confirm dense lit frontages, parked cars clear of driving lanes, and seamless joins north to `C12`, west to `B13`, south to `C14`, and east to `D13`.
- In-sector / nearest stations: 135 in-sector road stations; batch `street` uses `road 1 s=2533` (89.2 m, `in-sector`); edge-probe origins span `edge-n` road 1 s=2592 (edge 0 m), `edge-s` road 1 s=2540 (edge 0 m), `edge-w` road 1 s=2396 (edge 0 m), `edge-e` road 1 s=2612 (edge 0 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **257** road stations sampled (range 0–298.7 m) across 36 grid targets → **5 visible / 2 clear** (blocker kinds: `instanced`: 8471); hits: B13 road 1 s=2168 (d=250.5 m) → (-296, 398.4) [solid-blocked]; B13 road 1 s=2176 (d=297.3 m) → (-241.6, 398.4) [clear]; B13 road 1 s=2176 (d=351.7 m) → (-187.2, 398.4) [clear]; C13 road 1 s=2552 (d=172.1 m) → (-132.8, 561.6) [solid-blocked]; C13 road 1 s=2608 (d=121.1 m) → (-24, 452.8) [solid-blocked]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 303 | 372,419 | 900 / 750,000 |
| survey | clay | 301 | 371,667 | 900 / 750,000 |
| survey | plan | 303 | 372,419 | 900 / 750,000 |
| survey | overview | 343 | 395,969 | 900 / 750,000 |
| survey | road-1-2533 | 371 | 410,805 | 900 / 750,000 |
| survey | street-forward | 363 | 397,055 | 900 / 750,000 |
| survey | street-back | 381 | 393,463 | 900 / 750,000 |
| survey | street-left | 486 | 480,523 | 900 / 750,000 |
| survey | street-right | 225 | 280,595 | 900 / 750,000 |
| batch | plan-clay | 258 | 346,349 | 900 / 750,000 |
| batch | overview | 343 | 395,969 | 900 / 750,000 |
| batch | street | 363 | 397,055 | 900 / 750,000 |
| sightline | sight-1 | 385 | 427,287 | 900 / 750,000 |
| sightline | edge-n | 308 | 319,217 | 900 / 750,000 |
| sightline | edge-s | 232 | 288,089 | 900 / 750,000 |
| sightline | edge-w | 306 | 343,245 | 900 / 750,000 |
| sightline | edge-e | 297 | 315,733 | 900 / 750,000 |

- Sector maxima: overall max **486** calls (`survey street-left`, 480,523 tris) and **480,523** triangles (`survey street-left`, 486 calls); survey max **486** calls / **480,523** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| C13 | 303 → 303 | +0.0% | 372,419 → 372,419 | +0.0% | 343 → 343 | +0.0% | 395,969 → 395,969 | +0.0% |`; content `| C13 | 2,294 → 2,294 | +0.0% | 176 → 176 | +0.0% | 60 → 60 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs C13` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-C13.txt`, `artifacts/tokyo/sectors/C13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs C13` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-C13.txt`, `artifacts/tokyo/void/C13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs C13` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-C13.txt`, `artifacts/tokyo/sectors/C13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
