# J06 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses J06: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 1920..2240, z -1920..-1600` sit in the designed northeast outer backdrop belt.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no prop geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** J06-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: 289 on the -0.38 m **Tokyo city floor**. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `overview`, `views/zone/sheet.jpg`, `views/zone/street.jpg`, `views/sight-1.jpg`..`sight-4.jpg`, and `views/edge-s.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- Nearest surface carriageway: **road 6 station 10848** (**312.5 m** from sector centre, y 23.6 m; nearest edge station in sightline probe: edge-n on road 6 @ 10852, 143.8 m from sector box / 312 m from centre).
- `top`/`overview` show the continuous empty -0.38 m city floor plate. The batch street still is shot from `road 6 s 10848` (312.5 m south inside already-accepted Z01 sector `J07`, y 23.6 m) looking north across the `J07` hairpin deck parapet toward the lit skyline; the foreground deck apron in that still belongs to `J07`'s accepted hairpin, not `J06`, and `J06` shows no hole or bare block.
- Sightline audit from **170 road stations** within 300 m (range 143.3-299.4 m) to the 36-point, 24 m-inset floor grid finds **6 visible / 6 clear**: (1944, -1732.8) from r6@10824, (1944, -1624) from r6@10880, (1998.4, -1896) from r6@10424, (1998.4, -1841.6) from r6@10424, (2052.8, -1841.6) from r6@10840, (2107.2, -1841.6) from r6@10880. All targets sit on the solid -0.38 m `Tokyo city floor` (#232830); the rendered `views/sight-*.jpg` stills (shot from elevated road 6 in accepted Z01 sectors) look across the hairpin parapet and roadside towers toward the far skyline, with the -0.38 m floor well below the parapet line and no hole or bare block exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | J06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 20 / 175,036 | 900 / 750,000 |
| overview | 108 / 251,598 | 900 / 750,000 |
| street (nearest road) | 108 / 249,602 | 900 / 750,000 |

- Survey stills: top 61/196,002, clay 59/195,250, plan 61/196,002, overview 108/251,598.
- Sightline stills max: `sight-1` 155 / 285,144 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. J06 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs J06` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs J06` (289/289), `node artifacts/tokyo/sector-sightline.cjs J06` (170 stations / 36 targets / 6 visible / 6 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
