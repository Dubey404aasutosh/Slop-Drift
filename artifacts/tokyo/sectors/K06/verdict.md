# K06 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses K06: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2240..2560, z -1920..-1600` sit in the designed northeast outer backdrop belt.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no prop geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** K06-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: 289 on the -0.38 m **Tokyo city floor**. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `overview`, `views/zone/sheet.jpg`, `views/sight-1.jpg`, `views/sight-2.jpg`, and `views/edge-s.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- Nearest surface carriageway: **road 2 station 2064** (**349.9 m** from sector centre, y 19 m; nearest edge station in sightline probe: edge-n on road 2 @ 2136, 140.9 m from sector box / 356 m from centre).
- `top`/`overview` show a continuous solid apron (empty -0.38 m dark city floor) with no seam, floating geometry, or unlit hole. The batch street pose from road 2 station 2064 (349.9 m away) reads as a lit road edge/building corridor with the distant skyline beyond.
- Sightline audit from **182 road stations** within 300 m (range 139.7-298.6 m) to the 36-point, 24 m-inset floor grid finds **2 visible / 2 clear**: (2372.8, -1841.6) from r6@10616, (2372.8, -1678.4) from r6@10624. All targets sit on the solid -0.38 m `Tokyo city floor` (#232830); the rendered `views/sight-*.jpg` stills (shot from elevated road 6 in accepted Z01 sectors) look across the hairpin parapet and roadside towers toward the far skyline, with the -0.38 m floor well below the parapet line and no hole or bare block exposed.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K06 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 51 / 192,934 | 900 / 750,000 |
| overview | 116 / 257,314 | 900 / 750,000 |
| street (nearest road) | 130 / 254,864 | 900 / 750,000 |

- Survey stills: top 92/209,564, clay 90/208,812, plan 92/209,564, overview 116/257,314.
- Sightline stills max: `edge-e` 153 / 282,236 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. K06 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs K06` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs K06` (289/289), `node artifacts/tokyo/sector-sightline.cjs K06` (182 stations / 36 targets / 2 visible / 2 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
