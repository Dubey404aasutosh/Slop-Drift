# K13 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 3 Tokyo Bay Run (s 960.5–1283.5; y 0–5.54 m, 326.53 m).
- Road probes: **162 stations in-sector** (Tokyo Bay Run (162 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 3 Tokyo Bay Run): **36** samples, asphalt half-width **7.5 m**, barrier span **8.55–8.55 m**, **0** entrance openings, **0** misses.
- Parking slots: **5** probed, **0** blocked (max ground gap **0.05 m**, station range **983–1111**).
- Terminal gates: **0** in sector.
- Content & tiles: **491 instances**, **26 solids** (2 crossing), **6 glows**, **5 city tiles** (3 shared → **53** instanced meshes / **15,964** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **26** owned/probed in K13 (**26** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@320 K12/K13 (155/155 covered, 0 voids, 0 sinks, y -0.35..9.92); x@2240 J13/K13 (155/155 covered, 0 voids, 0 sinks, y -1.37..9.92); x@2560 K13/L13 (155/155 covered, 0 voids, 0 sinks, y -1.37..6.12); z@640 K13/K14 (155/155 covered, 0 voids, 0 sinks, y -1.37..-1.37).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 14.36 m**.
- Materials: `MeshStandardMaterial`: 101, `MeshBasicMaterial`: 188.
- Surfaces hit: Mesh (MeshStandardMaterial): 62; Tokyo city floor (MeshStandardMaterial): 23; RoadMarkings sector (MeshStandardMaterial): 1; RoadAsphalt sector (MeshStandardMaterial): 15; Tokyo Bay sheen (MeshBasicMaterial): 188.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-3-1122.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-1122.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Harbour transition sector where `Tokyo Bay Run` (`road 3`) climbs smoothly from flat port level `y = 0 m` to elevated viaduct `y = 5.54 m` with shoulder guardrails (`edge = 8.55 m`) and `5` parking slots (`maxGap = 0.05 m`). `road-3-1122.jpg` and `sheet.jpg` confirm clean ramp deck continuity, seated piers over the `-1.37 m` bay surface, and zero exposed undersides.
- In-sector / nearest stations: 162 in-sector road stations; edge-probe origins span `edge-n` road 3 s=1128, `edge-s` road 3 s=2584 (123.1 m), `edge-w` road 6 s=192 (63.9 m), `edge-e` road 3 s=1288 (2.5 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **443** road stations sampled (range 0–298.9 m) across 36 grid targets → **34 visible / 8 clear** (blocker hits: `instanced`: 1702, `RoadAsphalt sector`: 10, `Guardrails sector`: 1, `RoadShouldersAndVerges sector`: 13; 8 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 178 | 271,416 | 900 / 750,000 |
| survey | clay | 176 | 270,664 | 900 / 750,000 |
| survey | plan | 178 | 271,416 | 900 / 750,000 |
| survey | overview | 451 | 569,294 | 900 / 750,000 |
| survey | road-3-1122 | 70 | 206,158 | 900 / 750,000 |
| survey | street-forward | 67 | 205,490 | 900 / 750,000 |
| survey | street-back | 340 | 376,714 | 900 / 750,000 |
| survey | street-left | 118 | 272,034 | 900 / 750,000 |
| survey | street-right | 280 | 310,470 | 900 / 750,000 |
| batch | plan-clay | 133 | 245,346 | 900 / 750,000 |
| batch | overview | 451 | 569,294 | 900 / 750,000 |
| batch | street | 67 | 205,490 | 900 / 750,000 |
| sightline | sight-1 | 115 | 228,706 | 900 / 750,000 |
| sightline | sight-2 | 109 | 232,606 | 900 / 750,000 |
| sightline | sight-3 | 95 | 223,472 | 900 / 750,000 |
| sightline | sight-4 | 126 | 234,304 | 900 / 750,000 |
| sightline | edge-n | 247 | 286,326 | 900 / 750,000 |
| sightline | edge-s | 177 | 269,310 | 900 / 750,000 |
| sightline | edge-w | 98 | 225,108 | 900 / 750,000 |
| sightline | edge-e | 331 | 370,386 | 900 / 750,000 |

- Sector maxima: overall max **451** calls (`survey overview`, 569,294 tris) and **569,294** triangles (`survey overview`, 451 calls); survey max **451** calls / **569,294** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| K13 | 178 → 178 | +0.0% | 271,416 → 271,416 | +0.0% | 451 → 451 | +0.0% | 569,294 → 569,294 | +0.0% |`; content `| K13 | 491 → 491 | +0.0% | 26 → 26 | +0.0% | 6 → 6 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs K13` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-K13.txt`, `artifacts/tokyo/sectors/K13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs K13` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-K13.txt`, `artifacts/tokyo/void/K13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs K13` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-K13.txt`, `artifacts/tokyo/sectors/K13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
