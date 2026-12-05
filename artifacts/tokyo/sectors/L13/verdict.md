# L13 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 3 Tokyo Bay Run (s 1286.9–1756.1; y 5.63–12 m, 472.6 m).
- Road probes: **235 stations in-sector** (Tokyo Bay Run (235 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 3 Tokyo Bay Run): **118** samples, asphalt half-width **7.5 m**, barrier span **8.55–8.55 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **502 instances**, **20 solids** (0 crossing), **3 glows**, **3 city tiles** (2 shared → **19** instanced meshes / **12,154** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **20** owned/probed in L13 (**20** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge defers to Z08): z@320 L12/L13 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@2560 K13/L13 (155/155 covered, 0 voids, 0 sinks, y -1.37..6.12); z@640 L13/L14 (155/155 covered, 0 voids, 0 sinks, y -1.37..12).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 12 m**.
- Materials: `MeshStandardMaterial`: 118, `MeshBasicMaterial`: 171.
- Surfaces hit: Mesh (MeshStandardMaterial): 36; Tokyo city floor (MeshStandardMaterial): 57; RoadAsphalt sector (MeshStandardMaterial): 25; Tokyo Bay sheen (MeshBasicMaterial): 171.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-3-1522.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-1522.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Eastern elevated skyway sector carrying `Tokyo Bay Run` (`road 3`) across the basin between `y = 5.63 m` and `12.00 m` with continuous `8.55 m` shoulder barriers and `0` gaps. `road-3-1522.jpg` and `sheet.jpg` verify continuous viaduct soffits/piers, suspended globe catenaries, bounded bay water below, and clean seam handoffs to `L12`, `K13`, and `L14` (east seam defers to Z08).
- In-sector / nearest stations: 235 in-sector road stations; edge-probe origins span `edge-n` road 3 s=1448, `edge-s` road 3 s=1756, `edge-w` road 3 s=1288, `edge-e` road 3 s=1604.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **209** road stations sampled (range 0–299.2 m) across 36 grid targets → **36 visible / 18 clear** (blocker hits: `instanced`: 727, `RoadAsphalt sector`: 422, `RoadShouldersAndVerges sector`: 28, `Guardrails sector`: 6, `RoadMarkings sector`: 5; 18 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 107 | 230,284 | 900 / 750,000 |
| survey | clay | 105 | 229,532 | 900 / 750,000 |
| survey | plan | 107 | 230,284 | 900 / 750,000 |
| survey | overview | 408 | 560,568 | 900 / 750,000 |
| survey | road-3-1522 | 35 | 190,952 | 900 / 750,000 |
| survey | street-forward | 35 | 190,952 | 900 / 750,000 |
| survey | street-back | 237 | 321,658 | 900 / 750,000 |
| survey | street-left | 63 | 223,666 | 900 / 750,000 |
| survey | street-right | 116 | 250,480 | 900 / 750,000 |
| batch | plan-clay | 63 | 205,062 | 900 / 750,000 |
| batch | overview | 408 | 560,568 | 900 / 750,000 |
| batch | street | 35 | 190,952 | 900 / 750,000 |
| sightline | sight-1 | 86 | 215,258 | 900 / 750,000 |
| sightline | sight-2 | 107 | 235,368 | 900 / 750,000 |
| sightline | sight-3 | 137 | 269,744 | 900 / 750,000 |
| sightline | sight-4 | 90 | 218,866 | 900 / 750,000 |
| sightline | edge-n | 135 | 248,450 | 900 / 750,000 |
| sightline | edge-s | 194 | 299,744 | 900 / 750,000 |
| sightline | edge-w | 58 | 205,396 | 900 / 750,000 |
| sightline | edge-e | 256 | 339,426 | 900 / 750,000 |

- Sector maxima: overall max **408** calls (`survey overview`, 560,568 tris) and **560,568** triangles (`survey overview`, 408 calls); survey max **408** calls / **560,568** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L13 | 107 → 107 | +0.0% | 230,284 → 230,284 | +0.0% | 408 → 408 | +0.0% | 560,568 → 560,568 | +0.0% |`; content `| L13 | 502 → 502 | +0.0% | 20 → 20 | +0.0% | 3 → 3 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L13` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L13.txt`, `artifacts/tokyo/sectors/L13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L13` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L13.txt`, `artifacts/tokyo/void/L13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L13` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L13.txt`, `artifacts/tokyo/sectors/L13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
