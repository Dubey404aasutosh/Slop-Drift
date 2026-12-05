# A15 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses A15 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in A15 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge `x = -960` is map envelope): z@960 A14/A15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-640 A15/B15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@1280 A15/A16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Western map-envelope backdrop sector (`x -960..-640, z 1280..1600`) south of `A14` on solid `-0.38 m` `Tokyo city floor` (`x = -960` envelope). `overview.jpg` and `sheet.jpg` (`0v/0c` across `43` stations) confirm unbroken dark ground plate out to the western dusk horizon with `road 6` frontage lit along the north skyline (`A14` at `103.5 m` edge distance).
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=5180** (241.1 m from sector bounds, 462.7 m from sector centre, via `edge-s`); batch `street` uses `road 6 s=5248` (457.4 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **43** road stations sampled (range 241.1–299.2 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `instanced`: 1548); all sightlines blocked by frontage/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 66 | 204,669 | 900 / 750,000 |
| survey | clay | 64 | 203,917 | 900 / 750,000 |
| survey | plan | 66 | 204,669 | 900 / 750,000 |
| survey | overview | 45 | 197,767 | 900 / 750,000 |
| batch | plan-clay | 21 | 178,599 | 900 / 750,000 |
| batch | overview | 45 | 197,767 | 900 / 750,000 |
| batch | street | 68 | 200,479 | 900 / 750,000 |
| sightline | edge-n | 57 | 114,663 | 900 / 750,000 |
| sightline | edge-s | 78 | 207,797 | 900 / 750,000 |
| sightline | edge-w | 56 | 117,423 | 900 / 750,000 |
| sightline | edge-e | 61 | 120,665 | 900 / 750,000 |

- Sector maxima: overall max **78** calls (`sightline edge-s`, 207,797 tris) and **207,797** triangles (`sightline edge-s`, 78 calls); survey max **66** calls / **204,669** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| A15 | 66 → 66 | +0.0% | 204,669 → 204,669 | +0.0% | 45 → 45 | +0.0% | 197,767 → 197,767 | +0.0% |`; content `| A15 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A15` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-A15.txt`, `artifacts/tokyo/sectors/A15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A15` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-A15.txt`, `artifacts/tokyo/void/A15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A15` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-A15.txt`, `artifacts/tokyo/sectors/A15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
