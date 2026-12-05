# K03 - backdrop / backdrop - acceptance

Verdict: **pass** (2026-12-04, High, 1280x720).

## 1 - Structure, physics, collision

- No carriageway crosses K03: **0 road stations in-sector**, 0 parking slots, 0 terminal road ends. Bounds `x 2240..2560, z -2880..-2560` sit in the designed northeast outer backdrop belt.
- Content: **0 instances, 0 solids, 0 glows** (survey audit). There is no prop geometry to collide with or index.
- Placement audit: **1,164/1,164** registered footprints physically present, **0 road intrusions**, **0 sector intrusions**, 0 skipped kiosks; **19/19** corner aprons. `physicalCount === solidCount === 9,036`.
- FR-003 probe: **0** K03-owned solids (nothing to index in-sector); map-wide **9,036/9,036** indexed (8,754 self, 282 masked by a neighbour at the same depth, **0 no answer**, 0 absent from bucket); **214/214** declared colliders answer, 0 failing.

## 2 - Void

- 17 x 17 downward raycast grid (289 rays, 19 m inset, from y 300): **289/289 covered, 0 voids, 0 cells below -1.5 m**; surface range **-0.38 to -0.38 m**.
- Breakdown: 289 on the -0.38 m **Tokyo city floor**. Materials: `MeshStandardMaterial` x289.
- The -0.38 m **Tokyo city floor** (#232830, extending across `z -3520..3380` from `8a32e14`/`dd318c8`) and -0.35 m ground plane are solid and continuous with no holes, sinks, or z-fighting.

## 3 - Visual quality

- Reviewed `top`, `overview`, and `views/zone/sheet.jpg` alongside `views/zone/plan-clay|overview|street.jpg`.
- Nearest surface carriageway: **road 2 station 4464** (**462.1 m** from sector centre, y 19 m; nearest edge station in sightline probe: edge-s on road 2 @ 4380, 244.3 m from sector box / 469.6 m from centre).
- `top`/`overview` show a continuous solid apron (empty -0.38 m dark city floor) with no seam, floating geometry, or unlit hole. The batch street pose from road 2 station 4464 (462.1 m away) reads as a lit road edge/building corridor with the distant skyline beyond.
- Sightline audit from **44 road stations** within 300 m (range 242.6-298.2 m) to the 36-point, 24 m-inset floor grid finds **0 visible / 0 clear**. Every target is occluded by the neighbouring corridor parapets and buildings.

## 4 - Performance

Fixed-pose counts at the accepted survey profile:

| View | K03 | ceiling |
| --- | --- | --- |
| plan-clay (batch) | 28 / 184,544 | 900 / 750,000 |
| overview | 91 / 218,224 | 900 / 750,000 |
| street (nearest road) | 473 / 592,874 | 900 / 750,000 |

- Survey stills: top 69/204,582, clay 67/203,830, plan 69/204,582, overview 91/218,224.
- Sightline stills max: `edge-s` 485 / 599,410 (under 900 / 750,000).
- All counts sit inside the accepted band (accepted maxima top 660/557,266 C11, street 800/684,194 C12); the sector adds no new draw bucket.
- Map-wide regression (`REGRESSION_MODE=compare`) and stitch probe were not run in this zone-isolated pass and remain for the coordinator.

## Changes in this pass

- No `src/` change. K03 is accepted on the build at HEAD `8a32e14` (worktree-only environment note: unlinked stray `node_modules.junction` reparse point so Vite's watcher wouldn't crawl parent `.cache` files; zero repo diff).
- Evidence: `node artifacts/tokyo/sector-survey.cjs K03` (4 stills + `survey.json`/`survey.md`), `node artifacts/tokyo/void-probe.cjs K03` (289/289), `node artifacts/tokyo/sector-sightline.cjs K03` (44 stations / 36 targets / 0 visible / 0 clear), `node artifacts/tokyo/solid-probe.cjs` (map-wide 9,036/9,036 and 214/214), and the Z04 batch (`views/zone/plan-clay|overview|street|sheet.jpg`).
