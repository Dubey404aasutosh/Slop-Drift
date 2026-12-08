# Z09 Acceptance Record — Southwest backdrop belt

**Z09: 25/25 accepted · zone complete**

- Branch: `feat/tokyo-z09`
- Base commit (Z08 acceptance & evaluated code HEAD): `a296d65` (`feat/tokyo-z08` tip, 184 accepted sectors, `0` `src/` edits)
- Evidence, 209-sector regression & 382-seam stitch commit: `9234745`
- Profile: `High` (`1280×720`) · pixel ratio `1` · `SURVEY_FOV = 44` · date `2026-12-05`
- Scope: all 25 frozen Z09 sectors (`src/world/tokyoZones.js` lines 112–122: **9 active** — `B13`, `C13` `core` `shibuya`, and `A13`, `A14`, `B14`, `C14`, `E14`, `D15`, `E15` `tour` — plus **16 backdrop** `D13`, `E13`, `D14`, `A15`–`C15`, `A16`–`E16`, `A17`–`E17`; `0` water, `0` anchors, `0` landmarks, `0` activities; `x -960..640, z 640..1920`).

## Gate summary

| Gate | Result | Summary |
|---|---|---|
| 1. Structure, physics & FR-003 | **PASS (25/25)** | **1,230** in-sector road station samples across the 9 active sectors (`A13` 174, `B13` 152, `C13` 135, `A14` 38, `B14` 177, `C14` 169, `E14` 209, `D15` 165, `E15` 11) and `0` in the 16 backdrops; **0** obstacles, **0** barrier intrusions, **0** wheel-line gaps, **0** height mismatches, **0** junction overlaps, **0** terminal gates, **0.00 m** max sink, **0** off-road, **18** parking slots probed (`B13` 10, `C13` 8; **0** blocked, **0.00 m** max gap). **1,164/1,164** registered footprints (`214/214` colliders), `1,093/1,093` Z09-owned FR-003 solids (`1,032` self, `61` masked, `0` missed), `solid-probe.cjs` **9,036/9,036** indexed (`8,754` self, `282` masked, `0` no answer), `indexedSolids === physicalCount === solidCount === 9,036`. |
| 2. Void (17×17, 19 m inset) | **PASS (25/25)** | **7,225/7,225** rays covered (`25 × 289`), **0 voids**, **0 sinks** (no top surface below `−1.5 m`; Z09 has `0` water sectors). Surface range **−0.38 to 97.42 m** (`A13`): carriageways at `0 m` asphalt, backdrops on `-0.38 m` `Tokyo city floor` and `-0.35 m` apron. |
| 3. Visual & sightlines | **PASS (25/25)** | Direct review of `zones/Z09/contact.jpg`, all **25** `views/zone/sheet.jpg` sheets, active street/top/overview stills (`A13`–`C13`, `A14`–`E14`, `D15`–`E15`), southwestern/southern boundary stills (`A16/edge-w`, `A17/edge-s`, `E17/edge-s`, `A15`/`B15`/`A17`/`E17` overviews), all **19** `views/sight-*.jpg` stills, and `stitch-top.jpg` / `stitch-overview.jpg` verifies unbroken facades, sealed `sealFrontages()` courtyard/alley walls, seamless joins to Z06 (`A12`/`B12`) and core (`C12`–`E12`, `F13`), and full ground/skyline plate at `x = -960`, `z = 1920` with zero sky-through-floor. Sightlines (`300 m` cull): **2,435** stations sampled → **44 visible / 24 clear** across 11 sectors (`A13` 5v/4c, `B13` 4v/4c, `C13` 5v/2c, `D13` 7v/2c, `A14` 2v/2c, `B14` 2v/1c, `C14` 4v/2c, `D14` 4v/3c, `D15` 4v/3c, `E15` 3v/1c, `E16` 4v/0c) — all landing cleanly on paved street corridors or sealed setback `-0.35/-0.38 m` masonry yards with `0` unsealed openings. |
| 4. Performance | **PASS (25/25)** | All survey, batch, and sightline/edge views sit well inside the **900 / 750,000** ceiling (`over: []`) with **0** new draw buckets: survey max **505 calls / 460,063 tris** (`E14 street-back`) and **502,817 tris / 500 calls** (`A14 street-right`); batch max **418 calls / 427,279 tris** (`B13 street`) and **439,593 tris / 381 calls** (`E13 overview`); overall/sightline max **510 calls / 504,347 tris** (`B13 edge-s`). |
| 5. Regression & 209-sector stitch | **PASS (209/209)** | `REGRESSION_MODE=accept` appended 25 Z09 rows additively (`1,551` inserted lines, `0` deletions across 184 frozen entries → **209 rows**); `REGRESSION_MODE=compare` passes **209/209** (`+0.0%` on Z09). `stitch-probe.cjs` passes **382 seams · 59,210/59,210 covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`; **46** Z09-connected seams = `7,130/7,130` covered, `0` voids, `0` sinks: 5 north `A12/A13`–`E12/E13`, `E13/F13`, and 40 internal seams). |

## Per-sector acceptance matrix (25 / 25 pass)

| Sector | Role | District | Stations / FR-003 (self/mask/miss) | Void (hits/probes · y m) | Sightline (vis/clr · st) | Nearest / in-sector station | Max calls / tris (view) | Reg Δ (top / ovw) | Verdict |
|---|---|---|---:|---|---|---|---:|---|---|
| A13 | tour | tour | 174 st · 120/13/0 | 289/289 · -0.38..97.42 | 5v/4c · 200 | road 6 s=5565 (in-sector) | 397 / 439,587 (`survey street-forward`) | +0.0% / +0.0% | [PASS](../sectors/A13/verdict.md) |
| B13 | core | shibuya | 152 st (10 slots) · 182/16/0 | 289/289 · -0.38..56.98 | 4v/4c · 284 | road 1 s=2244 (in-sector) | 510 / 504,347 (`sight edge-s`) | +0.0% / +0.0% | [PASS](../sectors/B13/verdict.md) |
| C13 | core | shibuya | 135 st (8 slots) · 160/12/0 | 289/289 · -0.38..58.1 | 5v/2c · 257 | road 1 s=2533 (in-sector) | 486 / 480,523 (`survey street-left`) | +0.0% / +0.0% | [PASS](../sectors/C13/verdict.md) |
| D13 | backdrop | backdrop | 0 st · 2/0/0 | 289/289 · -0.38..73.64 | 7v/2c · 206 | road 0 s=4564 (30.9 m) | 320 (`overview`) / 381,013 (`edge-s`) | +0.0% / +0.0% | [PASS](../sectors/D13/verdict.md) |
| E13 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.35 | 0v/0c · 232 | road 0 s=4564 (45.2 m) | 388 (`edge-s`) / 439,593 (`overview`) | +0.0% / +0.0% | [PASS](../sectors/E13/verdict.md) |
| A14 | tour | tour | 38 st · 28/2/0 | 289/289 · -0.38..70.71 | 2v/2c · 108 | road 6 s=5350 (in-sector) | 500 / 502,817 (`survey street-right`) | +0.0% / +0.0% | [PASS](../sectors/A14/verdict.md) |
| B14 | tour | tour | 177 st · 136/1/0 | 289/289 · -0.38..86.64 | 2v/1c · 192 | road 6 s=5133 (in-sector) | 467 / 495,343 (`survey street-right`) | +0.0% / +0.0% | [PASS](../sectors/B14/verdict.md) |
| C14 | tour | tour | 169 st · 117/0/0 | 289/289 · -0.38..95.6 | 4v/2c · 176 | road 6 s=4785 (in-sector) | 412 / 454,045 (`sight edge-s`) | +0.0% / +0.0% | [PASS](../sectors/C14/verdict.md) |
| D14 | backdrop | backdrop | 0 st · 13/0/0 | 289/289 · -0.38..12.24 | 4v/3c · 143 | road 6 s=4536 (21.5 m) | 328 (`overview`) / 400,115 (`street`) | +0.0% / +0.0% | [PASS](../sectors/D14/verdict.md) |
| E14 | tour | tour | 209 st · 150/6/0 | 289/289 · -0.38..92.83 | 0v/0c · 135 | road 6 s=4047 (in-sector) | 505 / 460,063 (`survey street-back`) | +0.0% / +0.0% | [PASS](../sectors/E14/verdict.md) |
| A15 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 43 | road 6 s=5180 (241.1 m) | 78 / 207,797 (`sight edge-s`) | +0.0% / +0.0% | [PASS](../sectors/A15/verdict.md) |
| B15 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.35 | 0v/0c · 90 | road 6 s=4932 (110.1 m) | 155 / 253,073 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/B15/verdict.md) |
| C15 | backdrop | backdrop | 0 st · 13/0/0 | 289/289 · -0.38..63.67 | 0v/0c · 110 | road 6 s=4668 (15.5 m) | 228 / 301,001 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/C15/verdict.md) |
| D15 | tour | tour | 165 st · 99/11/0 | 289/289 · -0.38..66.98 | 4v/3c · 118 | road 6 s=4448 (in-sector) | 295 / 397,787 (`survey street-right`) | +0.0% / +0.0% | [PASS](../sectors/D15/verdict.md) |
| E15 | tour | tour | 11 st · 12/0/0 | 289/289 · -0.38..72.17 | 3v/1c · 96 | road 6 s=4270 (in-sector) | 333 / 383,371 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/E15/verdict.md) |
| A16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=5068 (529.1 m) | 120 / 250,747 (`batch street`) | +0.0% / +0.0% | [PASS](../sectors/A16/verdict.md) |
| B16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4832 (407 m) | 72 (`edge-s`) / 215,441 (`overview`) | +0.0% / +0.0% | [PASS](../sectors/B16/verdict.md) |
| C16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4504 (309.9 m) | 87 / 246,223 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/C16/verdict.md) |
| D16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 31 | road 6 s=4408 (275.9 m) | 165 / 289,875 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/D16/verdict.md) |
| E16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 4v/0c · 14 | road 6 s=4360 (286 m) | 191 / 320,005 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/E16/verdict.md) |
| A17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4976 (822.1 m) | 108 (`street`) / 209,633 (`edge-s`) | +0.0% / +0.0% | [PASS](../sectors/A17/verdict.md) |
| B17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4672 (708 m) | 120 (`street`) / 204,519 (`edge-n`) | +0.0% / +0.0% | [PASS](../sectors/B17/verdict.md) |
| C17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4464 (620.5 m) | 134 / 240,959 (`batch street`) | +0.0% / +0.0% | [PASS](../sectors/C17/verdict.md) |
| D17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4400 (595.4 m) | 158 / 286,797 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/D17/verdict.md) |
| E17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=4368 (601.1 m) | 184 / 310,895 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/E17/verdict.md) |

## Source changes

- **None.** All 25 Z09 sectors pass Gates 1–4 cleanly on base commit `a296d65` (`feat/tokyo-z08` tip) with zero `src/` edits and zero collider/road/material changes.
- Probe configuration updates only: appended the 25 Z09 IDs (`A13`–`E17`) to `artifacts/tokyo/regression.cjs` and `artifacts/tokyo/stitch-probe.cjs` (`184 → 209` sectors).

## Evidence commands (all exit 0 at acceptance HEAD)

- `npm run build` → clean Vite bundle.
- `npm test` → full repository test suite (`24` test scripts, `44/44` passed in `launch.test.mjs`).
- `node artifacts/tokyo/zone-survey.cjs Z09` → `25/25` candidates (`artifacts/tokyo/zones/Z09/rollup.md`, `contact.jpg`, `sheets`).
- Per-sector sequential probes on all `25` Z09 sectors (`A13`–`E17`): `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` → all exit `0` (`7,225/7,225` void rays covered, `0` voids, `0` sinks).
- `node artifacts/tokyo/solid-probe.cjs` → **9,036/9,036** solids indexed (`8,754` self, `282` masked, `0` no answer), **214/214** colliders answering (`artifacts/tokyo/solid-probe.md`).
- `REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs` + `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` → **209/209 PASS** (`+1,551 / -0` lines in `accepted-baseline.json`, `+0.0%` on Z09).
- `node artifacts/tokyo/stitch-probe.cjs` → **382 seams · 59,210/59,210 rays covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`, **46** Z09-connected seams: `7,130/7,130` covered, `0` voids, `0` sinks; `stitch-top` `2,403 / 1,296,097`, `stitch-overview` `3,709 / 1,776,701`).

## Residual & handoff notes

- **Deferred east boundary seams (`x = 640`, 4 seams):** `E14/F14`, `E15/F15`, `E16/F16`, and `E17/F17` border unaccepted zone `Z10`; those 4 seams become active stitch checks when `Z10` is accepted (`E13/F13` already stitched at `155/155` against accepted `F13`).
- **West & south map envelope edges (`x = -960`, `z = 1920`):** Columns `A13`–`A17` and row `A17`–`E17` terminate the 238-sector grid cleanly; continuous dark `-0.38 m` `Tokyo city floor` and panoramic dusk skyline extend past the envelope boundaries with zero holes.
- **Documented visible/clear sightlines (`44v/24c` across 11 sectors):** All clear hits (`A13` 4c, `B13` 4c, `C13` 2c, `D13` 2c, `A14` 2c, `B14` 1c, `C14` 2c, `D14` 3c, `D15` 3c, `E15` 1c; `E16` 4v/0c) land either along paved `road 1` / `road 6` carriageways or across short setback openings sealed by masonry yard walls on covered `-0.35 m` pavement / `-0.38 m` floor (`19` `sight-*.jpg` stills reviewed directly, `0` bare plates or unsealed gaps).
- **Backdrop `street` camera fallback (`A17`–`E17`):** Southernmost row sectors (`> 600 m` edge / `> 790 m` centre from `road 6`) use `sector-interior` for batch `street` (framing the distant lit skyline over the dark floor apron) while reporting exact `nearestEdgeView` road/station distances in each `verdict.md`.
- **Remaining map-wide work:** **29** unaccepted sectors remain across **Z05** (`M1`–`N6`, `12` sectors: `7` active, `5` backdrop) and **Z10** (`F13` excluded; `I13`, `F14`–`I17`, `17` sectors: `12` active, `5` backdrop), along with their unseamed zone boundary handoffs.
