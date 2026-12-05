# Z08 Acceptance Record — East water and backdrop belt

**Z08: 22/22 accepted · zone complete**

- Branch: `feat/tokyo-z08`
- Base commit: `46f4a29` (`feat/tokyo-z07` tip, 162 accepted sectors)
- Profile: `High` (`1280×720`) · pixel ratio `1` · `SURVEY_FOV = 44` · date `2026-12-05`
- Scope: all 22 frozen Z08 sectors (`src/world/tokyoZones.js` lines 101–111: **1 active** `M07` highway, **12 water** `M11`–`N16`, **9 backdrop** `N07`–`N10`, `M17`, `N17`; `0` anchors, `0` landmarks, `0` activities; `x 2880..3520, z -1600..1920`).

## Gate summary

| Gate | Result | Summary |
|---|---|---|
| 1. Structure, physics & FR-003 | **PASS (22/22)** | **17** in-sector road station samples (`M07` `road 2 Metropolitan Expressway`, `y = 19 m`, `37.4 m`, `9` barrier samples `9.55–9.55 m`, `0` openings/misses) and `0` in-sector stations across the 21 water/backdrop sectors; **0** obstacles, **0** barriers, **0** wheel-line gaps, **0** height mismatches, **0** terminal gates, **0.00 m** max sink, **0** off-road, **0** road/sector intrusions. **1,164/1,164** registered footprints (`214/214` colliders), `solid-probe.cjs` **9,036/9,036** indexed (`8,754` self, `282` masked, `0` no answer), `indexedSolids === physicalCount === solidCount === 9,036`. |
| 2. Void (17×17, 19 m inset) | **PASS (22/22)** | **6,358/6,358** rays covered (`22 × 289`), **0 voids**, **0 sinks** (no top surface below `−1.5 m`). All **12 water sectors** (`M11`–`N16`) hit `Tokyo Bay` (`MeshBasicMaterial`) cleanly at **`−1.40 .. −1.41 m`** (`0` city floor hits); all **9 backdrops** (`N07`–`N10`, `M17`, `N17`) hit `Tokyo city floor` at `−0.38 m`; `M07` hits `−0.38 .. 67.33 m`. |
| 3. Visual & sightlines | **PASS (22/22)** | Direct review of `zones/Z08/contact.jpg`, all **22** `views/zone/sheet.jpg`, `M07` active road/street/top/clay/edge stills, open-bay `overview.jpg` / `sight-1.jpg` stills, `L11`–`L16` bay-edge overviews, and `stitch-top.jpg` / `stitch-overview.jpg` confirms unbroken city floor north/south of the bay walls (`z = -320`, `z = 1600`), wave-textured `Tokyo Bay` flowing cleanly under elevated `road 3` spans and east to the horizon, and continuous `M07` expressway piers/barriers. Sightlines (`300 m` cull): **333** stations sampled across Z08 → **27 visible / 21 clear** (`M12` 3v/1c, `M13` 6v/4c, `M14` 12v/11c, `M15` 6v/5c; `0v/0c` elsewhere) — all clear/visible rays originate on elevated `road 3` (`L13`/`L14`) and land on valid `Tokyo Bay (−1.40/−1.405 m)` water with `0` holes. |
| 4. Performance | **PASS (22/22)** | Zone maxima **375 calls / 571,373 tris** (`N17 overview`, survey & batch) and **78 calls / 223,635 tris** (`M07 edge-w` calls / `M10 edge-s` tris) — well within the **900 / 750,000** ceiling (`over: []`) with **0** new draw buckets. |
| 5. Regression & 184-sector stitch | **PASS (184/184)** | `REGRESSION_MODE=accept` appended 22 Z08 rows additively (`1,230` inserted lines, `0` deletions across 162 frozen baseline entries → **184 rows**). Full re-probes of bay-adjacent west neighbors `L11`–`L16` (`-31` tris / `-0.0%` delta, `0` voids) and `REGRESSION_MODE=compare` pass **184/184** (`+0.0%` on Z08). `stitch-probe.cjs` passes **336 seams · 52,080/52,080 covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`; **42** Z08-connected seams: `6,510/6,510` covered, `0` voids, `0` sinks). |

## Per-sector acceptance matrix (22 / 22 pass)

| Sector | Role | District | Stations / FR-003 (self/mask/miss) | Void (hits/probes · y m) | Sightline (vis/clr · st) | Nearest station | Max calls / tris (view) | Reg Δ (top / ovw) | Verdict |
|---|---|---|---:|---|---|---|---:|---|---|
| M07 | highway | expressway | 17 st · 5/0/0 | 289/289 · -0.38..67.33 | 0v/0c · 97 | road 2 s=2460 (in-sector) | 346 / 335,037 (`survey street-back`) | +0.0% / +0.0% | [PASS](../sectors/M07/verdict.md) |
| N07 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 52 | road 2 s=2720 (175.3 m) | 189 / 294,841 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N07/verdict.md) |
| M08 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 27 | road 6 s=11492 (308.3 m) | 216 / 330,207 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M08/verdict.md) |
| N08 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 2 s=2536 (420.6 m) | 200 / 335,049 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N08/verdict.md) |
| M09 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=11492 (313.3 m) | 219 / 372,145 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M09/verdict.md) |
| N09 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=11496 (631.1 m) | 228 / 380,227 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N09/verdict.md) |
| M10 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=11516 (475.5 m) | 234 / 395,349 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M10/verdict.md) |
| N10 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=11508 (728.7 m) | 248 / 405,553 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N10/verdict.md) |
| M11 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=1508 (441.9 m) | 255 / 417,083 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M11/verdict.md) |
| N11 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=1552 (583.8 m) | 271 / 425,223 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N11/verdict.md) |
| M12 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 3v/1c · 51 | road 3 s=1544 (137.5 m) | 286 / 468,675 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M12/verdict.md) |
| N12 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=1588 (384.9 m) | 289 / 474,423 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N12/verdict.md) |
| M13 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 6v/4c · 101 | road 3 s=1756 (25.6 m) | 320 / 519,853 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M13/verdict.md) |
| N13 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=1752 (345.6 m) | 315 / 512,159 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N13/verdict.md) |
| M14 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 12v/11c · 106 | road 3 s=1912 (25.6 m) | 353 / 543,571 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M14/verdict.md) |
| N14 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=1912 (345.6 m) | 345 / 541,795 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N14/verdict.md) |
| M15 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 6v/5c · 56 | road 3 s=2000 (106.8 m) | 356 / 554,743 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M15/verdict.md) |
| N15 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=1956 (372.2 m) | 361 / 552,989 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N15/verdict.md) |
| M16 | water | water | 0 st · 0/0/0 | 289/289 · -1.4..-1.4 | 0v/0c · 0 | road 3 s=2028 (408.9 m) | 374 / 558,629 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M16/verdict.md) |
| N16 | water | water | 0 st · 0/0/0 | 289/289 · -1.41..-1.4 | 0v/0c · 0 | road 3 s=1992 (556.4 m) | 372 / 563,875 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N16/verdict.md) |
| M17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=1284 (620.3 m) | 372 / 565,087 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/M17/verdict.md) |
| N17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 3 s=2008 (821.9 m) | 375 / 571,373 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/N17/verdict.md) |

## Source changes & justification

Initial triage (`zone-survey.cjs Z08`) exposed two genuine defects affecting Z08:

1. **Open-bay floor occlusion & stretched horizon UVs (`src/render/TokyoCity.js`, `buildGround` + `buildBay`, render-only):**
   - *Root cause:* `buildGround()` previously punched only `bayContour()` (the closed harbour basin west of `road 3`), leaving the `-0.38 m` `Tokyo city floor` covering the entire `M11`–`N16` open bay (`x >= 2880, z -320..1600`) above the `-1.405 m` sea plane, visibly cutting off `Tokyo Bay` right outside elevated `road 3` in `M13` and causing all 12 frozen water sectors to hit `Tokyo city floor` instead of water. In addition, the `open` sea mesh (`PlaneGeometry(1210, 2200)`) ended at `x = 4035` (short of the `N` column `3520 + 850 = 4370` horizon) and used stretched `0..1` UVs over `1,210×2,200 m`.
   - *Minimal render fix:* Spliced `[2880, z0], [2880, -320], [4500, -320], [4500, 1600], [2880, 1600], [2880, z1]` seamlessly into `contour.pts` in `buildGround()` (`outer` east edge extended `4050 -> 4500`) so `Tokyo city floor` stops cleanly at the `x = 2880` sea edge and `z = -320` / `z = 1600` bay walls while remaining continuous beneath elevated `road 3` piers. Expanded `open` (`this.sea`) to `PlaneGeometry(1700, 2200)` at `(3675, bayLevel - 0.005, 600)` covering `x 2825..4525, z -500..1700`, and computed world-space UVs `(x/132 + 0.18, z/132 + 0.31)` matching `basin`.
   - *Impact & affected re-probes:* Zero collider, solid, prop, or road geometry changes. Re-ran `zone-survey.cjs Z08` (`12/12` water sectors switched cleanly from `-0.38 m` floor to `-1.40/-1.41 m` `Tokyo Bay`), `solid-probe.cjs` (`9,036/9,036` PASS), and full `sector-survey` + `void-probe` + `sector-sightline` on all six bay-adjacent Z07 western neighbors (`L11`, `L12`, `L13`, `L14`, `L15`, `L16`). All six pass `289/289` (`0` voids, `0` sinks) and `REGRESSION_MODE=compare` at `-0.0%` (`-31` overview tris, `0` draw-call delta).
2. **Open-bay stitch target inclusion (`artifacts/tokyo/stitch-probe.cjs` + `artifacts/tokyo/regression.cjs`, tooling-only):**
   - `stitch-probe.cjs` previously collected `[g.scenery.base, g.scenery.basin, g.scenery.sheen]` and omitted `g.scenery.sea`, causing `3,192` false voids along all open-bay seams (`L11/M11..L16/M16`, `M10/M11`, `N10/N11`, `M11/N11..M16/N16`, `M16/M17`, `N16/N17`). Adding `g.scenery.sea` resolved every seam ray cleanly (`52,080/52,080 covered · 0 voids · 0 sinks`); extended `regression.cjs` and `stitch-probe.cjs` accepted lists additively from `162` to `184` sectors.

## Verification commands (all exit 0 at acceptance HEAD)

- `npm run build` → clean Vite bundle.
- `npm test` → full repository test suite (`24` test files, `44/44` passed in `launch.test.mjs`).
- `node artifacts/tokyo/zone-survey.cjs Z08` → `22/22` candidates (`artifacts/tokyo/zones/Z08/rollup.md`, `contact.jpg`, `sheets`).
- Per-sector probes on all `22` Z08 sectors + affected bay-edge Z07 neighbors `L11`–`L16`: `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` → all exit `0` (`6,358/6,358` Z08 void rays covered, `0` voids, `0` sinks).
- `node artifacts/tokyo/solid-probe.cjs` → **9,036/9,036** solids indexed (`8,754` self, `282` masked, `0` no answer), **214/214** colliders answering (`artifacts/tokyo/solid-probe.md`).
- `REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs` + `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` → **184/184 PASS** (`0` deletions across 162 baseline rows; `L11`–`L16` `-0.0%`; `Z08` `+0.0%`).
- `node artifacts/tokyo/stitch-probe.cjs` → **336 seams · 52,080/52,080 rays covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`, **42** Z08-connected seams: `6,510/6,510` covered, `0` voids, `0` sinks; `stitch-top` `2,403 / 1,296,097`, `stitch-overview` `3,709 / 1,776,701`).

## Residual & handoff notes

- **North boundary handoff (`z = -1600`, 2 seams):** `M06/M07` and `N06/N07` border unaccepted zone `Z05`; both seams become active stitch checks when `Z05` runs.
- **Map envelope edges:** East boundary `x = 3520` (`N07`–`N17`) and south boundary `z = 1920` (`M17`–`N17`) terminate the 238-sector grid; continuous city floor (`x 4500`) and open sea (`x 4525`) extend beyond `850 m` outside those edges.
- **Visible clear bay sightlines (`M12`–`M15`):** `27 visible / 21 clear` rays from `road 3` (`L13`/`L14`, `y = 5.89..12.00 m`) look east across viaduct parapets directly onto valid `Tokyo Bay (-1.40/-1.405 m)` water (`0` voids/holes).
- **Distant tile-cull cluster in `M07 overview.jpg`:** Upper-left penthouse silhouette belongs to accepted Z01 neighbors `L06`/`L07` at `scenery.radius` (`650 m`); `M07/top.jpg`, `clay.jpg`, and `street-back.jpg` confirm `L06`/`L07` towers are grounded to `-0.38 m`.
- **Backdrop `street` camera protocol:** Outer Z08 sectors whose sector centres sit `> 650 m` from the nearest road (`N09`, `M10`, `N10`, `N11`, `N16`, `M17`, `N17`) use `sector-interior` fallback for batch `street` while reporting exact `nearestEdgeView` road/station distances in `verdict.md`.
