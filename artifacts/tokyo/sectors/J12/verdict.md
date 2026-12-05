# J12 — bay / port — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 3 roads: road 3 Tokyo Bay Run (s 491.3–868.7; y 0–0 m, 380.81 m); road 6 Grand Tokyo Tour (s 1.7–39.1, 14726.1–14991.2; y 0–0 m, 309.15 m); road 11 Shibaura Dock Arena (s 1.7–41.7, 111.8–258.6; y 0–0 m, 194.32 m).
- Road probes: **435 stations in-sector** (Tokyo Bay Run (189 st), Grand Tokyo Tour (152 st), Shibaura Dock Arena (94 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Same-height junction overlaps: **84** benign at-grade port/junction samples (road 6 (30 overlap samples, owned by road 3); road 11 (54 overlap samples, owned by road 3); 0.00 m height mismatch, 0.00 m sink, matching C11/C12/D09/D11/F10/A11/B12).
- Parking slots: **10** probed, **0** blocked (max ground gap **0.00 m**, station range **503–791**).
- Terminal gates: **0** in sector.
- Landmarks: **Tokyo Bay** (district, road 3 @ 820, `(2172.85, 275.67)`); **Dock sector 2** (gymkhana, road 11 @ 120, `(2127.04, 310.07)`); **Dock sector 3** (gymkhana, road 11 @ 195, `(2121.41, 243.19)`).
- Content & tiles: **1,321 instances**, **74 solids** (6 crossing), **17 glows**, **10 city tiles** (6 shared → **94** instanced meshes / **28,810** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **70** owned/probed in J12 (**70** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1920 I12/J12 (155/155 covered, 0 voids, 0 sinks, y -1.37..19.85); z@0 J11/J12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@2240 J12/K12 (155/155 covered, 0 voids, 0 sinks, y -0.38..9.92); z@320 J12/J13 (155/155 covered, 0 voids, 0 sinks, y -1.37..28.4).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no declared water sectors — `-1.37 m` harbour surfaces are bounded Tokyo Bay basin water inside solid quay walls).
- Surface range: **-1.37 to 9.92 m**.
- Materials: `MeshStandardMaterial`: 208, `MeshBasicMaterial`: 81.
- Surfaces hit: Mesh (MeshStandardMaterial): 167; Tokyo city floor (MeshStandardMaterial): 20; RoadAsphalt sector (MeshStandardMaterial): 21; Tokyo Bay sheen (MeshBasicMaterial): 80; Mesh (MeshBasicMaterial): 1.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `street-forward.jpg`, `landmark-3-820.jpg`, `landmark-11-120.jpg`, `landmark-11-195.jpg`, `road-11-185.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `landmark-11-120.jpg`, `landmark-11-195.jpg`, `landmark-3-820.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-11-185.jpg`, `road-11-22.jpg`, `road-3-680.jpg`, `road-6-14859.jpg`, `road-6-20.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, `views/sight-3.jpg`, `views/sight-4.jpg`).
- Scene observation: Primary harbour complex (`Shibaura Dock Arena` + `Tokyo Bay` + `Dock sector 2` / `Dock sector 3`) spanning `road 3`, `road 6`, and `road 11` on flat `y = 0 m` docklands with `10` parking slots and `84` benign same-height ownership overlaps at the three-road apron junction. `street-forward.jpg`, `road-11-185.jpg`, and all three `landmark-*` stills verify continuous pier aprons, orange safety pylons, `湾岸 1`/`湾岸 2` gymkhana gates, quay bulkheads over `-1.37 m` basin water, and grounded lighting poles.
- In-sector / nearest stations: 435 in-sector road stations; edge-probe origins span `edge-n` road 3 s=620, `edge-s` road 11 s=132, `edge-w` road 3 s=492, `edge-e` road 3 s=748.
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **352** road stations sampled (range 0–298.1 m) across 36 grid targets → **32 visible / 14 clear** (blocker hits: `instanced`: 2657; 14 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 222 | 279,860 | 900 / 750,000 |
| survey | clay | 220 | 279,108 | 900 / 750,000 |
| survey | plan | 222 | 279,860 | 900 / 750,000 |
| survey | overview | 458 | 532,794 | 900 / 750,000 |
| survey | road-3-680 | 184 | 264,876 | 900 / 750,000 |
| survey | road-6-14859 | 135 | 233,556 | 900 / 750,000 |
| survey | road-11-185 | 97 | 222,248 | 900 / 750,000 |
| survey | road-11-22 | 249 | 303,120 | 900 / 750,000 |
| survey | road-6-20 | 255 | 305,874 | 900 / 750,000 |
| survey | landmark-3-820 | 231 | 290,594 | 900 / 750,000 |
| survey | landmark-11-120 | 232 | 355,318 | 900 / 750,000 |
| survey | landmark-11-195 | 89 | 214,246 | 900 / 750,000 |
| survey | street-forward | 158 | 251,998 | 900 / 750,000 |
| survey | street-back | 335 | 386,444 | 900 / 750,000 |
| survey | street-left | 71 | 222,934 | 900 / 750,000 |
| survey | street-right | 224 | 332,840 | 900 / 750,000 |
| batch | plan-clay | 179 | 258,382 | 900 / 750,000 |
| batch | overview | 458 | 532,794 | 900 / 750,000 |
| batch | street | 158 | 251,998 | 900 / 750,000 |
| sightline | sight-1 | 192 | 278,648 | 900 / 750,000 |
| sightline | sight-2 | 173 | 249,900 | 900 / 750,000 |
| sightline | sight-3 | 74 | 215,130 | 900 / 750,000 |
| sightline | sight-4 | 108 | 260,246 | 900 / 750,000 |
| sightline | edge-n | 182 | 261,482 | 900 / 750,000 |
| sightline | edge-s | 196 | 329,586 | 900 / 750,000 |
| sightline | edge-w | 173 | 251,144 | 900 / 750,000 |
| sightline | edge-e | 313 | 373,130 | 900 / 750,000 |

- Sector maxima: overall max **458** calls (`survey overview`, 532,794 tris) and **532,794** triangles (`survey overview`, 458 calls); survey max **458** calls / **532,794** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J12 | 222 → 222 | +0.0% | 279,860 → 279,860 | +0.0% | 458 → 458 | +0.0% | 532,794 → 532,794 | +0.0% |`; content `| J12 | 1,321 → 1,321 | +0.0% | 74 → 74 | +0.0% | 17 → 17 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J12` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J12.txt`, `artifacts/tokyo/sectors/J12/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J12` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J12.txt`, `artifacts/tokyo/void/J12.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J12` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J12.txt`, `artifacts/tokyo/sectors/J12/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
