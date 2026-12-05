# I10 — backdrop / backdrop — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- No carriageway crosses I10 (**0 road stations in-sector**, 0 parking slots, 0 terminal road ends). It is a frozen Z07 **backdrop** sector.
- Content & tiles: **0 instances**, **0 solids** (0 crossing), **0 glows**, **0 city tiles** (0 shared → **0** instanced meshes / **0** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **0** owned/probed in I10 (**0** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (4): x@1600 H10/I10 (155/155 covered, 0 voids, 0 sinks, y -0.38..69.65); z@-640 I09/I10 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); x@1920 I10/J10 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38); z@-320 I10/I11 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; Z07 has no water sectors).
- Surface range: **-0.38 to -0.38 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Tokyo city floor (MeshStandardMaterial): 289.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z07/contact.jpg`, `views/zone/sheet.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Empty northwest Z07 backdrop square on continuous `-0.38 m` `Tokyo city floor` cleanly stitched to accepted neighbors (`I09`, `H10`, `J10`, `I11`). Adjacent core `road 0` / `road 6` stations lie outside the sector with underground/shielded views blocked by intervening urban mass (`0v/0c`), and direct plate review confirms an unbroken dark apron toward the horizon.
- Nearest road / station / distance: nearest edge-probe station is **road 0 s=2544** (159 m from sector bounds, 380.5 m from sector centre, via `edge-s`); batch `street` uses `road 6 s=12400` (322 m, `nearest-road`).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **150** road stations sampled (range 137–297.8 m) across 36 grid targets → **0 visible / 0 clear** (blocker hits: `instanced`: 5400; all intervening sightlines blocked before reaching the sector floor).

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 156 | 247,414 | 900 / 750,000 |
| survey | clay | 154 | 246,662 | 900 / 750,000 |
| survey | plan | 156 | 247,414 | 900 / 750,000 |
| survey | overview | 348 | 402,836 | 900 / 750,000 |
| batch | plan-clay | 154 | 246,662 | 900 / 750,000 |
| batch | overview | 348 | 402,836 | 900 / 750,000 |
| batch | street | 204 | 306,394 | 900 / 750,000 |
| sightline | edge-n | 185 | 292,368 | 900 / 750,000 |
| sightline | edge-s | 187 | 274,736 | 900 / 750,000 |
| sightline | edge-w | 180 | 270,908 | 900 / 750,000 |
| sightline | edge-e | 213 | 307,218 | 900 / 750,000 |

- Sector maxima: overall max **348** calls (`survey overview`, 402,836 tris) and **402,836** triangles (`survey overview`, 348 calls); survey max **348** calls / **402,836** tris — well below Z07 max (**680 / 644,978** on `J15 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 162-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| I10 | 156 → 156 | +0.0% | 247,414 → 247,414 | +0.0% | 348 → 348 | +0.0% | 402,836 → 402,836 | +0.0% |`; content `| I10 | — | — | — | — | — | — | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- None (evaluated directly at clean `feat/tokyo-z06` base `87ceb7c`; `0` source files modified, `0` collider or regression changes).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs I10` → exit 0 (`artifacts/tokyo/zones/Z07/log-survey-I10.txt`, `artifacts/tokyo/sectors/I10/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs I10` → exit 0 (`artifacts/tokyo/zones/Z07/log-void-I10.txt`, `artifacts/tokyo/void/I10.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs I10` → exit 0 (`artifacts/tokyo/zones/Z07/log-sight-I10.txt`, `artifacts/tokyo/sectors/I10/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z07/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 24/24 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (162 sectors) → PASS (`artifacts/tokyo/zones/Z07/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 294 seams, 45,570/45,570 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z07/log-stitch.txt`).
