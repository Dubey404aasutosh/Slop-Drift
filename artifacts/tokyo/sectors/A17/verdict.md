# A17 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses A17 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z09 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in A17 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (2) (west edge `x = -960` is map envelope; south edge `z = 1920` is map envelope): z@1600 A16/A17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@-640 A17/B17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z09 has no water sectors — solid ground/street/building cover only).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z09/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `views/edge-s.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Extreme southwest map-corner backdrop sector (`west x = -960` and `south z = 1920` map envelope) on unbroken `-0.38 m` `Tokyo city floor`. `overview.jpg`, `views/edge-s.jpg`, and `sheet.jpg` (`0` stations within `300 m`; `sector-interior` batch `street`) verify full southern skyline panorama and solid floor plate past `850 m` outside the map corner with zero sky-through-floor.
- Nearest road / station / distance: nearest edge-probe station is **road 6 s=4976** (822.1 m from sector bounds, 1033.5 m from sector centre, via `edge-s`); batch `street` uses `sector-interior` fallback (centre beyond 650 m; `edge-s` `road 6 s=4976` at 822.1 m edge / 1033.5 m centre).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **0** road stations sampled (range none within 300 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: none); beyond the 300 m road sightline radius.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 58 | 195,915 | 900 / 750,000 |
| survey | clay | 56 | 195,163 | 900 / 750,000 |
| survey | plan | 58 | 195,915 | 900 / 750,000 |
| survey | overview | 25 | 103,857 | 900 / 750,000 |
| batch | plan-clay | 13 | 169,845 | 900 / 750,000 |
| batch | overview | 25 | 103,857 | 900 / 750,000 |
| batch | street | 108 | 143,241 | 900 / 750,000 |
| sightline | edge-n | 57 | 198,883 | 900 / 750,000 |
| sightline | edge-s | 71 | 209,633 | 900 / 750,000 |
| sightline | edge-w | 52 | 110,097 | 900 / 750,000 |
| sightline | edge-e | 61 | 202,519 | 900 / 750,000 |

- Sector maxima: overall max **108** calls (`batch street`, 143,241 tris) and **209,633** triangles (`sightline edge-s`, 71 calls); survey max **58** calls / **195,915** tris — below Z09 max (**510 / 504,347** on `B13 edge-s`; survey max **505 / 460,063** on `E14 street-back`, **500 / 502,817** on `A14 street-right`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 209-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| A17 | 58 → 58 | +0.0% | 195,915 → 195,915 | +0.0% | 25 → 25 | +0.0% | 103,857 → 103,857 | +0.0% |`; content `| A17 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z08` base `a296d65`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `184` to `209` sectors).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs A17` → exit 0 (`artifacts/tokyo/zones/Z09/log-survey-A17.txt`, `artifacts/tokyo/sectors/A17/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs A17` → exit 0 (`artifacts/tokyo/zones/Z09/log-void-A17.txt`, `artifacts/tokyo/void/A17.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs A17` → exit 0 (`artifacts/tokyo/zones/Z09/log-sight-A17.txt`, `artifacts/tokyo/sectors/A17/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z09/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z09` → exit 0 (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 25/25 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (209 sectors) → PASS (`artifacts/tokyo/zones/Z09/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 382 seams, 59,210/59,210 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z09/log-stitch.txt`).
