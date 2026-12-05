# B14 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 4956.3–5309.7; y 0–0 m, 356.96 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **177 stations in-sector** (Grand Tokyo Tour (177 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **2,385 instances**, **143 solids** (12 crossing), **65 glows**, **8 city tiles** (6 shared → **152** instanced meshes / **54,292** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **137** owned/probed in B14 (**136** self, **1** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 B13/B14 (155/155 covered, 0 voids, 0 sinks, y -0.38..58.21); x@-640 A14/B14 (155/155 covered, 0 voids, 0 sinks, y -0.38..52.31); x@-320 B14/C14 (155/155 covered, 0 voids, 0 sinks, y -0.38..73.25); z@960 B14/B15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 86.64 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Mesh (MeshStandardMaterial): 244; Tokyo city floor (MeshStandardMaterial): 28; RoadAsphalt sector (MeshStandardMaterial): 16; Mesh (MeshBasicMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-5133.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`).
- Scene observation: Active diagonal `tour` corridor (`x -640..-320, z 960..1280`) carrying `Grand Tokyo Tour` (`road 6`, `356.11 m`) northwest–southeast between `A14` and `C14`. `street-forward.jpg`, `sheet.jpg`, and `views/sight-1.jpg` (`2v/1c` looking southeast along `road 6` from `s=4640`) verify unbroken commercial facades on both curbs, stepped `-0.35 m` backing apron, and clean horizon skyline beyond.
- In-sector / nearest stations: 177 in-sector road stations; batch `street` uses `road 6 s=5133` (30.8 m, `in-sector`); edge-probe origins span `edge-n` road 6 s=5192 (edge 0 m), `edge-s` road 6 s=5052 (edge 0 m), `edge-w` road 6 s=5256 (edge 0 m), `edge-e` road 6 s=4972 (edge 0 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **192** road stations sampled (range 0–299.7 m) across 36 grid targets → **2 visible / 1 clear** (blocker kinds: `instanced`: 6593); hits: B13 road 1 s=2200 (d=275.5 m) → (-561.6, 664) [solid-blocked]; C14 road 6 s=4640 (d=342.8 m) → (-344, 827.2) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 294 | 285,695 | 900 / 750,000 |
| survey | clay | 292 | 284,943 | 900 / 750,000 |
| survey | plan | 294 | 285,695 | 900 / 750,000 |
| survey | overview | 280 | 328,425 | 900 / 750,000 |
| survey | road-6-5133 | 250 | 211,097 | 900 / 750,000 |
| survey | street-forward | 253 | 215,831 | 900 / 750,000 |
| survey | street-back | 251 | 285,687 | 900 / 750,000 |
| survey | street-left | 53 | 192,191 | 900 / 750,000 |
| survey | street-right | 467 | 495,343 | 900 / 750,000 |
| batch | plan-clay | 249 | 259,625 | 900 / 750,000 |
| batch | overview | 280 | 328,425 | 900 / 750,000 |
| batch | street | 253 | 215,831 | 900 / 750,000 |
| sightline | sight-1 | 259 | 296,639 | 900 / 750,000 |
| sightline | edge-n | 213 | 254,587 | 900 / 750,000 |
| sightline | edge-s | 185 | 239,467 | 900 / 750,000 |
| sightline | edge-w | 242 | 267,425 | 900 / 750,000 |
| sightline | edge-e | 252 | 206,509 | 900 / 750,000 |

- Sector maxima: overall max **467** calls (`survey street-right`, 495,343 tris) and **495,343** triangles (`survey street-right`, 467 calls); survey max **467** calls / **495,343** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| B14 | 294 → 294 | +0.0% | 285,695 → 285,695 | +0.0% | 280 → 280 | +0.0% | 328,425 → 328,425 | +0.0% |`; content `| B14 | 2,385 → 2,385 | +0.0% | 143 → 143 | +0.0% | 65 → 65 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs B14` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-B14.txt`, `artifacts/tokyo/sectors/B14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs B14` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-B14.txt`, `artifacts/tokyo/void/B14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs B14` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-B14.txt`, `artifacts/tokyo/sectors/B14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
