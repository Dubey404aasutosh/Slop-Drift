# J13 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 4 roads: road 6 Grand Tokyo Tour (s 42.5–365.3; y 0–0 m, 326.35 m); road 9 District link (s 878.6–1167.5; y 0–0 m, 292.29 m); road 3 Tokyo Bay Run (s 872.1–957.1; y 0–0 m, 88.37 m); road 11 Shibaura Dock Arena (s 45.1–108.5; y 0–0 m, 65.98 m).
- Road probes: **382 stations in-sector** (Grand Tokyo Tour (162 st), District link (145 st), Tokyo Bay Run (43 st), Shibaura Dock Arena (32 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **12** benign at-grade port/junction samples (road 6 (1 overlap samples, owned by road 3); road 9 (11 overlap samples, owned by road 6); 0.00 m height mismatch, 0.00 m sink, matching C11/C12/D09/D11/F10/A11/B12).
- Parking slots: **2** probed, **0** blocked (max ground gap **0.00 m**, station range **919–951**).
- Terminal gates: **0** in sector.
- Landmarks: **Dock sector 1** (gymkhana, road 11 @ 45, `(2176.82, 320.63)`).
- Content & tiles: **1,522 instances**, **103 solids** (7 crossing), **10 glows**, **7 city tiles** (6 shared → **69** instanced meshes / **30,798** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **97** owned/probed in J13 (**97** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (west edge defers to Z10): z@320 J12/J13 (155/155 covered, 0 voids, 0 sinks, y -1.37..28.4); x@2240 J13/K13 (155/155 covered, 0 voids, 0 sinks, y -1.37..9.92); z@640 J13/J14 (155/155 covered, 0 voids, 0 sinks, y -1.37..0.77).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 0.77 m**.
- Materials: `MeshBasicMaterial`: 242, `MeshStandardMaterial`: 47.
- Surfaces hit: Tokyo Bay sheen (MeshBasicMaterial): 241; Mesh (MeshStandardMaterial): 15; RoadAsphalt sector (MeshStandardMaterial): 30; Tokyo city floor (MeshStandardMaterial): 1; Mesh (MeshBasicMaterial): 1; RoadMarkings sector (MeshStandardMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `road-6-204.jpg`, `landmark-11-45.jpg`, `road-11-77.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `landmark-11-45.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-11-77.jpg`, `road-3-915.jpg`, `road-6-204.jpg`, `road-9-1023.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`).
- Scene observation: Southern `Shibaura Dock Arena` (`Dock sector 1`) and `road 6` / `road 9` (`District link`) / `road 3` interchange at `y = 0 m` (`12` benign at-grade junction overlaps; `2` unblocked parking slots). `street-forward.jpg`, `road-6-204.jpg`, `road-11-77.jpg`, and `landmark-11-45.jpg` confirm flat drivable dock tarmac, intact quay copings beside `-1.37 m` basin water, clear overhead signage, and zero floating pier furniture.
- In-sector / nearest stations: 382 in-sector road stations; edge-probe origins span `edge-n` road 11 s=132 (20.9 m), `edge-s` road 6 s=380 (13 m), `edge-w` road 9 s=860 (16.4 m), `edge-e` road 6 s=192.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **495** road stations sampled (range 0–299.8 m) across 36 grid targets → **34 visible / 4 clear** (blocker hits: `instanced`: 2962; 4 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 187 | 279,350 | 900 / 750,000 |
| survey | clay | 185 | 278,598 | 900 / 750,000 |
| survey | plan | 187 | 279,350 | 900 / 750,000 |
| survey | overview | 465 | 559,714 | 900 / 750,000 |
| survey | road-6-204 | 302 | 310,934 | 900 / 750,000 |
| survey | road-9-1023 | 116 | 225,434 | 900 / 750,000 |
| survey | road-3-915 | 205 | 286,172 | 900 / 750,000 |
| survey | road-11-77 | 330 | 395,692 | 900 / 750,000 |
| survey | landmark-11-45 | 238 | 296,428 | 900 / 750,000 |
| survey | street-forward | 292 | 309,670 | 900 / 750,000 |
| survey | street-back | 180 | 277,320 | 900 / 750,000 |
| survey | street-left | 109 | 231,514 | 900 / 750,000 |
| survey | street-right | 270 | 360,584 | 900 / 750,000 |
| batch | plan-clay | 144 | 257,872 | 900 / 750,000 |
| batch | overview | 465 | 559,714 | 900 / 750,000 |
| batch | street | 292 | 309,670 | 900 / 750,000 |
| sightline | sight-1 | 250 | 306,908 | 900 / 750,000 |
| sightline | sight-2 | 229 | 292,366 | 900 / 750,000 |
| sightline | sight-3 | 247 | 290,624 | 900 / 750,000 |
| sightline | edge-n | 236 | 300,302 | 900 / 750,000 |
| sightline | edge-s | 254 | 345,552 | 900 / 750,000 |
| sightline | edge-w | 191 | 286,692 | 900 / 750,000 |
| sightline | edge-e | 263 | 354,184 | 900 / 750,000 |

- Sector maxima: overall max **465** calls (`survey overview`, 559,714 tris) and **559,714** triangles (`survey overview`, 465 calls); survey max **465** calls / **559,714** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J13 | 187 → 187 | +0.0% | 279,350 → 279,350 | +0.0% | 465 → 465 | +0.0% | 559,714 → 559,714 | +0.0% |`; content `| J13 | 1,522 → 1,522 | +0.0% | 103 → 103 | +0.0% | 10 → 10 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J13` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J13.txt`, `artifacts/tokyo/sectors/J13/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J13` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J13.txt`, `artifacts/tokyo/void/J13.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J13` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J13.txt`, `artifacts/tokyo/sectors/J13/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
