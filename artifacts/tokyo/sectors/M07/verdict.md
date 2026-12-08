# M07 — highway — acceptance

Verdict: **pass** (2026-12-05, High, 1280×720).

## 1 · Structure, physics, collision

- 1 road: road 2 Metropolitan Expressway (s 2442.8–2476.8; y 19–19 m, 37.4 m) — stratum E2 elevated viaduct, 0 landmarks, 0 stops, 0 junctions.
- Road probes: **17 stations in-sector** (Metropolitan Expressway (17 st)) → **0 obstacle hits**, **0 barrier intrusions**, **0 wheel-line ground gaps**, **0 terminal gates in the sweep**, **0 centreline height mismatches**, **0.00 m max sink**, **0 off-road**, **0 surface mismatches**.
- Barrier edge (road 2 Metropolitan Expressway): **9** samples, asphalt half-width **8.5 m**, barrier span **9.55–9.55 m**, **0** entrance openings, **0** misses.
- Parking slots: **0** in sector.
- Terminal gates: **0** in sector.
- Content & tiles: **77 instances**, **9 solids** (5 crossing), **0 glows**, **2 city tiles** (2 shared → **21** instanced meshes / **1,916** tris, **0** skipped); shared road renderer **444** meshes / **433,302** tris.
- Placement audit: **1,164/1,164** registered footprints physically present (**214** declared collidable), **0 road intrusions**, **0 sector intrusions**, **0** skipped kiosks, **19/19** corner aprons.
- FR-003 slice & map-wide solids: **5** owned/probed in M07 (**5** self, **0** masked, **0** missed, **0** not indexed); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- Stitch seams (3) (north seam `M06/M07` at `z = -1600` defers to Z05): x@2880 L07/M07 (155/155 covered, 0 voids, 0 sinks, y -0.38..58.66); x@3200 M07/N07 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.35); z@-1280 M07/M08 (155/155 covered, 0 voids, 0 sinks, y -0.38..-0.38).

## 2 · Void

- 17 × 17 downward raycast grid (289 rays, 19 m inset, from y = 300): **289/289 covered**, **0 voids**, **0 sinks** (no top surface below −1.5 m; no water expected; solid ground/viaduct cover only).
- Surface range: **-0.38 to 67.33 m**.
- Materials: `MeshStandardMaterial`: 289.
- Surfaces hit: Mesh (MeshStandardMaterial): 93; Tokyo city floor (MeshStandardMaterial): 196.

## 3 · Visual quality

- Stills reviewed directly: `artifacts/tokyo/zones/Z08/contact.jpg`, `views/zone/sheet.jpg`, `road-2-2460.jpg`, `street-forward.jpg`, `street-back.jpg`, `overview.jpg`, `top.jpg`, `clay.jpg`, `views/edge-w.jpg`, `views/edge-n.jpg`, `artifacts/tokyo/stitch-top.jpg`, `artifacts/tokyo/stitch-overview.jpg` (complete generated set: `views/zone/sheet.jpg`, `clay.jpg`, `overview.jpg`, `plan-base.jpg`, `plan.jpg`, `road-2-2460.jpg`, `street-back.jpg`, `street-forward.jpg`, `street-left.jpg`, `street-right.jpg`, `top.jpg`, `views/edge-e.jpg`, `views/edge-n.jpg`, `views/edge-s.jpg`, `views/edge-w.jpg`).
- Scene observation: Only active Z08 sector: Metropolitan Expressway (`road 2`, E2 stratum, `y = 19 m`, `37.4 m` in-sector) enters from `L07` across the northwest corner of `M07` (`road-2-2460.jpg`, `street-forward.jpg`, `street-back.jpg`, `top.jpg`, `clay.jpg`, `views/edge-w.jpg`, `views/edge-n.jpg`), supported by solid piers on the `-0.35/-0.38 m` city floor with continuous `9.55 m` barriers (`0` openings, `0` gaps) and flanking lit blocks along the expressway corridor. `overview.jpg` shows an isolated upper-storey cluster near the upper-left frame from accepted neighbor `L06`/`L07` crossing `scenery.radius` (650 m tile-cull boundary); `top.jpg`, `clay.jpg`, and `street-back.jpg` confirm those `L06`/`L07` towers are grounded to `-0.38 m`.
- In-sector / nearest stations: 17 in-sector road stations; batch `street` uses `road 2 s=2460` (209.8 m, `in-sector`); edge-probe origins span `edge-n` road 2 s=2584 (edge 53.6 m), `edge-s` road 2 s=2460 (edge 0 m), `edge-w` road 2 s=2384 (edge 53.6 m), `edge-e` road 2 s=2608 (edge 67.7 m).
- Sightline audit (300 m cull, `SURVEY_FOV = 44`): **97** road stations sampled (range 0–299.4 m) across 36 grid targets → **0 visible / 0 clear** (blocker kinds: `RoadAsphalt sector`: 1040, `instanced`: 2349, `RoadShouldersAndVerges sector`: 88, `RoadMarkings sector`: 15); all sightlines blocked by road/city geometry.

## 4 · Performance

All views sit inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets**:

| Source | View | Calls | Triangles | Ceiling |
| --- | --- | ---: | ---: | ---: |
| survey | top | 146 | 223,263 | 900 / 750,000 |
| survey | clay | 144 | 222,511 | 900 / 750,000 |
| survey | plan | 146 | 223,263 | 900 / 750,000 |
| survey | overview | 292 | 320,699 | 900 / 750,000 |
| survey | road-2-2460 | 182 | 218,983 | 900 / 750,000 |
| survey | street-forward | 168 | 209,363 | 900 / 750,000 |
| survey | street-back | 346 | 335,037 | 900 / 750,000 |
| survey | street-left | 115 | 229,643 | 900 / 750,000 |
| survey | street-right | 60 | 194,143 | 900 / 750,000 |
| batch | plan-clay | 144 | 222,511 | 900 / 750,000 |
| batch | overview | 292 | 320,699 | 900 / 750,000 |
| batch | street | 168 | 209,363 | 900 / 750,000 |
| sightline | edge-n | 59 | 194,335 | 900 / 750,000 |
| sightline | edge-s | 56 | 192,689 | 900 / 750,000 |
| sightline | edge-w | 78 | 197,613 | 900 / 750,000 |
| sightline | edge-e | 75 | 203,669 | 900 / 750,000 |

- Sector maxima: overall max **346** calls (`survey street-back`, 335,037 tris) and **335,037** triangles (`survey street-back`, 346 calls); survey max **346** calls / **335,037** tris — below Z08 max (**375 / 571,373** on `N17 overview`) and accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- 184-sector regression (`REGRESSION_MODE=compare`): **PASS** (perf `| M07 | 146 → 146 | +0.0% | 223,263 → 223,263 | +0.0% | 292 → 292 | +0.0% | 320,699 → 320,699 | +0.0% |`; content `| M07 | 77 → 77 | +0.0% | 9 → 9 | +0.0% | 0 → 0 | +0.0% | 19/19 | 0 | 9,036/9,036 |`).

## Changes in this pass

- Render-only `src/render/TokyoCity.js` (`buildGround` + `buildBay`): cut `[2880, z0] .. [4500, -320] .. [4500, 1600] .. [2880, z1]` out of `Tokyo city floor` (`y = -0.38 m`) under elevated `road 3` (`x >= 2880, z = -320..1600`) so open `Tokyo Bay` (`M11`–`N16`) is no longer occluded by city floor; extended `open` sea (`this.sea`) to `PlaneGeometry(1700, 2200)` covering `x 2825..4525, z -500..1700` with world-space wave UVs (`x/132 + 0.18, z/132 + 0.31`) matching `basin`; extended ground apron east edge `4050 -> 4500`. Zero collider, solid, or road geometry changes; affected bay-adjacent western Z07 neighbors `L11`–`L16` re-probed in full (`-0.0%` delta, `0` voids).
- Probe tooling (`artifacts/tokyo/stitch-probe.cjs`, `artifacts/tokyo/regression.cjs`): added `g.scenery.sea` to `stitch-probe.cjs` target collection alongside `base`/`basin`/`sheen`, and extended both probe suites additively from `162` to `184` sectors (`294` -> `336` seams).

## Evidence

- `node artifacts/tokyo/sector-survey.cjs M07` → exit 0 (`artifacts/tokyo/zones/Z08/log-survey-M07.txt`, `artifacts/tokyo/sectors/M07/survey.json`, stills)
- `node artifacts/tokyo/void-probe.cjs M07` → exit 0 (`artifacts/tokyo/zones/Z08/log-void-M07.txt`, `artifacts/tokyo/void/M07.json`, 289/289)
- `node artifacts/tokyo/sector-sightline.cjs M07` → exit 0 (`artifacts/tokyo/zones/Z08/log-sight-M07.txt`, `artifacts/tokyo/sectors/M07/views/sightline.json`, edge/sight stills)
- `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`artifacts/tokyo/zones/Z08/log-solid.txt`, map-wide 9,036/9,036 solids, 214/214 colliders, PASS)
- `node artifacts/tokyo/zone-survey.cjs Z08` → exit 0 (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `views/zone/sheet.jpg`, 22/22 candidates)
- `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` (184 sectors) → PASS (`artifacts/tokyo/zones/Z08/log-regression-compare.txt`); `node artifacts/tokyo/stitch-probe.cjs` → 336 seams, 52,080/52,080 covered, 0 voids, 0 sinks (`artifacts/tokyo/zones/Z08/log-stitch.txt`).
