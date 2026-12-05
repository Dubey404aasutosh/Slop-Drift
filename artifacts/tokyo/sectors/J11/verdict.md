# J11 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses J11 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in J11 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): z@-320 J10/J11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@1920 I11/J11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); x@2240 J11/K11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@0 J11/J12 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`, `views/sight-1.jpg`).
- Scene observation: Empty `-0.38 m` `Tokyo city floor` backdrop directly north of `Shibaura Dock Arena` (`J12`). `views/sight-1.jpg`, `sheet.jpg`, and stitch seams (`J10/J11`, `I11/J11`, `J11/K11`, `J11/J12`) verify an intact continuous apron wherever the 32 clear rays from `road 3` reach across the boundary.
- Nearest road / station / distance: nearest edge-probe station is **road 3 s=492** (125.3 m from sector bounds, 326.1 m from sector centre, via `edge-w`); batch `street` uses `road 3 s=608` (291.8 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **160** road stations sampled (range 125.3–299.4 m) across 36 grid targets → **36 visible / 32 clear** (blocker hits: none; 32 clear rays land on covered `-0.35/-0.38 m` apron, bay, or road surfaces with 0 unsealed holes).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 76 | 209,058 | 900 / 750,000 |
| survey | clay | 74 | 208,306 | 900 / 750,000 |
| survey | plan | 76 | 209,058 | 900 / 750,000 |
| survey | overview | 255 | 424,960 | 900 / 750,000 |
| batch | plan-clay | 31 | 182,988 | 900 / 750,000 |
| batch | overview | 255 | 424,960 | 900 / 750,000 |
| batch | street | 103 | 257,790 | 900 / 750,000 |
| sightline | sight-1 | 129 | 274,646 | 900 / 750,000 |
| sightline | edge-n | 104 | 257,846 | 900 / 750,000 |
| sightline | edge-s | 105 | 260,072 | 900 / 750,000 |
| sightline | edge-w | 110 | 256,446 | 900 / 750,000 |
| sightline | edge-e | 115 | 272,136 | 900 / 750,000 |

- Sector maxima: overall max **255** calls (`survey overview`, 424,960 tris) and **424,960** triangles (`survey overview`, 255 calls); survey max **255** calls / **424,960** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| J11 | 76 → 76 | +0.0% | 209,058 → 209,058 | +0.0% | 255 → 255 | +0.0% | 424,960 → 424,960 | +0.0% |`; content `| J11 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs J11` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-J11.txt`, `artifacts/tokyo/sectors/J11/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs J11` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-J11.txt`, `artifacts/tokyo/void/J11.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs J11` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-J11.txt`, `artifacts/tokyo/sectors/J11/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
