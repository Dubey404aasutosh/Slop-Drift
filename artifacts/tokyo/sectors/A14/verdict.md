# A14 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 5313.1–5387.8; y 0–0 m, 78.19 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **38 stations in-sector** (Grand Tokyo Tour (38 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **454 instances**, **34 solids** (12 crossing), **15 glows**, **4 city tiles** (3 shared → **92** instanced meshes / **26,946** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **30** owned/probed in A14 (**28** self, **2** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge `x = -960` is map envelope): z@640 A13/A14 (155/155 covered, 0 voids, 0 sinks, y -0.38..54.51); x@-640 A14/B14 (155/155 covered, 0 voids, 0 sinks, y -0.38..52.31); z@960 A14/A15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 70.71 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 197; Mesh (MeshStandardMaterial): 90; RoadAsphalt sector (MeshStandardMaterial): 2.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-5350.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`).
- Scene observation: Southwest corner active `tour` sector (`x -960..-640, z 960..1280`) where `Grand Tokyo Tour` (`road 6`, `38.01 m`) clips the northeast corner between `A13` and `B14`. `street-forward.jpg`, `sheet.jpg`, and `views/sight-1..2.jpg` (`2v/2c` from `road 6 s=5448` and `4992`) show full retail frontage and sealed service-yard walls framing the street (`A14 street-right` defines Z09 survey max tris at `502,817`, `500` calls), with solid `-0.38 m` ground filling the outer southwest corner.
- In-sector / nearest stations: 38 in-sector road stations; batch `street` uses `road 6 s=5350` (186.7 m, `in-sector`); edge-probe origins span `edge-n` road 6 s=5444 (edge 37.5 m), `edge-s` road 6 s=5308 (edge 3.4 m), `edge-w` road 6 s=5432 (edge 27.9 m), `edge-e` road 6 s=5256 (edge 48.4 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **108** road stations sampled (range 0–298 m) across 36 grid targets → **2 visible / 2 clear** (blocker kinds: `instanced`: 3763); hits: A13 road 6 s=5448 (d=151.9 m) → (-881.6, 664) [clear]; B14 road 6 s=4992 (d=350.7 m) → (-664, 664) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 187 | 246,315 | 900 / 750,000 |
| survey | clay | 185 | 245,563 | 900 / 750,000 |
| survey | plan | 187 | 246,315 | 900 / 750,000 |
| survey | overview | 185 | 254,477 | 900 / 750,000 |
| survey | road-6-5350 | 127 | 148,947 | 900 / 750,000 |
| survey | street-forward | 118 | 135,399 | 900 / 750,000 |
| survey | street-back | 230 | 256,755 | 900 / 750,000 |
| survey | street-left | 54 | 192,507 | 900 / 750,000 |
| survey | street-right | 500 | 502,817 | 900 / 750,000 |
| batch | plan-clay | 142 | 220,245 | 900 / 750,000 |
| batch | overview | 185 | 254,477 | 900 / 750,000 |
| batch | street | 118 | 135,399 | 900 / 750,000 |
| sightline | sight-1 | 49 | 108,843 | 900 / 750,000 |
| sightline | sight-2 | 327 | 356,077 | 900 / 750,000 |
| sightline | edge-n | 73 | 118,327 | 900 / 750,000 |
| sightline | edge-s | 56 | 111,999 | 900 / 750,000 |
| sightline | edge-w | 69 | 115,729 | 900 / 750,000 |
| sightline | edge-e | 76 | 115,687 | 900 / 750,000 |

- Sector maxima: overall max **500** calls (`survey street-right`, 502,817 tris) and **502,817** triangles (`survey street-right`, 500 calls); survey max **500** calls / **502,817** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| A14 | 187 → 187 | +0.0% | 246,315 → 246,315 | +0.0% | 185 → 185 | +0.0% | 254,477 → 254,477 | +0.0% |`; content `| A14 | 454 → 454 | +0.0% | 34 → 34 | +0.0% | 15 → 15 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A14` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-A14.txt`, `artifacts/tokyo/sectors/A14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A14` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-A14.txt`, `artifacts/tokyo/void/A14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A14` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-A14.txt`, `artifacts/tokyo/sectors/A14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
