# B13 — core / shibuya — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 1 Shibuya Neon Circuit (s 2092.3–2394.9; y 0–0 m, 305.81 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **152 stations in-sector** (Shibuya Neon Circuit (152 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **10** probed in sector (**0** blocked, **0.00 m** max gap).
- Terminal gates: **0** in sector.
- Content & tiles: **2,688 instances**, **198 solids** (7 crossing), **59 glows**, **11 city tiles** (9 shared → **212** instanced meshes / **129,448** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **198** owned/probed in B13 (**182** self, **16** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@320 B12/B13 (155/155 covered, 0 voids, 0 sinks, y -0.35..53.8); x@-640 A13/B13 (155/155 covered, 0 voids, 0 sinks, y -0.35..97.42); x@-320 B13/C13 (155/155 covered, 0 voids, 0 sinks, y -0.38..36.94); z@640 B13/B14 (155/155 covered, 0 voids, 0 sinks, y -0.38..58.21).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 56.98 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Mesh (MeshStandardMaterial): 217; RoadAsphalt sector (MeshStandardMaterial): 14; Mesh (MeshBasicMaterial): 1; Tokyo city floor (MeshStandardMaterial): 57.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-1-2244.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Active Shibuya `core` sector (`x -640..-320, z 640..960`) carrying `Shibuya Neon Circuit` (`road 1`, `305.81 m`, `10` parking slots `0` blocked `0.00 m` max gap). `top.jpg`, `overview.jpg`, and `sheet.jpg` show the southern leg bending east cleanly from accepted `B12`, flanked on both sides by lit towers and sealed corners. `views/sight-1..4.jpg` (`4v/4c` from `road 1 s=2136..2168`) look straight down the lit Shibuya avenue onto sealed street/pavement surfaces (`B13 edge-s` defines Z09 max calls/tris at `510 / 504,347`, well below `900 / 750,000`).
- In-sector / nearest stations: 152 in-sector road stations; batch `street` uses `road 1 s=2244` (86.5 m, `in-sector`); edge-probe origins span `edge-n` road 1 s=2236 (edge 0 m), `edge-s` road 6 s=5192 (edge 102.9 m), `edge-w` road 6 s=5604 (edge 100.5 m), `edge-e` road 1 s=2396 (edge 0.7 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **284** road stations sampled (range 0–297.6 m) across 36 grid targets → **4 visible / 4 clear** (blocker kinds: `instanced`: 9269); hits: B13 road 1 s=2136 (d=71.7 m) → (-507.2, 398.4) [clear]; B13 road 1 s=2152 (d=109.1 m) → (-452.8, 398.4) [clear]; B13 road 1 s=2160 (d=155.7 m) → (-398.4, 398.4) [clear]; B13 road 1 s=2168 (d=202.6 m) → (-344, 398.4) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 426 | 414,497 | 900 / 750,000 |
| survey | clay | 424 | 413,745 | 900 / 750,000 |
| survey | plan | 426 | 414,497 | 900 / 750,000 |
| survey | overview | 358 | 397,823 | 900 / 750,000 |
| survey | road-1-2244 | 388 | 428,015 | 900 / 750,000 |
| survey | street-forward | 418 | 427,279 | 900 / 750,000 |
| survey | street-back | 227 | 301,759 | 900 / 750,000 |
| survey | street-left | 422 | 457,643 | 900 / 750,000 |
| survey | street-right | 252 | 276,769 | 900 / 750,000 |
| batch | plan-clay | 381 | 388,427 | 900 / 750,000 |
| batch | overview | 358 | 397,823 | 900 / 750,000 |
| batch | street | 418 | 427,279 | 900 / 750,000 |
| sightline | sight-1 | 381 | 415,997 | 900 / 750,000 |
| sightline | sight-2 | 394 | 432,355 | 900 / 750,000 |
| sightline | sight-3 | 365 | 412,101 | 900 / 750,000 |
| sightline | sight-4 | 395 | 436,445 | 900 / 750,000 |
| sightline | edge-n | 255 | 278,761 | 900 / 750,000 |
| sightline | edge-s | 510 | 504,347 | 900 / 750,000 |
| sightline | edge-w | 363 | 416,933 | 900 / 750,000 |
| sightline | edge-e | 360 | 355,291 | 900 / 750,000 |

- Sector maxima: overall max **510** calls (`sightline edge-s`, 504,347 tris) and **504,347** triangles (`sightline edge-s`, 510 calls); survey max **426** calls / **457,643** tris — defines Z09 max calls and max tris (**510 / 504,347** on `B13 edge-s`), well below accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| B13 | 426 → 426 | +0.0% | 414,497 → 414,497 | +0.0% | 358 → 358 | +0.0% | 397,823 → 397,823 | +0.0% |`; content `| B13 | 2,688 → 2,688 | +0.0% | 198 → 198 | +0.0% | 59 → 59 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B13` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-B13.txt`, `artifacts/tokyo/sectors/B13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B13` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-B13.txt`, `artifacts/tokyo/void/B13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B13` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-B13.txt`, `artifacts/tokyo/sectors/B13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
