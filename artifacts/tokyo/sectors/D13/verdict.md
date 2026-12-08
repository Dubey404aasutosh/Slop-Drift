# D13 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses D13 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **26 instances**, **5 solids** (4 crossing), **0 glows**, **3 city tiles** (1 shared → **38** instanced meshes / **17,464** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **2** owned/probed in D13 (**2** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@320 D12/D13 (155/155 covered, 0 voids, 0 sinks, y -0.35..101.16); x@0 C13/D13 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@320 D13/E13 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@640 D13/D14 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to 73.64 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 99; Tokyo city floor (MeshStandardMaterial): 190.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `views/edge-e.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`).
- Scene observation: Backdrop sector south of `D12` (`x 0..320, z 640..960`) tucked between `C13` (`road 1`) and `D14`, carrying `2` peripheral FR-003 solids (`0` stations in-sector). `views/edge-e.jpg`, `sheet.jpg`, and `views/sight-1..2.jpg` (`7v/2c` from `C13 road 1` and `D12 road 0`) confirm continuous stepped `-0.35 m` pavement apron on `-0.38 m` floor, sealed service walls behind sidewalk gaps, and clean joins across `D12/D13`, `C13/D13`, and `D13/E13`.
- Nearest road / station / distance: nearest edge-probe station is **road 0 s=4564** (30.9 m from sector bounds, 229.3 m from sector centre, via `edge-e`); batch `street` uses `road 0 s=4624` (202.1 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **206** road stations sampled (range 27.6–299.3 m) across 36 grid targets → **7 visible / 2 clear** (blocker kinds: `instanced`: 6716); hits: C13 road 1 s=2608 (d=193.4 m) → (24, 507.2) [solid-blocked]; C13 road 1 s=2608 (d=270.4 m) → (78.4, 561.6) [solid-blocked]; C13 road 1 s=2632 (d=276.7 m) → (132.8, 507.2) [solid-blocked]; C13 road 1 s=2608 (d=347.3 m) → (132.8, 616) [solid-blocked]; C13 road 1 s=2632 (d=352.5 m) → (187.2, 561.6) [clear]; C13 road 1 s=2632 (d=428.7 m) → (241.6, 616) [solid-blocked]; D12 road 0 s=4592 (d=325.7 m) → (296, 616) [clear]. All clear targets sit on covered `-0.35 m` pavement / `-0.38 m` floor behind sealed service-yard walls or along paved street corridors with 0 unsealed holes.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 255 | 301,513 | 900 / 750,000 |
| survey | clay | 253 | 300,761 | 900 / 750,000 |
| survey | plan | 255 | 301,513 | 900 / 750,000 |
| survey | overview | 320 | 360,153 | 900 / 750,000 |
| batch | plan-clay | 210 | 275,443 | 900 / 750,000 |
| batch | overview | 320 | 360,153 | 900 / 750,000 |
| batch | street | 132 | 229,083 | 900 / 750,000 |
| sightline | sight-1 | 203 | 315,123 | 900 / 750,000 |
| sightline | sight-2 | 192 | 258,905 | 900 / 750,000 |
| sightline | edge-n | 143 | 231,259 | 900 / 750,000 |
| sightline | edge-s | 280 | 381,013 | 900 / 750,000 |
| sightline | edge-w | 255 | 322,567 | 900 / 750,000 |
| sightline | edge-e | 180 | 266,447 | 900 / 750,000 |

- Sector maxima: overall max **320** calls (`survey overview`, 360,153 tris) and **381,013** triangles (`sightline edge-s`, 280 calls); survey max **320** calls / **360,153** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| D13 | 255 → 255 | +0.0% | 301,513 → 301,513 | +0.0% | 320 → 320 | +0.0% | 360,153 → 360,153 | +0.0% |`; content `| D13 | 26 → 26 | +0.0% | 5 → 5 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs D13` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-D13.txt`, `artifacts/tokyo/sectors/D13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs D13` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-D13.txt`, `artifacts/tokyo/void/D13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs D13` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-D13.txt`, `artifacts/tokyo/sectors/D13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
