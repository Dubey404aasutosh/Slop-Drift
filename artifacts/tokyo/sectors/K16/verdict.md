# K16 — tour / tour — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 6 Grand Tokyo Tour (s 1174.1–1344; y 4.57–6.55 m, 173.12 m).
- Road probes: **85 stations in-sector** (Grand Tokyo Tour (85 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 6 Grand Tokyo Tour): **43** samples, asphalt half-width **8 m**, barrier span **9.05–9.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **421 instances**, **32 solids** (10 crossing), **3 glows**, **4 city tiles** (3 shared → **55** instanced meshes / **12,336** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **25** owned/probed in K16 (**25** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@1280 K15/K16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@2240 J16/K16 (155/155 covered, 0 voids, 0 sinks, y -0.35..72.65); x@2560 K16/L16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@1600 K16/K17 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to 96.53 m**.
- Materials: `MeshStandardMaterial`: 288, `MeshBasicMaterial`: 1.
- Surfaces hit: Mesh (MeshStandardMaterial): 148; Tokyo city floor (MeshStandardMaterial): 136; RoadAsphalt sector (MeshStandardMaterial): 4; Mesh (MeshBasicMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `street-back.jpg`, `road-6-1259.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-6-1259.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Sweeping elevated turn of `Grand Tokyo Tour` (`road 6`, `y = 4.57..6.55 m`, `8.0 m` half-width, `9.05 m` barriers). `street-forward.jpg`, `street-back.jpg`, `road-6-1259.jpg`, and `views/sight-1.jpg` confirm clean sightlines and continuous carriageway geometry. **Visual note:** on the curved span, spline-following `RoadView` W-beam guardrail mesh (`9.05 m` offset) slightly grazes inside `TokyoCity.js:878` straight `9 m` concrete parapet chords (`8.775..9.225 m`); this visual-only overlap sits outside the `8.0 m` drivable asphalt (`0` collider / `0` barrier intrusion), matching accepted elevated curves in Z01–Z06.
- In-sector / nearest stations: 85 in-sector road stations; edge-probe origins span `edge-n` road 6 s=1204, `edge-s` road 6 s=1320, `edge-w` road 6 s=1284, `edge-e` road 6 s=1260.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **178** road stations sampled (range 0–298.9 m) across 36 grid targets → **17 visible / 16 clear** (blocker hits: `instanced`: 4919, `RoadAsphalt sector`: 444, `Guardrails sector`: 26, `RoadShouldersAndVerges sector`: 27, `RoadMarkings sector`: 7; 16 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 203 | 253,926 | 900 / 750,000 |
| survey | clay | 201 | 253,174 | 900 / 750,000 |
| survey | plan | 203 | 253,926 | 900 / 750,000 |
| survey | overview | 475 | 559,034 | 900 / 750,000 |
| survey | road-6-1259 | 186 | 217,964 | 900 / 750,000 |
| survey | street-forward | 115 | 205,042 | 900 / 750,000 |
| survey | street-back | 321 | 332,220 | 900 / 750,000 |
| survey | street-left | 48 | 190,252 | 900 / 750,000 |
| survey | street-right | 400 | 326,686 | 900 / 750,000 |
| batch | plan-clay | 161 | 231,192 | 900 / 750,000 |
| batch | overview | 475 | 559,034 | 900 / 750,000 |
| batch | street | 115 | 205,042 | 900 / 750,000 |
| sightline | sight-1 | 175 | 237,972 | 900 / 750,000 |
| sightline | sight-2 | 132 | 227,166 | 900 / 750,000 |
| sightline | sight-3 | 188 | 247,074 | 900 / 750,000 |
| sightline | sight-4 | 181 | 242,070 | 900 / 750,000 |
| sightline | edge-n | 65 | 193,398 | 900 / 750,000 |
| sightline | edge-s | 73 | 204,762 | 900 / 750,000 |
| sightline | edge-w | 58 | 196,756 | 900 / 750,000 |
| sightline | edge-e | 49 | 190,264 | 900 / 750,000 |

- Sector maxima: overall max **475** calls (`survey overview`, 559,034 tris) and **559,034** triangles (`survey overview`, 475 calls); survey max **475** calls / **559,034** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| K16 | 203 → 203 | +0.0% | 253,926 → 253,926 | +0.0% | 475 → 475 | +0.0% | 559,034 → 559,034 | +0.0% |`; content `| K16 | 421 → 421 | +0.0% | 32 → 32 | +0.0% | 3 → 3 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs K16` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-K16.txt`, `artifacts/tokyo/sectors/K16/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs K16` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-K16.txt`, `artifacts/tokyo/void/K16.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs K16` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-K16.txt`, `artifacts/tokyo/sectors/K16/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
