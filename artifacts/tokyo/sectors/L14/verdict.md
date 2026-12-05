# L14 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 3 Tokyo Bay Run (s 1759.5–2259.3; y 4.65–12 m, 503.24 m).
- Road probes: **250 stations in-sector** (Tokyo Bay Run (250 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 3 Tokyo Bay Run): **125** samples, asphalt half-width **7.5 m**, barrier span **8.55–8.55 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **460 instances**, **24 solids** (0 crossing), **4 glows**, **5 city tiles** (4 shared → **17** instanced meshes / **9,538** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **24** owned/probed in L14 (**24** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (east edge defers to Z08): z@640 L13/L14 (155/155 covered, 0 voids, 0 sinks, y -1.37..12); x@2560 K14/L14 (155/155 covered, 0 voids, 0 sinks, y -1.37..5.23); z@960 L14/L15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 18.43 m**.
- Materials: `MeshBasicMaterial`: 203, `MeshStandardMaterial`: 86.
- Surfaces hit: Tokyo Bay sheen (MeshBasicMaterial): 203; RoadAsphalt sector (MeshStandardMaterial): 22; RoadShouldersAndVerges sector (MeshStandardMaterial): 1; Tokyo city floor (MeshStandardMaterial): 35; Mesh (MeshStandardMaterial): 27; RoadMarkings sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-3-2009.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-2009.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`).
- Scene observation: Southeastern elevated curve of `Tokyo Bay Run` (`road 3`, `y = 4.65..12.00 m`) with continuous `8.55 m` barriers (`125` raised stations, `0` openings, `0` gaps). `road-3-2009.jpg` and `sheet.jpg` confirm crisp deck joints, grounded structural piers across the bay, and sealed horizon aprons (east seam defers to Z08).
- In-sector / nearest stations: 250 in-sector road stations; edge-probe origins span `edge-n` road 3 s=1756 (0.4 m), `edge-s` road 3 s=2100, `edge-w` road 3 s=2260, `edge-e` road 3 s=1916.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **230** road stations sampled (range 0–298.3 m) across 36 grid targets → **36 visible / 13 clear** (blocker hits: `instanced`: 10; 13 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 142 | 237,688 | 900 / 750,000 |
| survey | clay | 140 | 236,936 | 900 / 750,000 |
| survey | plan | 142 | 237,688 | 900 / 750,000 |
| survey | overview | 415 | 564,846 | 900 / 750,000 |
| survey | road-3-2009 | 302 | 326,344 | 900 / 750,000 |
| survey | street-forward | 286 | 310,428 | 900 / 750,000 |
| survey | street-back | 32 | 189,806 | 900 / 750,000 |
| survey | street-left | 29 | 184,954 | 900 / 750,000 |
| survey | street-right | 110 | 256,652 | 900 / 750,000 |
| batch | plan-clay | 102 | 220,466 | 900 / 750,000 |
| batch | overview | 415 | 564,846 | 900 / 750,000 |
| batch | street | 286 | 310,428 | 900 / 750,000 |
| sightline | sight-1 | 127 | 232,118 | 900 / 750,000 |
| sightline | sight-2 | 138 | 230,556 | 900 / 750,000 |
| sightline | edge-n | 173 | 268,498 | 900 / 750,000 |
| sightline | edge-s | 103 | 241,192 | 900 / 750,000 |
| sightline | edge-w | 58 | 209,150 | 900 / 750,000 |
| sightline | edge-e | 301 | 342,614 | 900 / 750,000 |

- Sector maxima: overall max **415** calls (`survey overview`, 564,846 tris) and **564,846** triangles (`survey overview`, 415 calls); survey max **415** calls / **564,846** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| L14 | 142 → 142 | +0.0% | 237,688 → 237,688 | +0.0% | 415 → 415 | +0.0% | 564,846 → 564,846 | +0.0% |`; content `| L14 | 460 → 460 | +0.0% | 24 → 24 | +0.0% | 4 → 4 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs L14` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-L14.txt`, `artifacts/tokyo/sectors/L14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs L14` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-L14.txt`, `artifacts/tokyo/void/L14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs L14` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-L14.txt`, `artifacts/tokyo/sectors/L14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
