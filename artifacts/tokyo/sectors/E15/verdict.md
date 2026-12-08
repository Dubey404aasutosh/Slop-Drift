# E15 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 4259.6–4280; y 0–0 m, 23.79 m) — stratum S ground street, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **11 stations in-sector** (Grand Tokyo Tour (11 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **218 instances**, **16 solids** (8 crossing), **4 glows**, **4 city tiles** (3 shared → **66** instanced meshes / **27,112** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **12** owned/probed in E15 (**12** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east seam `E15/F15` at `x = 640` defers to Z10): z@960 E14/E15 (155/155 covered, 0 voids, 0 sinks, y -0.38..75.96); x@320 D15/E15 (155/155 covered, 0 voids, 0 sinks, y -0.38..61.69); z@1280 E15/E16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 72.17 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 79; Tokyo city floor (MeshStandardMaterial): 210.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `overview.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`).
- Scene observation: Active east-boundary corner (`x 320..640, z 1280..1600`) where `Grand Tokyo Tour` (`road 6`, `23.79 m`, `11` stations) clips the northwest corner between `E14` and `D15` (east seam `E15/F15` defers to Z10). `top.jpg`, `overview.jpg`, `street-forward.jpg`, `sheet.jpg`, and `views/sight-1.jpg` (`3v/1c` from `D15 road 6 s=4328`) verify sealed alley walls (`コヤママート` / `深夜遊戯` courtyard), solid sidewalks, and unbroken `-0.38 m` ground.
- In-sector / nearest stations: 11 in-sector road stations; batch `street` uses `road 6 s=4270` (214.1 m, `in-sector`); edge-probe origins span `edge-n` road 6 s=4156 (edge 65.3 m), `edge-s` road 6 s=4292 (edge 8.3 m), `edge-w` road 6 s=4332 (edge 44.3 m), `edge-e` road 6 s=4152 (edge 68.1 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **96** road stations sampled (range 0–299.6 m) across 36 grid targets → **3 visible / 1 clear** (blocker kinds: `instanced`: 3346); hits: D15 road 6 s=4328 (d=166 m) → (344, 1147.2) [solid-blocked]; D15 road 6 s=4328 (d=287.5 m) → (398.4, 1256) [clear]; E15 road 6 s=4264 (d=293.7 m) → (507.2, 1201.6) [solid-blocked]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 174 | 264,935 | 900 / 750,000 |
| survey | clay | 172 | 264,183 | 900 / 750,000 |
| survey | plan | 174 | 264,935 | 900 / 750,000 |
| survey | overview | 333 | 383,371 | 900 / 750,000 |
| survey | street-forward | 195 | 258,423 | 900 / 750,000 |
| survey | street-back | 307 | 368,571 | 900 / 750,000 |
| survey | street-left | 88 | 223,875 | 900 / 750,000 |
| survey | street-right | 237 | 356,887 | 900 / 750,000 |
| batch | plan-clay | 129 | 238,865 | 900 / 750,000 |
| batch | overview | 333 | 383,371 | 900 / 750,000 |
| batch | street | 195 | 258,423 | 900 / 750,000 |
| sightline | sight-1 | 63 | 204,103 | 900 / 750,000 |
| sightline | edge-n | 93 | 227,891 | 900 / 750,000 |
| sightline | edge-s | 113 | 244,365 | 900 / 750,000 |
| sightline | edge-w | 120 | 248,451 | 900 / 750,000 |
| sightline | edge-e | 91 | 222,831 | 900 / 750,000 |

- Sector maxima: overall max **333** calls (`survey overview`, 383,371 tris) and **383,371** triangles (`survey overview`, 333 calls); survey max **333** calls / **383,371** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| E15 | 174 → 174 | +0.0% | 264,935 → 264,935 | +0.0% | 333 → 333 | +0.0% | 383,371 → 383,371 | +0.0% |`; content `| E15 | 218 → 218 | +0.0% | 16 → 16 | +0.0% | 4 → 4 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs E15` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-E15.txt`, `artifacts/tokyo/sectors/E15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs E15` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-E15.txt`, `artifacts/tokyo/void/E15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs E15` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-E15.txt`, `artifacts/tokyo/sectors/E15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
