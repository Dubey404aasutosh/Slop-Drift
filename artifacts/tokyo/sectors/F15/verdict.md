# F15 — backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 - Structure, physics, collision

- No carriageway crosses F15 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z10 **backdrop** sector.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in F15 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@640 E15/F15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@960 F14/F15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@960 F15/G15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@1280 F15/F16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 - Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; solid ground/street/building cover only, no water).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 - Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z10/contact.jpg`, `views/zone/sheet.jpg`, `overview.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Inner-west `backdrop` block (`x 640..960, z 960..1280`, `0` in-sector stations) tucked directly south of `F14` and east of `E15` on solid `-0.38 m` `Tokyo city floor` (`289/289`). `overview.jpg`, `views/zone/sheet.jpg` (`らーめん` shopfront vista from `road 6 s=4152`), and `views/sight-1..4.jpg` confirm clean backdrop ground plating behind continuous frontage and parapet walls with zero floor gaps or sky leaks across all 15 clear skyline rays.
- Nearest road / station / distance: edge-probe origins span edge-n road 6 s=3948, edge-s road 6 s=2856, edge-w road 6 s=4152, edge-e road 6 s=2924; batch `street` uses `road 6 s=4048` (429.3 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **102** road stations sampled (range 203–299.6 m) across 36 grid targets → **15 visible / 15 clear** (blocker kinds: `instanced`: 2387); sample clear rays: (664, 984) from road 6 s=2968 d=259.1 m; (664, 1038.4) from road 6 s=2968 d=259.1 m; (664, 1092.8) from road 6 s=3016 d=244.1 m.

## 4 - Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 93 | 229,825 | 900 / 750,000 |
| survey | clay | 91 | 229,073 | 900 / 750,000 |
| survey | plan | 93 | 229,825 | 900 / 750,000 |
| survey | overview | 299 | 380,941 | 900 / 750,000 |
| batch | plan-clay | 49 | 205,487 | 900 / 750,000 |
| batch | overview | 299 | 380,941 | 900 / 750,000 |
| batch | street | 120 | 251,917 | 900 / 750,000 |
| sightline | sight-1 | 148 | 247,143 | 900 / 750,000 |
| sightline | sight-2 | 140 | 234,097 | 900 / 750,000 |
| sightline | sight-3 | 81 | 198,825 | 900 / 750,000 |
| sightline | sight-4 | 125 | 227,871 | 900 / 750,000 |
| sightline | edge-n | 131 | 259,225 | 900 / 750,000 |
| sightline | edge-s | 99 | 212,163 | 900 / 750,000 |
| sightline | edge-w | 128 | 257,109 | 900 / 750,000 |
| sightline | edge-e | 111 | 212,029 | 900 / 750,000 |

- Sector maxima: overall max **299** calls (`survey overview`, 380,941 tris) and **380,941** triangles (`survey overview`, 299 calls); survey max **299** calls / **380,941** tris — below Z10 max (**559 / 509,959** on `G14 overview` calls, **581,983 / 530** on `I15 overview` tris) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 238-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| F15 | 93 → 93 | +0.0% | 229,825 → 229,825 | +0.0% | 299 → 299 | +0.0% | 380,941 → 380,941 | +0.0% |`; content `| F15 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated at clean unified 221-sector Z05+Z09 baseline `33aac60` on `feat/tokyo-z10`; `0` source files modified, `0` collider or road changes; `regression.cjs` and `stitch-probe.cjs` extended additively from `221` to `238` sectors).

## Residual risk

- None: `-0.38 m` `Tokyo city floor` (and `-0.35 m` apron where bordering active tiles) holds `289/289` void coverage and all stitch seams at `0` voids / `0` sinks.

## Evidence

- `node artifacts/tokyo/sector-survey.cjs F15` → exit 0 (`artifacts/tokyo/zones/Z10/log-survey-F15.txt`, `artifacts/tokyo/sectors/F15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs F15` → exit 0 (`artifacts/tokyo/zones/Z10/log-void-F15.txt`, `artifacts/tokyo/void/F15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs F15` → exit 0 (`artifacts/tokyo/zones/Z10/log-sight-F15.txt`, `artifacts/tokyo/sectors/F15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z10/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z10` → exit 0 (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 17/17 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (238 sectors) → PASS (`artifacts/tokyo/zones/Z10/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 445 seams, 68,975/68,975 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z10/log-stitch.txt`).
