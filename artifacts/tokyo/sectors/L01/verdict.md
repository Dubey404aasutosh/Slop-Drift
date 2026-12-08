# L01 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses L01: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2560..2880, z -3520..-3200` sit in the designed northeast outer backdrop belt.
- Content: **8 instances, 0 solids (0 crossing), 0 glows** (survey audit) — boundary-adjacent roadside instances/solids from the neighbouring expressway corridor, clear of any road.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** L01-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.35 m**.
- Breakdown: 238 on the -0.38 m **Tokyo city floor**, 51 on the -0.35 m ground plane. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `overview`, `views/zone/sheet.jpg`, `views/edge-w.jpg`, and `views/edge-s.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- Nearest surface carriageway: **road 2 station 4512** (**251.4 m** from sector centre, y 19 m; nearest edge station in sightline probe: edge-n on road 2 @ 4604, 44.1 m from sector box / 265.4 m from centre).
- `top`/`overview` show a continuous solid apron (with only adjacent corridor edge facades near the boundary) with no seam, floating geometry, or unlit hole. The batch street pose from road 2 station 4512 (251.4 m away) reads as a lit road edge/building corridor with the distant skyline beyond.
- Sightline audit from **100 road stations** within 300 m (range 31.9-294.2 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every target is occluded by the neighbouring corridor parapets and buildings.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | L01 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 96 / 195,642 | 900 / 750,000 |
| overview | 114 / 203,882 | 900 / 750,000 |
| street (nearest road) | 46 / 183,974 | 900 / 750,000 |
| heaviest survey still (top) | 140 / 220,432 | 900 / 750,000 |

- Survey stills: top 140/220,432, clay 138/219,680, plan 140/220,432, overview 114/203,882.
- Sightline stills max: `edge-w` 68 / 191,732 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. L01 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs L01` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs L01` (289/289), `node artifacts/tokyo/sector-sightline.cjs L01` (100 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
