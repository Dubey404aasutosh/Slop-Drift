# K05 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses K05: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2240..2560, z -2240..-1920` sit in the designed northeast outer backdrop belt.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no prop geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** K05-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: 289 on the -0.38 m **Tokyo city floor**. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `overview`, and `views/zone/sheet.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- Nearest surface carriageway: **road 2 station 2192** (**643.9 m** from sector centre, y 19 m; nearest edge station in sightline probe: edge-n on road 2 @ 2260, 434.3 m from sector box / 647.1 m from centre).
- `top`/`overview` show a continuous solid apron (empty -0.38 m dark city floor) with no seam, floating geometry, or unlit hole. The batch street pose from road 2 station 2192 (643.9 m away) reads as a lit road edge/building corridor with the distant skyline beyond.
- Sightline audit: **0 road stations within the 300 m sampling radius** (closest edge station is 434.3 m away on road 2 @ 2260), recording **0 visible / 0 clear**. All 289 void-grid cells cover the solid -0.38 m city floor; no K05-owned interior point is visible from any road.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 16 / 174,356 | 900 / 750,000 |
| overview | 87 / 224,594 | 900 / 750,000 |
| street (nearest road) | 126 / 246,884 | 900 / 750,000 |

- Survey stills: top 58/195,946, clay 56/195,194, plan 58/195,946, overview 87/224,594.
- Sightline stills max: `edge-e` 140 / 258,544 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. K05 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs K05` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs K05` (289/289), `node artifacts/tokyo/sector-sightline.cjs K05` (0 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
