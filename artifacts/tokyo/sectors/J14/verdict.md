# J14 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 2 roads: road 3 Tokyo Bay Run (s 2633.3–2963.1; y 0–0 m, 333.3 m); road 6 Grand Tokyo Tour (s 368.7–694.9; y 0–0 m, 329.77 m).
- Road probes: **329 stations in-sector** (Tokyo Bay Run (165 st), Grand Tokyo Tour (164 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **8** benign at-grade port/junction samples (road 6 (8 overlap samples, owned by road 3); 0.00 m height mismatch, 0.00 m sink, matching C11/C12/D09/D11/F10/A11/B12).
- Parking slots: **9** probed, **0** blocked (max ground gap **0.00 m**, station range **2647–2935**).
- Terminal gates: **0** in sector.
- Content & tiles: **2,188 instances**, **119 solids** (10 crossing), **43 glows**, **11 city tiles** (9 shared → **153** instanced meshes / **58,072** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **115** owned/probed in J14 (**115** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge defers to Z10): z@640 J13/J14 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.77); x@2240 J14/K14 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.16); z@960 J14/J15 (155/155 covered, 0 voids, 0 sinks, y -0.35..79.03).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 90.07 m**.
- Materials: `MeshBasicMaterial`: 113, `MeshStandardMaterial`: 176.
- Surfaces hit: Tokyo Bay sheen (MeshBasicMaterial): 110; RoadAsphalt sector (MeshStandardMaterial): 29; Mesh (MeshStandardMaterial): 135; Tokyo city floor (MeshStandardMaterial): 12; Mesh (MeshBasicMaterial): 3.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `street-left.jpg`, `clay.jpg`, `road-6-532.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-3-2798.jpg`, `road-6-532.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`).
- Scene observation: Busy southern bayfront corridor (`road 3` and `road 6` at `y = 0 m`, `2,188` instances, `43` glows, `9` parking slots, `8` benign `road 3`/`road 6` at-grade overlaps). `street-forward.jpg`, `street-left.jpg`, `clay.jpg`, and `road-6-532.jpg` confirm dense grounded buildings, sidewalks, crossroads markings, and solid waterfront transition.
- In-sector / nearest stations: 329 in-sector road stations; edge-probe origins span `edge-n` road 6 s=380, `edge-s` road 6 s=692, `edge-w` road 3 s=2952, `edge-e` road 3 s=2624 (6.9 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **434** road stations sampled (range 0–298.7 m) across 36 grid targets → **28 visible / 5 clear** (blocker hits: `instanced`: 3656; 5 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 279 | 298,288 | 900 / 750,000 |
| survey | clay | 277 | 297,536 | 900 / 750,000 |
| survey | plan | 279 | 298,288 | 900 / 750,000 |
| survey | overview | 546 | 615,178 | 900 / 750,000 |
| survey | road-3-2798 | 223 | 298,438 | 900 / 750,000 |
| survey | road-6-532 | 303 | 291,594 | 900 / 750,000 |
| survey | street-forward | 204 | 292,190 | 900 / 750,000 |
| survey | street-back | 178 | 255,674 | 900 / 750,000 |
| survey | street-left | 323 | 291,874 | 900 / 750,000 |
| survey | street-right | 230 | 343,974 | 900 / 750,000 |
| batch | plan-clay | 236 | 276,810 | 900 / 750,000 |
| batch | overview | 546 | 615,178 | 900 / 750,000 |
| batch | street | 204 | 292,190 | 900 / 750,000 |
| sightline | sight-1 | 247 | 290,624 | 900 / 750,000 |
| sightline | sight-2 | 316 | 365,386 | 900 / 750,000 |
| sightline | sight-3 | 302 | 315,464 | 900 / 750,000 |
| sightline | edge-n | 302 | 312,436 | 900 / 750,000 |
| sightline | edge-s | 242 | 340,558 | 900 / 750,000 |
| sightline | edge-w | 268 | 295,596 | 900 / 750,000 |
| sightline | edge-e | 328 | 357,672 | 900 / 750,000 |

- Sector maxima: overall max **546** calls (`survey overview`, 615,178 tris) and **615,178** triangles (`survey overview`, 546 calls); survey max **546** calls / **615,178** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J14 | 279 → 279 | +0.0% | 298,288 → 298,288 | +0.0% | 546 → 546 | +0.0% | 615,178 → 615,178 | +0.0% |`; content `| J14 | 2,188 → 2,188 | +0.0% | 119 → 119 | +0.0% | 43 → 43 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J14` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J14.txt`, `artifacts/tokyo/sectors/J14/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J14` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J14.txt`, `artifacts/tokyo/void/J14.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J14` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J14.txt`, `artifacts/tokyo/sectors/J14/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
