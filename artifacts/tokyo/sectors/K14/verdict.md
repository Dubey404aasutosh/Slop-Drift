# K14 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 3 Tokyo Bay Run (s 2262.7–2629.9; y 0–4.53 m, 370.56 m); road 10 District link (s 1.7–141.1; y 3.24–4.32 m, 142.84 m).
- Road probes: **254 stations in-sector** (Tokyo Bay Run (184 st), District link (70 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 3 Tokyo Bay Run): **21** samples, asphalt half-width **7.5 m**, barrier span **8.55–10.05 m**, **7** entrance openings (elevated Y-junction gore openings), **0** misses.
- Barrier edge (road 10 District link): **35** samples, asphalt half-width **6 m**, barrier span **7.05–7.05 m**, **8** entrance openings (elevated Y-junction gore openings), **0** misses.
- Parking slots: **9** probed, **0** blocked (max ground gap **0.09 m**, station range **2359–2615**).
- Terminal gates: **0** in sector.
- Content & tiles: **833 instances**, **49 solids** (6 crossing), **10 glows**, **8 city tiles** (6 shared → **97** instanced meshes / **22,444** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **45** owned/probed in K14 (**45** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@640 K13/K14 (155/155 covered, 0 voids, 0 sinks, y -1.37..-1.37); x@2240 J14/K14 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.16); x@2560 K14/L14 (155/155 covered, 0 voids, 0 sinks, y -1.37..5.23); z@960 K14/K15 (155/155 covered, 0 voids, 0 sinks, y -0.35..98.98).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 78.09 m**.
- Materials: `MeshBasicMaterial`: 174, `MeshStandardMaterial`: 115.
- Surfaces hit: Tokyo Bay sheen (MeshBasicMaterial): 173; RoadAsphalt sector (MeshStandardMaterial): 18; Mesh (MeshStandardMaterial): 69; Tokyo city floor (MeshStandardMaterial): 26; RoadMarkings sector (MeshStandardMaterial): 1; Mesh (MeshBasicMaterial): 1; RoadShouldersAndVerges sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `road-3-2446.jpg`, `road-10-71.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-10-71.jpg`, `road-3-2446.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Elevated Y-interchange where `District link` (`road 10`, `y = 3.24..4.32 m`) branches west off ascending `Tokyo Bay Run` (`road 3`, `y = 0..4.53 m`), alongside `9` unblocked parking slots (`maxGap = 0.09 m`). Barrier openings (`7` on road 3, `8` on road 10) correspond cleanly to the gore/ramp splits (`0` barrier misses, `0` gaps), and `road-3-2446.jpg` / `road-10-71.jpg` confirm solid ramp parapets, piers, and bay clearance.
- In-sector / nearest stations: 254 in-sector road stations; edge-probe origins span `edge-n` road 3 s=2584, `edge-s` road 10 s=144 (0.5 m), `edge-w` road 3 s=2624, `edge-e` road 3 s=2260 (1.8 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **428** road stations sampled (range 0–299.3 m) across 36 grid targets → **36 visible / 12 clear** (blocker hits: `instanced`: 405, `Guardrails sector`: 4, `RoadAsphalt sector`: 9, `RoadShouldersAndVerges sector`: 40, `RoadMarkings sector`: 1; 12 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 261 | 299,354 | 900 / 750,000 |
| survey | clay | 259 | 298,602 | 900 / 750,000 |
| survey | plan | 261 | 299,354 | 900 / 750,000 |
| survey | overview | 582 | 630,074 | 900 / 750,000 |
| survey | road-3-2446 | 320 | 368,786 | 900 / 750,000 |
| survey | road-10-71 | 346 | 320,652 | 900 / 750,000 |
| survey | street-forward | 326 | 372,566 | 900 / 750,000 |
| survey | street-back | 91 | 207,658 | 900 / 750,000 |
| survey | street-left | 288 | 296,748 | 900 / 750,000 |
| survey | street-right | 109 | 242,462 | 900 / 750,000 |
| batch | plan-clay | 217 | 275,652 | 900 / 750,000 |
| batch | overview | 582 | 630,074 | 900 / 750,000 |
| batch | street | 326 | 372,566 | 900 / 750,000 |
| sightline | sight-1 | 248 | 295,714 | 900 / 750,000 |
| sightline | sight-2 | 259 | 292,108 | 900 / 750,000 |
| sightline | sight-3 | 266 | 294,288 | 900 / 750,000 |
| sightline | sight-4 | 283 | 308,362 | 900 / 750,000 |
| sightline | edge-n | 121 | 229,070 | 900 / 750,000 |
| sightline | edge-s | 202 | 290,438 | 900 / 750,000 |
| sightline | edge-w | 123 | 229,898 | 900 / 750,000 |
| sightline | edge-e | 349 | 378,442 | 900 / 750,000 |

- Sector maxima: overall max **582** calls (`survey overview`, 630,074 tris) and **630,074** triangles (`survey overview`, 582 calls); survey max **582** calls / **630,074** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| K14 | 261 → 261 | +0.0% | 299,354 → 299,354 | +0.0% | 582 → 582 | +0.0% | 630,074 → 630,074 | +0.0% |`; content `| K14 | 833 → 833 | +0.0% | 49 → 49 | +0.0% | 10 → 10 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs K14` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-K14.txt`, `artifacts/tokyo/sectors/K14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs K14` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-K14.txt`, `artifacts/tokyo/void/K14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs K14` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-K14.txt`, `artifacts/tokyo/sectors/K14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
