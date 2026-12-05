# I12 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 3 Tokyo Bay Run (s 171.7–487.9; y 0–0 m, 319.73 m); road 6 Grand Tokyo Tour (s 14406.7–14722.7; y 0–0 m, 319.57 m).
- Road probes: **317 stations in-sector** (Tokyo Bay Run (159 st), Grand Tokyo Tour (158 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Parking slots: **10** probed, **0** blocked (max ground gap **0.00 m**, station range **183–471**).
- Terminal gates: **0** in sector.
- Content & tiles: **1,559 instances**, **91 solids** (7 crossing), **13 glows**, **9 city tiles** (6 shared → **113** instanced meshes / **52,760** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **89** owned/probed in I12 (**89** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (south edge `I12/I13` defers to Z10): x@1600 H12/I12 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.05); z@0 I11/I12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1920 I12/J12 (155/155 covered, 0 voids, 0 sinks, y -1.37..19.85).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 9.92 m**.
- Materials: `MeshStandardMaterial`: 152, `MeshBasicMaterial`: 137.
- Surfaces hit: Mesh (MeshStandardMaterial): 102; Tokyo city floor (MeshStandardMaterial): 17; RoadAsphalt sector (MeshStandardMaterial): 32; Tokyo Bay sheen (MeshBasicMaterial): 136; Mesh (MeshBasicMaterial): 1; RoadMarkings sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `road-3-330.jpg`, `road-6-14565.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-330.jpg`, `road-6-14565.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Bayfront port approach carrying flat `road 3` (`Tokyo Bay Run`, y = 0 m) and `road 6` (`Grand Tokyo Tour`, y = 0 m) along the northern edge of the harbour basin. `street-forward.jpg`, `road-3-330.jpg`, and `road-6-14565.jpg` confirm solid concrete quay walls, bounded `-1.37 m` harbour water with no under-quay leaks, legible overhead route gantries (`湾岸線`), street/utility poles anchored cleanly on verges, and `10` unblocked parking slots.
- In-sector / nearest stations: 317 in-sector road stations; edge-probe origins span `edge-n` road 3 s=332, `edge-s` road 6 s=14564, `edge-w` road 3 s=168 (2 m), `edge-e` road 3 s=492 (2.1 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **536** road stations sampled (range 0–299.3 m) across 36 grid targets → **36 visible / 18 clear** (blocker hits: `instanced`: 2531; 18 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 328 | 368,494 | 900 / 750,000 |
| survey | clay | 326 | 367,742 | 900 / 750,000 |
| survey | plan | 328 | 368,494 | 900 / 750,000 |
| survey | overview | 506 | 560,332 | 900 / 750,000 |
| survey | road-3-330 | 183 | 257,654 | 900 / 750,000 |
| survey | road-6-14565 | 186 | 265,112 | 900 / 750,000 |
| survey | street-forward | 180 | 255,094 | 900 / 750,000 |
| survey | street-back | 498 | 460,026 | 900 / 750,000 |
| survey | street-left | 241 | 350,862 | 900 / 750,000 |
| survey | street-right | 190 | 325,584 | 900 / 750,000 |
| batch | plan-clay | 283 | 342,424 | 900 / 750,000 |
| batch | overview | 506 | 560,332 | 900 / 750,000 |
| batch | street | 180 | 255,094 | 900 / 750,000 |
| sightline | sight-1 | 234 | 327,454 | 900 / 750,000 |
| sightline | sight-2 | 224 | 321,512 | 900 / 750,000 |
| sightline | sight-3 | 227 | 327,538 | 900 / 750,000 |
| sightline | sight-4 | 279 | 355,390 | 900 / 750,000 |
| sightline | edge-n | 196 | 324,116 | 900 / 750,000 |
| sightline | edge-s | 287 | 367,940 | 900 / 750,000 |
| sightline | edge-w | 182 | 287,610 | 900 / 750,000 |
| sightline | edge-e | 408 | 398,634 | 900 / 750,000 |

- Sector maxima: overall max **506** calls (`survey overview`, 560,332 tris) and **560,332** triangles (`survey overview`, 506 calls); survey max **506** calls / **560,332** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I12 | 328 → 328 | +0.0% | 368,494 → 368,494 | +0.0% | 506 → 506 | +0.0% | 560,332 → 560,332 | +0.0% |`; content `| I12 | 1,559 → 1,559 | +0.0% | 91 → 91 | +0.0% | 13 → 13 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I12` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-I12.txt`, `artifacts/tokyo/sectors/I12/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I12` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-I12.txt`, `artifacts/tokyo/void/I12.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I12` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-I12.txt`, `artifacts/tokyo/sectors/I12/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
