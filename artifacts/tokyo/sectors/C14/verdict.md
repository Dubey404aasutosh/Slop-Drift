# C14 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 4616.5–4952.9; y 0–0 m, 339.97 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **169 stations in-sector** (Grand Tokyo Tour (169 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **2,106 instances**, **125 solids** (16 crossing), **64 glows**, **5 city tiles** (4 shared → **110** instanced meshes / **37,276** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **117** owned/probed in C14 (**117** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 C13/C14 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-320 B14/C14 (155/155 covered, 0 voids, 0 sinks, y -0.38..73.25); x@0 C14/D14 (155/155 covered, 0 voids, 0 sinks, y -0.38..54.47); z@960 C14/C15 (155/155 covered, 0 voids, 0 sinks, y -0.35..67.46).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 95.6 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 93; Mesh (MeshStandardMaterial): 180; RoadAsphalt sector (MeshStandardMaterial): 13; RoadMarkings sector (MeshStandardMaterial): 1; Mesh (MeshBasicMaterial): 1; RoadShouldersAndVerges sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-4785.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`).
- Scene observation: Active diagonal `tour` corridor (`x -320..0, z 960..1280`) carrying `Grand Tokyo Tour` (`road 6`, `340.54 m`) between `B14` and `D15`. `street-forward.jpg`, `sheet.jpg`, and `views/sight-1..2.jpg` (`4v/2c` from `road 6 s=4440, 4384`) confirm continuous two-sided storefront frontages, clean lane markings, and unbroken stepped `-0.35 / -0.38 m` backing plate.
- In-sector / nearest stations: 169 in-sector road stations; batch `street` uses `road 6 s=4785` (106 m, `in-sector`); edge-probe origins span `edge-n` road 1 s=2540 (edge 246.5 m), `edge-s` road 6 s=4764 (edge 0 m), `edge-w` road 6 s=4972 (edge 15.9 m), `edge-e` road 6 s=4660 (edge 0 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **176** road stations sampled (range 0–300 m) across 36 grid targets → **4 visible / 2 clear** (blocker kinds: `instanced`: 5845); hits: D15 road 6 s=4440 (d=427.5 m) → (-241.6, 881.6) [clear]; C13 road 1 s=2552 (d=443.2 m) → (-78.4, 827.2) [solid-blocked]; C13 road 1 s=2552 (d=496.7 m) → (-78.4, 881.6) [solid-blocked]; D15 road 6 s=4384 (d=311 m) → (-78.4, 936) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 262 | 285,915 | 900 / 750,000 |
| survey | clay | 260 | 285,163 | 900 / 750,000 |
| survey | plan | 262 | 285,915 | 900 / 750,000 |
| survey | overview | 321 | 356,139 | 900 / 750,000 |
| survey | road-6-4785 | 262 | 292,037 | 900 / 750,000 |
| survey | street-forward | 255 | 297,745 | 900 / 750,000 |
| survey | street-back | 272 | 315,609 | 900 / 750,000 |
| survey | street-left | 76 | 206,973 | 900 / 750,000 |
| survey | street-right | 366 | 432,315 | 900 / 750,000 |
| batch | plan-clay | 217 | 259,845 | 900 / 750,000 |
| batch | overview | 321 | 356,139 | 900 / 750,000 |
| batch | street | 255 | 297,745 | 900 / 750,000 |
| sightline | sight-1 | 253 | 296,197 | 900 / 750,000 |
| sightline | sight-2 | 236 | 281,145 | 900 / 750,000 |
| sightline | edge-n | 230 | 286,129 | 900 / 750,000 |
| sightline | edge-s | 412 | 454,045 | 900 / 750,000 |
| sightline | edge-w | 298 | 341,075 | 900 / 750,000 |
| sightline | edge-e | 375 | 379,515 | 900 / 750,000 |

- Sector maxima: overall max **412** calls (`sightline edge-s`, 454,045 tris) and **454,045** triangles (`sightline edge-s`, 412 calls); survey max **366** calls / **432,315** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| C14 | 262 → 262 | +0.0% | 285,915 → 285,915 | +0.0% | 321 → 321 | +0.0% | 356,139 → 356,139 | +0.0% |`; content `| C14 | 2,106 → 2,106 | +0.0% | 125 → 125 | +0.0% | 64 → 64 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs C14` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-C14.txt`, `artifacts/tokyo/sectors/C14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs C14` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-C14.txt`, `artifacts/tokyo/void/C14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs C14` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-C14.txt`, `artifacts/tokyo/sectors/C14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
