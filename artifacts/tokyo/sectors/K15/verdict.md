# K15 — link / link — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 10 District link (s 144.5–335; y 4.34–5.81 m, 193.86 m).
- Road probes: **96 stations in-sector** (District link (96 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 10 District link): **48** samples, asphalt half-width **6 m**, barrier span **7.05–7.05 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **463 instances**, **35 solids** (8 crossing), **6 glows**, **7 city tiles** (6 shared → **105** instanced meshes / **16,716** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **32** owned/probed in K15 (**32** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@960 K14/K15 (155/155 covered, 0 voids, 0 sinks, y -0.35..98.98); x@2240 J15/K15 (155/155 covered, 0 voids, 0 sinks, y -0.35..99.77); x@2560 K15/L15 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@1280 K15/K16 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to 101.35 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 189; RoadAsphalt sector (MeshStandardMaterial): 4; RoadShouldersAndVerges sector (MeshStandardMaterial): 1; Tokyo city floor (MeshStandardMaterial): 95.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-10-240.jpg`, `views/sight-1.jpg`, `clay.jpg`, `overview.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-10-240.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Descending ramp link carrying `District link` (`road 10`, `y = 4.34..5.81 m`) down toward `K14`. `road-10-240.jpg`, `views/sight-1.jpg`, `clay.jpg`, and `overview.jpg` confirm continuous ramp structure, solid `-0.38/-0.35 m` ground apron, and grounded roadside towers. **Visual note:** a visual-only `夜光電機` storefront blade sign (`TokyoCity.js:654`) sits close to the elevated `road 10` parapet shoulder outside the 6.0 m drivable asphalt (`0` collider / `0` barrier intrusion, matching the pre-existing `I01`/`I09`/`H04..H06`/`E07`/`E08` pattern).
- In-sector / nearest stations: 96 in-sector road stations; edge-probe origins span `edge-n` road 10 s=144, `edge-s` road 6 s=1204 (105.6 m), `edge-w` road 10 s=368 (26.7 m), `edge-e` road 10 s=100 (23.5 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **332** road stations sampled (range 0–298.5 m) across 36 grid targets → **35 visible / 34 clear** (blocker hits: `instanced`: 1084, `RoadAsphalt sector`: 53, `RoadMarkings sector`: 3, `RoadShouldersAndVerges sector`: 9; 34 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 272 | 297,120 | 900 / 750,000 |
| survey | clay | 270 | 296,368 | 900 / 750,000 |
| survey | plan | 272 | 297,120 | 900 / 750,000 |
| survey | overview | 588 | 622,954 | 900 / 750,000 |
| survey | road-10-240 | 330 | 306,494 | 900 / 750,000 |
| survey | street-forward | 323 | 303,818 | 900 / 750,000 |
| survey | street-back | 135 | 228,728 | 900 / 750,000 |
| survey | street-left | 110 | 211,388 | 900 / 750,000 |
| survey | street-right | 371 | 389,106 | 900 / 750,000 |
| batch | plan-clay | 231 | 276,350 | 900 / 750,000 |
| batch | overview | 588 | 622,954 | 900 / 750,000 |
| batch | street | 322 | 303,794 | 900 / 750,000 |
| sightline | sight-1 | 195 | 260,086 | 900 / 750,000 |
| sightline | sight-2 | 223 | 280,842 | 900 / 750,000 |
| sightline | sight-3 | 358 | 325,132 | 900 / 750,000 |
| sightline | sight-4 | 202 | 262,690 | 900 / 750,000 |
| sightline | edge-n | 171 | 249,314 | 900 / 750,000 |
| sightline | edge-s | 236 | 300,442 | 900 / 750,000 |
| sightline | edge-w | 111 | 219,570 | 900 / 750,000 |
| sightline | edge-e | 221 | 260,368 | 900 / 750,000 |

- Sector maxima: overall max **588** calls (`survey overview`, 622,954 tris) and **622,954** triangles (`survey overview`, 588 calls); survey max **588** calls / **622,954** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| K15 | 272 → 272 | +0.0% | 297,120 → 297,120 | +0.0% | 588 → 588 | +0.0% | 622,954 → 622,954 | +0.0% |`; content `| K15 | 463 → 463 | +0.0% | 35 → 35 | +0.0% | 6 → 6 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs K15` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-K15.txt`, `artifacts/tokyo/sectors/K15/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs K15` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-K15.txt`, `artifacts/tokyo/void/K15.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs K15` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-K15.txt`, `artifacts/tokyo/sectors/K15/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
