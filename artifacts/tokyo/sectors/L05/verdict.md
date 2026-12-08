# L05 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses L05: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2560..2880, z -2240..-1920` sit in the designed northeast outer backdrop belt.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no prop geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** L05-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: 289 on the -0.38 m **Tokyo city floor**. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `overview`, and `views/zone/sheet.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- Nearest surface carriageway: **road 2 station 2976** (**473.3 m** from sector centre, y 19 m; nearest edge station in sightline probe: edge-e on road 2 @ 3012, 310.8 m from sector box / 474.5 m from centre).
- `top`/`overview` show a continuous solid apron (empty -0.38 m dark city floor) with no seam, floating geometry, or unlit hole. The batch street pose from road 2 station 2976 (473.3 m away) reads as a lit road edge/building corridor with the distant skyline beyond.
- Sightline audit from **50 road stations** within 300 m (range 282.7-299.1 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every target is occluded by the neighbouring corridor parapets and buildings.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | L05 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 32 / 189,804 | 900 / 750,000 |
| overview | 102 / 238,704 | 900 / 750,000 |
| street (nearest road) | 264 / 417,384 | 900 / 750,000 |

- Survey stills: top 73/206,898, clay 71/206,146, plan 73/206,898, overview 102/238,704.
- Sightline stills max: `edge-n` 409 / 512,900 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. L05 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs L05` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs L05` (289/289), `node artifacts/tokyo/sector-sightline.cjs L05` (50 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
