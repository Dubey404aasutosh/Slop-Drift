# E14 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 3838.3–4256.2; y 0–0 m, 421.55 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **209 stations in-sector** (Grand Tokyo Tour (209 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **3,132 instances**, **164 solids** (12 crossing), **79 glows**, **7 city tiles** (6 shared → **166** instanced meshes / **74,146** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **156** owned/probed in E14 (**150** self, **6** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east seam `E14/F14` at `x = 640` defers to Z10): z@640 E13/E14 (155/155 covered, 0 voids, 0 sinks, y -0.38..46.49); x@320 D14/E14 (155/155 covered, 0 voids, 0 sinks, y -0.38..38.32); z@960 E14/E15 (155/155 covered, 0 voids, 0 sinks, y -0.38..75.96).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 92.83 m**.
- Materials: `MeshStandardMaterial`: 284, `MeshBasicMaterial`: 5.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 15; Mesh (MeshStandardMaterial): 252; RoadAsphalt sector (MeshStandardMaterial): 16; Mesh (MeshBasicMaterial): 5; RoadMarkings sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `clay.jpg`, `overview.jpg`, `street-forward.jpg`, `views/edge-e.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-4047.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Active east-boundary `tour` corridor (`x 320..640, z 960..1280`) carrying `Grand Tokyo Tour` (`road 6`, `419.44 m`, `209` stations) northeast toward `F13` and southwest into `E15`/`D15` (east seam `E14/F14` defers to Z10). `top.jpg`, `clay.jpg`, `overview.jpg`, `street-forward.jpg`, `views/edge-e.jpg`, and `sheet.jpg` verify unbroken sidewalks, sealed facades, and solid `-0.38 m` floor (`E14 street-back` defines Z09 survey max calls at `505`, `460,063` tris; `0v/0c` across `135` sightline stations).
- In-sector / nearest stations: 209 in-sector road stations; batch `street` uses `road 6 s=4047` (23.3 m, `in-sector`); edge-probe origins span `edge-n` road 6 s=3928 (edge 0 m), `edge-s` road 6 s=4156 (edge 0 m), `edge-w` road 6 s=4164 (edge 0 m), `edge-e` road 6 s=3936 (edge 0 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **135** road stations sampled (range 0–299.2 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 4860); all sightlines blocked by frontage/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 286 | 314,421 | 900 / 750,000 |
| survey | clay | 284 | 313,669 | 900 / 750,000 |
| survey | plan | 286 | 314,421 | 900 / 750,000 |
| survey | overview | 398 | 427,411 | 900 / 750,000 |
| survey | road-6-4047 | 216 | 265,215 | 900 / 750,000 |
| survey | street-forward | 219 | 264,735 | 900 / 750,000 |
| survey | street-back | 505 | 460,063 | 900 / 750,000 |
| survey | street-left | 120 | 251,917 | 900 / 750,000 |
| survey | street-right | 262 | 340,865 | 900 / 750,000 |
| batch | plan-clay | 241 | 288,351 | 900 / 750,000 |
| batch | overview | 398 | 427,411 | 900 / 750,000 |
| batch | street | 219 | 264,735 | 900 / 750,000 |
| sightline | edge-n | 216 | 270,705 | 900 / 750,000 |
| sightline | edge-s | 415 | 423,659 | 900 / 750,000 |
| sightline | edge-w | 418 | 424,273 | 900 / 750,000 |
| sightline | edge-e | 217 | 271,759 | 900 / 750,000 |

- Sector maxima: overall max **505** calls (`survey street-back`, 460,063 tris) and **460,063** triangles (`survey street-back`, 505 calls); survey max **505** calls / **460,063** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| E14 | 286 → 286 | +0.0% | 314,421 → 314,421 | +0.0% | 398 → 398 | +0.0% | 427,411 → 427,411 | +0.0% |`; content `| E14 | 3,132 → 3,132 | +0.0% | 164 → 164 | +0.0% | 79 → 79 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E14` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-E14.txt`, `artifacts/tokyo/sectors/E14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs E14` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-E14.txt`, `artifacts/tokyo/void/E14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs E14` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-E14.txt`, `artifacts/tokyo/sectors/E14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
