# J17 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 1473.1–1762; y 8.31–12.73 m, 292.4 m).
- Road probes: **145 stations in-sector** (Grand Tokyo Tour (145 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 6 Grand Tokyo Tour): **73** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **701 instances**, **48 solids** (6 crossing), **9 glows**, **8 city tiles** (6 shared → **119** instanced meshes / **19,014** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **46** owned/probed in J17 (**46** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (2) (west edge defers to Z10; south edge is the outer `z = 1920 m` map boundary): z@1600 J16/J17 (155/155 covered, 0 voids, 0 sinks, y -0.35..74.53); x@2240 J17/K17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to 106.93 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 224; RoadAsphalt sector (MeshStandardMaterial): 8; Tokyo city floor (MeshStandardMaterial): 57.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-6-1618.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-1618.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Southern Z07 active viaduct carrying `Grand Tokyo Tour` (`road 6`, `y = 8.31..12.73 m`, `9.05 m` continuous barriers, `0` openings, `0` gaps) near the southern boundary of the zone. `road-6-1618.jpg` and `sheet.jpg` verify clean parapet alignment, grounded high-rises (`maxY = 106.93 m`), and `0v/0c` sightlines (`J17/I17` west seam defers to Z10; south edge bounds the map).
- In-sector / nearest stations: 145 in-sector road stations; edge-probe origins span `edge-n` road 6 s=1524, `edge-s` road 6 s=1704, `edge-w` road 6 s=1756, `edge-e` road 6 s=1512.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **162** road stations sampled (range 0–299.2 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 5028, `RoadShouldersAndVerges sector`: 53, `RoadAsphalt sector`: 734, `RoadMarkings sector`: 12; all intervening sightlines blocked before reaching the sector floor).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 223 | 237,958 | 900 / 750,000 |
| survey | clay | 221 | 237,206 | 900 / 750,000 |
| survey | plan | 223 | 237,958 | 900 / 750,000 |
| survey | overview | 517 | 531,750 | 900 / 750,000 |
| survey | road-6-1618 | 158 | 209,656 | 900 / 750,000 |
| survey | street-forward | 154 | 209,568 | 900 / 750,000 |
| survey | street-back | 216 | 265,182 | 900 / 750,000 |
| survey | street-left | 49 | 190,786 | 900 / 750,000 |
| survey | street-right | 382 | 357,076 | 900 / 750,000 |
| batch | plan-clay | 182 | 216,136 | 900 / 750,000 |
| batch | overview | 517 | 531,750 | 900 / 750,000 |
| batch | street | 154 | 209,568 | 900 / 750,000 |
| sightline | edge-n | 110 | 205,222 | 900 / 750,000 |
| sightline | edge-s | 96 | 200,738 | 900 / 750,000 |
| sightline | edge-w | 145 | 211,656 | 900 / 750,000 |
| sightline | edge-e | 134 | 208,150 | 900 / 750,000 |

- Sector maxima: overall max **517** calls (`survey overview`, 531,750 tris) and **531,750** triangles (`survey overview`, 517 calls); survey max **517** calls / **531,750** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J17 | 223 → 223 | +0.0% | 237,958 → 237,958 | +0.0% | 517 → 517 | +0.0% | 531,750 → 531,750 | +0.0% |`; content `| J17 | 701 → 701 | +0.0% | 48 → 48 | +0.0% | 9 → 9 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J17` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J17.txt`, `artifacts/tokyo/sectors/J17/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J17` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J17.txt`, `artifacts/tokyo/void/J17.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J17` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J17.txt`, `artifacts/tokyo/sectors/J17/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
