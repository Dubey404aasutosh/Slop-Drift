# A13 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 5391.2–5737.9; y 0–0 m, 350.02 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **174 stations in-sector** (Grand Tokyo Tour (174 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **2,300 instances**, **138 solids** (10 crossing), **67 glows**, **6 city tiles** (5 shared → **181** instanced meshes / **94,926** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **133** owned/probed in A13 (**120** self, **13** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge `x = -960` is map envelope): z@320 A12/A13 (155/155 covered, 0 voids, 0 sinks, y -0.38..93.63); x@-640 A13/B13 (155/155 covered, 0 voids, 0 sinks, y -0.35..97.42); z@640 A13/A14 (155/155 covered, 0 voids, 0 sinks, y -0.38..54.51).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 97.42 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 85; Mesh (MeshStandardMaterial): 189; RoadAsphalt sector (MeshStandardMaterial): 14; Mesh (MeshBasicMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-5565.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`).
- Scene observation: Western map-envelope active `tour` sector (`x -960..-640, z 640..960`) carrying `Grand Tokyo Tour` (`road 6`, `350.02 m`) southward before curving southeast into `A14`. `top.jpg`, `overview.jpg`, `street-forward.jpg`, and `sheet.jpg` verify continuous storefronts, sealed yard walls, and the `-0.35 m` western pavement apron aligning cleanly with `A12` (`x = -960`) on solid `-0.38 m` `Tokyo city floor`. `views/sight-1..3.jpg` (`5v/4c`) inspect minor setback alleys (`road 6 s=5496`, `road 1 s=1816, 2168`), confirming sealed low perimeter walls and solid curbs in front of the skyline with 0 gaps.
- In-sector / nearest stations: 174 in-sector road stations; batch `street` uses `road 6 s=5565` (49.3 m, `in-sector`); edge-probe origins span `edge-n` road 6 s=5696 (edge 0 m), `edge-s` road 6 s=5444 (edge 0 m), `edge-w` road 6 s=5540 (edge 0 m), `edge-e` road 6 s=5604 (edge 0 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **200** road stations sampled (range 0–299.2 m) across 36 grid targets → **5 visible / 4 clear** (blocker kinds: `instanced`: 6638); hits: A13 road 6 s=5496 (d=178.7 m) → (-936, 561.6) [clear]; A13 road 6 s=5496 (d=124.4 m) → (-881.6, 561.6) [clear]; A13 road 6 s=5496 (d=70.2 m) → (-827.2, 561.6) [solid-blocked]; B12 road 1 s=1816 (d=376.1 m) → (-718.4, 398.4) [clear]; B13 road 1 s=2168 (d=260.2 m) → (-664, 616) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 299 | 339,203 | 900 / 750,000 |
| survey | clay | 297 | 338,451 | 900 / 750,000 |
| survey | plan | 299 | 339,203 | 900 / 750,000 |
| survey | overview | 238 | 323,857 | 900 / 750,000 |
| survey | road-6-5565 | 376 | 434,815 | 900 / 750,000 |
| survey | street-forward | 397 | 439,587 | 900 / 750,000 |
| survey | street-back | 128 | 146,461 | 900 / 750,000 |
| survey | street-left | 51 | 109,735 | 900 / 750,000 |
| survey | street-right | 376 | 398,889 | 900 / 750,000 |
| batch | plan-clay | 297 | 338,451 | 900 / 750,000 |
| batch | overview | 238 | 323,857 | 900 / 750,000 |
| batch | street | 396 | 439,575 | 900 / 750,000 |
| sightline | sight-1 | 55 | 201,393 | 900 / 750,000 |
| sightline | sight-2 | 318 | 353,857 | 900 / 750,000 |
| sightline | sight-3 | 242 | 304,659 | 900 / 750,000 |
| sightline | edge-n | 148 | 246,629 | 900 / 750,000 |
| sightline | edge-s | 239 | 329,909 | 900 / 750,000 |
| sightline | edge-w | 53 | 107,657 | 900 / 750,000 |
| sightline | edge-e | 72 | 122,683 | 900 / 750,000 |

- Sector maxima: overall max **397** calls (`survey street-forward`, 439,587 tris) and **439,587** triangles (`survey street-forward`, 397 calls); survey max **397** calls / **439,587** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| A13 | 299 → 299 | +0.0% | 339,203 → 339,203 | +0.0% | 238 → 238 | +0.0% | 323,857 → 323,857 | +0.0% |`; content `| A13 | 2,300 → 2,300 | +0.0% | 138 → 138 | +0.0% | 67 → 67 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A13` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-A13.txt`, `artifacts/tokyo/sectors/A13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A13` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-A13.txt`, `artifacts/tokyo/void/A13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A13` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-A13.txt`, `artifacts/tokyo/sectors/A13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
