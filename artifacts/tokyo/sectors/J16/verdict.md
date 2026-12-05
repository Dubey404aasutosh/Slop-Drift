# J16 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 1058.5–1170.7, 1347.4–1469.7; y 2.53–8.26 m, 241.4 m).
- Road probes: **119 stations in-sector** (Grand Tokyo Tour (119 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 6 Grand Tokyo Tour): **60** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **560 instances**, **46 solids** (18 crossing), **6 glows**, **6 city tiles** (6 shared → **108** instanced meshes / **19,300** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **38** owned/probed in J16 (**38** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge defers to Z10): z@1280 J15/J16 (155/155 covered, 0 voids, 0 sinks, y -0.35..89.11); x@2240 J16/K16 (155/155 covered, 0 voids, 0 sinks, y -0.35..72.65); z@1600 J16/J17 (155/155 covered, 0 voids, 0 sinks, y -0.35..74.53).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to 74.01 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 242; RoadAsphalt sector (MeshStandardMaterial): 5; RoadMarkings sector (MeshStandardMaterial): 1; RoadShouldersAndVerges sector (MeshStandardMaterial): 1; Tokyo city floor (MeshStandardMaterial): 40.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-6-1409.jpg`, `views/sight-1.jpg`, `street-left.jpg`, `clay.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-1115.jpg`, `road-6-1409.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Ascending southern viaduct carrying `Grand Tokyo Tour` (`road 6`, `y = 2.53..8.26 m`, `8.0 m` asphalt half-width, `9.05 m` continuous barriers). `road-6-1409.jpg`, `street-left.jpg`, `clay.jpg`, and `views/sight-1.jpg` confirm intact deck girders, seated towers on the ground below, and `0` voids across all `11/11` clear sightlines.
- In-sector / nearest stations: 119 in-sector road stations; edge-probe origins span `edge-n` road 6 s=1004 (37.6 m), `edge-s` road 6 s=1524 (35.9 m), `edge-w` road 10 s=808 (75.6 m), `edge-e` road 6 s=1284 (36 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **281** road stations sampled (range 0–298.6 m) across 36 grid targets → **11 visible / 11 clear** (blocker hits: `instanced`: 7091, `RoadAsphalt sector`: 204, `Guardrails sector`: 30, `RoadShouldersAndVerges sector`: 7, `RoadMarkings sector`: 8; 11 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 291 | 281,562 | 900 / 750,000 |
| survey | clay | 289 | 280,810 | 900 / 750,000 |
| survey | plan | 291 | 281,562 | 900 / 750,000 |
| survey | overview | 608 | 582,660 | 900 / 750,000 |
| survey | road-6-1409 | 192 | 212,388 | 900 / 750,000 |
| survey | road-6-1115 | 96 | 205,208 | 900 / 750,000 |
| survey | street-forward | 192 | 212,388 | 900 / 750,000 |
| survey | street-back | 185 | 249,392 | 900 / 750,000 |
| survey | street-left | 49 | 186,070 | 900 / 750,000 |
| survey | street-right | 397 | 368,488 | 900 / 750,000 |
| batch | plan-clay | 248 | 260,084 | 900 / 750,000 |
| batch | overview | 608 | 582,660 | 900 / 750,000 |
| batch | street | 192 | 212,388 | 900 / 750,000 |
| sightline | sight-1 | 345 | 279,630 | 900 / 750,000 |
| sightline | sight-2 | 331 | 280,802 | 900 / 750,000 |
| sightline | sight-3 | 354 | 340,424 | 900 / 750,000 |
| sightline | sight-4 | 322 | 271,872 | 900 / 750,000 |
| sightline | edge-n | 241 | 258,716 | 900 / 750,000 |
| sightline | edge-s | 354 | 355,336 | 900 / 750,000 |
| sightline | edge-w | 219 | 251,158 | 900 / 750,000 |
| sightline | edge-e | 387 | 325,194 | 900 / 750,000 |

- Sector maxima: overall max **608** calls (`survey overview`, 582,660 tris) and **582,660** triangles (`survey overview`, 608 calls); survey max **608** calls / **582,660** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J16 | 291 → 291 | +0.0% | 281,562 → 281,562 | +0.0% | 608 → 608 | +0.0% | 582,660 → 582,660 | +0.0% |`; content `| J16 | 560 → 560 | +0.0% | 46 → 46 | +0.0% | 6 → 6 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J16` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J16.txt`, `artifacts/tokyo/sectors/J16/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J16` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J16.txt`, `artifacts/tokyo/void/J16.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J16` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J16.txt`, `artifacts/tokyo/sectors/J16/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
