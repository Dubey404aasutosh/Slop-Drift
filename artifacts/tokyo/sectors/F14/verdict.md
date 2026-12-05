# F14 — tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- Road 6 Grand Tokyo Tour (s 3804.3–3834.9; y 0–0 m, 34 m) — stratum S, 0 landmarks, 0 activities, 0 junctions.
- Road probes: **16 stations in-sector** (Grand Tokyo Tour (16 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates**, **0 centreline height mismatches**, **0 same-height junction overlaps**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **298 instances**, **18 solids** (7 crossing), **8 glows**, **6 city tiles** (5 shared → **141** instanced meshes / **52,670** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **15** owned/probed in F14 (**15** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 F13/F14 (155/155 covered, 0 voids, 0 sinks, y -0.35..82.93); x@640 E14/F14 (155/155 covered, 0 voids, 0 sinks, y -0.38..80.79); x@960 F14/G14 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@960 F14/F15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to 79.14 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 171; Mesh (MeshStandardMaterial): 118.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `top.jpg`, `street-forward.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-3820.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: North-central `tour` corridor (`x 640..960, z 640..960`) carrying a corner bend of `road 6 Grand Tokyo Tour` (`27.08 m` in-sector, `y 0.00 m`, `16` stations) at the northwest sector edge between core `F13` and Z09 `E14`/`E15`. `top.jpg`, `street-forward.jpg`, `views/zone/sheet.jpg`, and `views/sight-1..4.jpg` verify glowing corner shopfronts (`夜光電機`, `さくら薬局`, `コヤママート`), intact sidewalk blocks, and solid covered `-0.35 m` / `-0.38 m` `Tokyo city floor` across all 31 clear corridor sightlines looking toward the central skyline.
- In-sector / nearest stations: 16 in-sector road stations; batch `street` uses `road 6 s=3820` (210.2 m, `in-sector`); edge-probe origins span edge-n road 6 s=3696, edge-s road 6 s=3948, edge-w road 6 s=3936, edge-e road 6 s=3216.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **260** road stations sampled (range 0–299.4 m) across 36 grid targets → **35 visible / 31 clear** (blocker kinds: `instanced`: 1262, `Guardrails sector`: 18); sample clear rays: (664, 718.4) from road 0 s=3640 d=123.7 m; (664, 772.8) from road 0 s=3664 d=108.9 m; (664, 827.2) from road 0 s=3672 d=105.4 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 285 | 313,799 | 900 / 750,000 |
| survey | clay | 283 | 313,047 | 900 / 750,000 |
| survey | plan | 285 | 313,799 | 900 / 750,000 |
| survey | overview | 519 | 491,387 | 900 / 750,000 |
| survey | road-6-3820 | 206 | 259,949 | 900 / 750,000 |
| survey | street-forward | 202 | 255,587 | 900 / 750,000 |
| survey | street-back | 447 | 413,483 | 900 / 750,000 |
| survey | street-left | 229 | 291,343 | 900 / 750,000 |
| survey | street-right | 318 | 372,475 | 900 / 750,000 |
| batch | plan-clay | 240 | 287,729 | 900 / 750,000 |
| batch | overview | 519 | 491,387 | 900 / 750,000 |
| batch | street | 202 | 255,587 | 900 / 750,000 |
| sightline | sight-1 | 279 | 307,161 | 900 / 750,000 |
| sightline | sight-2 | 260 | 303,731 | 900 / 750,000 |
| sightline | sight-3 | 231 | 299,153 | 900 / 750,000 |
| sightline | sight-4 | 225 | 288,481 | 900 / 750,000 |
| sightline | edge-n | 170 | 269,155 | 900 / 750,000 |
| sightline | edge-s | 329 | 362,399 | 900 / 750,000 |
| sightline | edge-w | 323 | 362,231 | 900 / 750,000 |
| sightline | edge-e | 221 | 286,401 | 900 / 750,000 |

- Sector maxima: overall max **519** calls (`survey overview`, 491,387 tris) and **491,387** triangles (`survey overview`, 519 calls); survey max **519** calls / **491,387** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| F14 | 285 → 285 | +0.0% | 313,799 → 313,799 | +0.0% | 519 → 519 | +0.0% | 491,387 → 491,387 | +0.0% |`; content `| F14 | 298 → 298 | +0.0% | 18 → 18 | +0.0% | 8 → 8 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: carriageway, parapets, solids (`FR-003`), void coverage (`289/289`), stitch seams (`155/155`), and High-profile frame budgets all pass at `+0.0%` baseline drift.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs F14` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-F14.txt`, `artifacts/tokyo/sectors/F14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs F14` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-F14.txt`, `artifacts/tokyo/void/F14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs F14` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-F14.txt`, `artifacts/tokyo/sectors/F14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
