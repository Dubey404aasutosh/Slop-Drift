# J15 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 10 District link (s 338.4–715.9; y 5.84–9.4 m, 380.94 m); road 6 Grand Tokyo Tour (s 698.3–1055.1; y 0–2.48 m, 360.31 m).
- Road probes: **368 stations in-sector** (District link (189 st), Grand Tokyo Tour (179 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 10 District link): **95** samples, asphalt half-width **6 m**, barrier span **7.05–7.05 m**, **0** entrance openings, **0** misses.
- Barrier edge (road 6 Grand Tokyo Tour): **15** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **2,922 instances**, **160 solids** (16 crossing), **56 glows**, **9 city tiles** (8 shared → **201** instanced meshes / **59,468** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **152** owned/probed in J15 (**143** self, **9** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge defers to Z10): z@960 J14/J15 (155/155 covered, 0 voids, 0 sinks, y -0.35..79.03); x@2240 J15/K15 (155/155 covered, 0 voids, 0 sinks, y -0.35..99.77); z@1280 J15/J16 (155/155 covered, 0 voids, 0 sinks, y -0.35..89.11).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.35 to 102.66 m**.
- Materials: `MeshStandardMaterial`: 285, `MeshBasicMaterial`: 4.
- Surfaces hit: Mesh (MeshStandardMaterial): 260; Mesh (MeshBasicMaterial): 4; RoadAsphalt sector (MeshStandardMaterial): 25.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `road-10-527.jpg`, `road-6-877.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-10-527.jpg`, `road-6-877.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: High-density interchange (`District link` road 10 overhead at `y = 5.84..9.40 m` crossing ascending `Grand Tokyo Tour` road 6 at `y = 0..2.48 m`; `2,922` instances, `56` glows). Holds Z07 peak load at **680 calls / 644,978 tris** (`overview`) and **434 calls** (`sight-4`), well inside the `900 / 750,000` ceiling. `street-forward.jpg`, `road-10-527.jpg`, and `road-6-877.jpg` confirm clean grade separation, intact ramp barriers (`0` gaps), and grounded towers.
- In-sector / nearest stations: 368 in-sector road stations; edge-probe origins span `edge-n` road 6 s=692 (4 m), `edge-s` road 6 s=1004, `edge-w` road 6 s=844, `edge-e` road 10 s=368.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **378** road stations sampled (range 0–298.4 m) across 36 grid targets → **29 visible / 27 clear** (blocker hits: `instanced`: 4501, `RoadAsphalt sector`: 245, `Guardrails sector`: 7, `RoadShouldersAndVerges sector`: 22, `RoadMarkings sector`: 5; 27 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 333 | 308,540 | 900 / 750,000 |
| survey | clay | 331 | 307,788 | 900 / 750,000 |
| survey | plan | 333 | 308,540 | 900 / 750,000 |
| survey | overview | 680 | 644,978 | 900 / 750,000 |
| survey | road-10-527 | 244 | 258,412 | 900 / 750,000 |
| survey | road-6-877 | 226 | 251,604 | 900 / 750,000 |
| survey | street-forward | 231 | 252,996 | 900 / 750,000 |
| survey | street-back | 276 | 340,856 | 900 / 750,000 |
| survey | street-left | 227 | 279,940 | 900 / 750,000 |
| survey | street-right | 230 | 257,118 | 900 / 750,000 |
| batch | plan-clay | 290 | 287,062 | 900 / 750,000 |
| batch | overview | 680 | 644,978 | 900 / 750,000 |
| batch | street | 231 | 252,996 | 900 / 750,000 |
| sightline | sight-1 | 276 | 292,574 | 900 / 750,000 |
| sightline | sight-2 | 323 | 300,452 | 900 / 750,000 |
| sightline | sight-3 | 301 | 291,482 | 900 / 750,000 |
| sightline | sight-4 | 434 | 386,496 | 900 / 750,000 |
| sightline | edge-n | 291 | 282,258 | 900 / 750,000 |
| sightline | edge-s | 317 | 359,412 | 900 / 750,000 |
| sightline | edge-w | 221 | 264,830 | 900 / 750,000 |
| sightline | edge-e | 285 | 303,154 | 900 / 750,000 |

- Sector maxima: overall max **680** calls (`survey overview`, 644,978 tris) and **644,978** triangles (`survey overview`, 680 calls); survey max **680** calls / **644,978** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J15 | 333 → 333 | +0.0% | 308,540 → 308,540 | +0.0% | 680 → 680 | +0.0% | 644,978 → 644,978 | +0.0% |`; content `| J15 | 2,922 → 2,922 | +0.0% | 160 → 160 | +0.0% | 56 → 56 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J15` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J15.txt`, `artifacts/tokyo/sectors/J15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J15` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J15.txt`, `artifacts/tokyo/void/J15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J15` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J15.txt`, `artifacts/tokyo/sectors/J15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
