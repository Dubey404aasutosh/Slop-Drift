# Z10 Acceptance Record — South central active belt

**Z10: 17/17 accepted · zone complete · Tokyo map 238/238 accepted (0 remaining)**

- Branch: `feat/tokyo-z10`
- Upstream Z09 acceptance tip: `c099191` (`feat/tokyo-z09`, 209 accepted sectors)
- Evaluated code & unified pre-Z10 baseline HEAD: `33aac60` (merged Z05 `c62913b` onto `c099191` for unified **221-sector** baseline; `0` `src/` edits)
- Evidence, 238-sector regression & 445-seam stitch commit: `c4df9dc`
- Profile: `High` (`1280×720`) · pixel ratio `1` · `SURVEY_FOV = 44` · date `2026-12-05`
- Scope: all 17 frozen Z10 sectors (`src/world/tokyoZones.js` lines 124–132: **12 active** — `I13`, `I15`, `I16` `link`, `H14`, `I14` `port`/`bay`, and `F14`, `G14`, `G15`, `H15`, `H16`, `H17`, `I17` `tour` — plus **5 backdrop** `F15`, `F16`, `G16`, `F17`, `G17`; `0` `water`-role sectors, `0` anchors, `0` landmarks, `0` activities; `x 640..1920, z 320..1920`; `F13` previously accepted in core).

## Gate summary

| Gate | Result | Summary |
|---|---|---|
| 1. Structure, physics & FR-003 | **PASS (17/17)** | **1,450** in-sector road station samples across the 12 active sectors (`I13` 162, `F14` 16, `G14` 184, `H14` 101, `I14` 176, `G15` 50, `H15` 128, `I15` 6, `H16` 221, `I16` 182, `H17` 23, `I17` 201) and `0` in the 5 backdrops; **0** obstacles, **0** barrier intrusions, **0** wheel-line gaps, **0** height mismatches, **0** junction overlaps, **0** terminal gates, **0.00 m** max sink, **0** off-road, **18** harbourside parking slots probed (`H14` 6, `I14` 12; **0** blocked, **0.00 m** max gap). Raised parapet barrier sweeps cover **494** samples across 9 sweeps (`G14` 87, `G15` 25, `H15` 64, `I15` 3, `H16` 91 + 20 with `3` and `4` documented elevated T-junction gore openings and `0` misses, `I16` 91, `H17` 12, `I17` 101). **1,164/1,164** registered footprints (`214/214` colliders), `451/451` Z10-owned FR-003 solids (`451` self, `0` masked, `0` missed), `solid-probe.cjs` **9,036/9,036** indexed (`8,754` self, `282` masked, `0` no answer), `indexedSolids === physicalCount === solidCount === 9,036`. |
| 2. Void (17×17, 19 m inset) | **PASS (17/17)** | **4,913/4,913** rays covered (`17 × 289`), **0 voids**, **0 sinks** (no top surface below `−1.5 m`). `I13`, `H14`, and `I14` bound Tokyo Bay basin water (`Tokyo Bay sheen`, `MeshBasicMaterial`) cleanly at `-1.37 m` inside seawall geometry (`I13` 269, `H14` 16, `I14` 162 water cells; `0` water elsewhere); surface range **−1.37 to 109.88 m** (`I17`), carriageways at `0..15.05 m` asphalt, backdrops on `-0.38 m` `Tokyo city floor` and `-0.35 m` coarse ground apron. |
| 3. Visual & sightlines | **PASS (17/17)** | Direct review of `zones/Z10/contact.jpg`, all **17** `views/zone/sheet.jpg` sheets, active `top.jpg` / `overview.jpg` / `street-forward.jpg` / `street-back.jpg` stills (`I13`–`I17`), southern map-envelope `views/edge-s.jpg` stills (`F17`–`I17`), all **29** `views/sight-*.jpg` stills, and `stitch-top.jpg` / `stitch-overview.jpg` confirms unbroken bridge/viaduct parapets, clean elevated T-junction merge in `H16`, watertight bay seawalls in `I13`/`H14`/`I14`, and unbroken `-0.38 m` floor/skyline continuity out to `z = 1920`. Sightlines (`300 m` cull): **3,813** stations sampled → **282 visible / 154 clear** across 12 sectors (`F14` 31c, `G14` 19c, `H14` 1c, `I14` 2c, `F15` 15c, `H15` 32c, `I15` 33c, `I16` 19c, `G17` 1c, `I17` 1c; `I13` 34v/0c, `H17` 1v/0c; remaining 5 `0v/0c`) — all clear rays land on covered carriageways or `-0.35/-0.38 m` city/harbour aprons with `0` bare interior blocks or unsealed floor holes. |
| 4. Performance | **PASS (17/17)** | All survey, batch, and sightline/edge views sit well inside the **900 / 750,000** ceiling (`over: []`) with **0** new draw buckets: max draw calls **559** (`G14 overview`, `509,959` tris), max triangles **581,983** (`I15 overview`, `530` calls), and sightline/edge max **528 calls / 463,121 tris** (`G14 edge-s`). |
| 5. Full-map Regression & Stitch | **PASS (238/238)** | `REGRESSION_MODE=accept` appended all 17 Z10 rows additively (`1,176` inserted lines, `1` trailing-comma line across 221 frozen entries → **238 rows**); `REGRESSION_MODE=compare` passes **238/238** (`+0.0%` on all Z10 rows). `stitch-probe.cjs` completes the entire `14 × 17` grid at **445 seams · 68,975/68,975 covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`; **39** Z10-connected seams = `6,045/6,045` covered, `0` voids, `0` sinks, plus Z05↔Z08 `M06/M07` and `N06/N07` verified covered; `stitch-top` `2,403 / 1,296,097`, `stitch-overview` `3,709 / 1,776,701`). |

## Per-sector acceptance matrix (17 / 17 pass)

| Sector | Role | District | Stations / FR-003 (self/mask/miss) | Void (hits/probes · y m) | Sightline (vis/clr · st) | Nearest / in-sector station | Max calls / tris (view) | Reg Δ (top / ovw) | Verdict |
|---|---|---|---:|---|---|---|---:|---|---|
| I13 | link | link | 162 st · 54/0/0 | 289/289 · -1.37..0.16 | 34v/0c · 681 | road 9 s=714 (in-sector) | 464 / 548,979 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/I13/verdict.md) |
| F14 | tour | tour | 16 st · 15/0/0 | 289/289 · -0.38..79.14 | 35v/31c · 260 | road 6 s=3820 (in-sector) | 519 / 491,387 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/F14/verdict.md) |
| G14 | tour | tour | 184 st · 71/0/0 | 289/289 · -0.38..99.18 | 31v/19c · 360 | road 6 s=3125 (in-sector) | 559 / 509,959 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/G14/verdict.md) |
| H14 | port | bay | 101 st (6 slots) · 18/0/0 | 289/289 · -1.37..0.16 | 36v/1c · 372 | road 3 s=3420 (in-sector) | 515 / 509,773 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/H14/verdict.md) |
| I14 | port | bay | 176 st (12 slots) · 36/0/0 | 289/289 · -1.37..1.09 | 36v/2c · 377 | road 3 s=3142 (in-sector) | 439 / 547,463 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/I14/verdict.md) |
| F15 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 15v/15c · 102 | road 6 s=4048 (429.3 m) | 299 / 380,941 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/F15/verdict.md) |
| G15 | tour | tour | 50 st · 17/0/0 | 289/289 · -0.38..84.91 | 0v/0c · 116 | road 6 s=2888 (in-sector) | 488 (`survey street-forward`) / 430,477 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/G15/verdict.md) |
| H15 | tour | tour | 128 st · 41/0/0 | 289/289 · -0.38..102.23 | 33v/32c · 237 | road 6 s=2708 (in-sector) | 453 / 487,103 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/H15/verdict.md) |
| I15 | link | link | 6 st · 3/0/0 | 289/289 · -0.38..81.19 | 36v/33c · 348 | road 10 s=724 (in-sector) | 530 / 581,983 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/I15/verdict.md) |
| F16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=2720 (605.5 m) | 225 / 353,607 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/F16/verdict.md) |
| G16 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.35 | 0v/0c · 96 | road 6 s=2576 (322.3 m) | 295 / 413,915 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/G16/verdict.md) |
| H16 | tour | tour | 221 st · 65/0/0 | 289/289 · -0.38..100.37 | 0v/0c · 185 | road 6 s=2397 (in-sector) | 451 / 487,287 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/H16/verdict.md) |
| I16 | link | link | 182 st · 59/0/0 | 289/289 · -0.38..103.01 | 23v/19c · 312 | road 10 s=915 (in-sector) | 544 / 548,607 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/I16/verdict.md) |
| F17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 0v/0c · 0 | road 6 s=2572 (>600 m, `sector-interior`) | 218 / 352,651 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/F17/verdict.md) |
| G17 | backdrop | backdrop | 0 st · 0/0/0 | 289/289 · -0.38..-0.38 | 1v/1c · 43 | road 6 s=2304 (474.5 m) | 262 / 396,269 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/G17/verdict.md) |
| H17 | tour | tour | 23 st · 8/0/0 | 289/289 · -0.38..42.99 | 1v/0c · 133 | road 6 s=2192 (in-sector) | 410 / 467,267 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/H17/verdict.md) |
| I17 | tour | tour | 201 st · 64/0/0 | 289/289 · -0.38..109.88 | 1v/1c · 191 | road 6 s=1966 (in-sector) | 492 / 501,245 (`survey overview`) | +0.0% / +0.0% | [PASS](../sectors/I17/verdict.md) |

## Source changes

- **None.** All 17 Z10 sectors pass Gates 1–4 cleanly on clean unified 221-sector baseline `33aac60` with zero `src/` edits and zero collider/road/material changes.
- Probe configuration updates only: appended the 17 Z10 IDs (`I13`, `F14`–`I17`) to `artifacts/tokyo/regression.cjs` and `artifacts/tokyo/stitch-probe.cjs` (`221 → 238` sectors, closing the full `A01`–`N17` grid).

## Evidence commands (all exit 0 at acceptance HEAD)

- `npm run build` → clean Vite bundle (`dist/`).
- `npm test` → full repository test suite (`24` test scripts, `44/44` passed in `launch.test.mjs`).
- `node artifacts/tokyo/zone-survey.cjs Z10` → `17/17` candidates (`artifacts/tokyo/zones/Z10/rollup.md`, `contact.jpg`, `sheets`).
- Per-sector sequential probes on all `17` Z10 sectors (`I13`, `F14`–`I17`): `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` → all exit `0` (`4,913/4,913` void rays covered, `0` voids, `0` sinks).
- `node artifacts/tokyo/solid-probe.cjs` → **9,036/9,036** solids indexed (`8,754` self, `282` masked, `0` no answer), **214/214** colliders answering (`artifacts/tokyo/solid-probe.md`).
- `REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs` + `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` → **238/238 PASS** (`+1,176 / -1` lines in `accepted-baseline.json`, `+0.0%` on all 17 Z10 sectors).
- `node artifacts/tokyo/stitch-probe.cjs` → **445 seams · 68,975/68,975 rays covered · 0 voids · 0 sinks** (`y −1.41..111.9 m`; **39** Z10-connected seams + **2** Z05↔Z08 seams all `155/155` covered, `0` voids, `0` sinks; `stitch-top` `2,403 / 1,296,097`, `stitch-overview` `3,709 / 1,776,701`).

## Residual & completion notes

- **Map-wide completion (238 / 238):** With Z10 accepted, all 10 zones (`Z01`–`Z10`) and core+anchor sectors are accepted across all `238` grid cells (`A01`–`N17`: `116` active, `110` backdrop, `12` water; `445` of `445` internal grid seams stitched at `68,975/68,975` covered / `0` voids / `0` sinks).
- **Elevated T-junction gores (`H16`):** `road 6 × road 10` reports `3` and `4` parapet openings where ramp lanes merge across the elevated junction (`misses: []`, `0` barrier intrusions, `0.00 m` height mismatch).
- **Harbour basin & quay seams (`I13`, `H14`, `I14`):** Tokyo Bay basin water sits at `−1.37 m` inside seawall geometry (`289/289` covered each, `0` sinks below `−1.5 m`), matching adjacent accepted core `I12` and Z07 `J13`/`J14` harbour basins.
- **South map envelope (`z = 1920`, `F17`–`I17`):** Completes the southern map edge alongside Z09 (`A17`–`E17`) and Z07 (`J17`–`L17`) and Z08 (`M17`–`N17`) with continuous `-0.38 m` `Tokyo city floor` and distant dusk city skyline (`0` holes).
