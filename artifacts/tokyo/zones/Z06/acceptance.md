# Z06 — West and southwest active ring — acceptance

Verdict: **pass** (2026-12-05, base commit `46cd978`, Z06 fix commit `d332b69` on `feat/tokyo-z06`, profile High, 1280×720).

**Z06: 21/21 accepted** · **zone complete**.

All 21 frozen members of Z06 (`A07`–`G08` and `A09`–`B12`: **13 active** — 2 `highway`, 6 `tour`, 5 `core`; **8 backdrop**; **0 water**; **no declared anchors** — `C08` is an already-accepted anchor) passed all four gates at the same HEAD (`46cd978` + `d332b69`) with fresh individual `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs`, and `solid-probe.cjs` runs, full visual review, 138-sector `regression.cjs`, and 250-seam `stitch-probe.cjs`. The generated `rollup.md` remains the batch triage record; this document is the zone acceptance record.

## Members (21/21)

| Sector | Role | Structure | Void | Sightline | Perf | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| A07 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 39) | PASS (max 60/196,936) | [verdict](../../sectors/A07/verdict.md) |
| B07 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 70) | PASS (max 62/197,654) | [verdict](../../sectors/B07/verdict.md) |
| C07 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 65) | PASS (max 63/198,168) | [verdict](../../sectors/C07/verdict.md) |
| D07 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 169) | PASS (max 105/230,614) | [verdict](../../sectors/D07/verdict.md) |
| E07 | highway (active) | PASS (217 st) | PASS (289/289) | PASS (0v/0c of 215) | PASS (max 427/401,620) | [verdict](../../sectors/E07/verdict.md) |
| F07 | tour (active) | PASS (160 st) | PASS (289/289) | PASS (0v/0c of 221) | PASS (max 428/426,566) | [verdict](../../sectors/F07/verdict.md) |
| G07 | tour (active) | PASS (158 st) | PASS (289/289) | PASS (0v/0c of 225) | PASS (max 390/379,512) | [verdict](../../sectors/G07/verdict.md) |
| A08 | tour (active) | PASS (11 st) | PASS (289/289) | PASS (0v/0c of 92) | PASS (max 366/404,172) | [verdict](../../sectors/A08/verdict.md) |
| B08 | tour (active) | PASS (187 st) | PASS (289/289) | PASS (0v/0c of 129) | PASS (max 315/389,162) | [verdict](../../sectors/B08/verdict.md) |
| D08 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/36c of 299) | PASS (max 200/283,992) | [verdict](../../sectors/D08/verdict.md) |
| E08 | highway (active) | PASS (345 st) | PASS (289/289) | PASS (29v/28c of 381) | PASS (max 429/412,466) | [verdict](../../sectors/E08/verdict.md) |
| F08 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (24v/5c of 411) | PASS (max 304/346,474) | [verdict](../../sectors/F08/verdict.md) |
| G08 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (1v/1c of 446) | PASS (max 301/363,858) | [verdict](../../sectors/G08/verdict.md) |
| A09 | tour (active) | PASS (191 st) | PASS (289/289) | PASS (5v/2c of 199) | PASS (max 403/438,914) | [verdict](../../sectors/A09/verdict.md) |
| B09 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (2v/2c of 271) | PASS (max 172/278,112) | [verdict](../../sectors/B09/verdict.md) |
| A10 | core (active) | PASS (320 st) | PASS (289/289) | PASS (9v/8c of 287) | PASS (max 561/510,198) | [verdict](../../sectors/A10/verdict.md) |
| B10 | core (active) | PASS (259 st) | PASS (289/289) | PASS (35v/23c of 696) | PASS (max 579/536,658) | [verdict](../../sectors/B10/verdict.md) |
| A11 | core (active) | PASS (311 st, 3 ov) | PASS (289/289) | PASS (9v/7c of 313) | PASS (max 633/584,964) | [verdict](../../sectors/A11/verdict.md) |
| B11 | core (active) | PASS (294 st) | PASS (289/289) | PASS (31v/21c of 741) | PASS (max 704/584,544) | [verdict](../../sectors/B11/verdict.md) |
| A12 | tour (active) | PASS (60 st) | PASS (289/289) | PASS (0v/0c of 284) | PASS (max 419/454,048) | [verdict](../../sectors/A12/verdict.md) |
| B12 | core (active) | PASS (270 st, 14 ov) | PASS (289/289) | PASS (25v/14c of 563) | PASS (max 616/553,620) | [verdict](../../sectors/B12/verdict.md) |

## Zone totals & gates

- **Structure:** **21/21** pass; **2,783** road station samples across 13 active sectors (**0** in the 8 backdrops); **0** obstacle hits, **0** in-corridor barrier intrusions, **0** wheel-line ground gaps, **0** terminal gates in the sweep, **0** centreline height mismatches, **0.00 m** max sink, **0** off-road samples, **0** surface mismatches; **48** parking slots probed (**0** blocked, max gap **0.00 m**); **17** benign same-height at-grade junction overlaps (**3** on `A11` road 7 s=1685–1689 owned by road 1; **14** on `B12` road 6 s=6030–6044 owned by road 1; 0.00 m height mismatch, 0.00 m sink, matching C11/C12/D09/D11/F10/F13/G10/G13/H12/H13).
- **Placement & FR-003:** **21/21** pass; **1,164/1,164** registered footprints present, **0** road intrusions, **0** sector intrusions, **0** skipped kiosks, **19/19** corner aprons; **1,285/1,285** Z06-owned solids answer inside their own sector (**1,229** self, **56** masked, **0** missed, **0** not indexed; sector audit sum with crossing solids **1,353**); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- **Void:** **21/21** pass; **6,069/6,069** downward rays covered (21 × 289, 19 m inset, y = 300), **0 voids**, **0 sinks** (no surface below −1.5 m; surface range **-0.38 to 107.81 m**). Every backdrop ray hits the −0.38 m `Tokyo city floor` or −0.35 m coarse apron; every active ray hits the road deck, tunnel cover sheet, or rooftop.
- **Sightline & Visual:** **21/21** audited; **6,116** road stations sampled within 300 m across 21 sectors, **206 visible / 147 clear** across 11 sectors (`D08` 36v/36c, `E08` 29v/28c, `F08` 24v/5c, `G08` 1v/1c, `A09` 5v/2c, `B09` 2v/2c, `A10` 9v/8c, `B10` 35v/23c, `A11` 9v/7c, `B11` 31v/21c, `B12` 25v/14c; remaining 10 sectors `0v/0c`). Direct review of `contact.jpg`, all 21 `views/zone/sheet.jpg`, `stitch-top.jpg`, `stitch-overview.jpg`, tunnel interiors (`E07, A08, B08, E08, A09, A10, A11, B11`), core corridors/landmarks (`A11` Shinjuku Yokocho gateway, `B12` Shinjuku Backstreets / Lantern Alley), and sightline frames confirms sealed `cc22e54` tunnel linings/luminaires/EXIT plates, continuous elevated parapets, solid covered aprons at every clear sightline, and zero dark holes or floating blocks.
- **Performance:** **21/21** pass inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets** (0 skipped tiles):
  - **Survey max:** **704 calls** (`B11 street-back`, 584,544 tris) / **584,964 triangles** (`A11 street-left`, 633 calls).
  - **Batch max:** **553 calls** (`B11 plan-clay`, 505,906 tris) / **505,906 triangles** (`B11 plan-clay`, 553 calls).
  - **Sightline / edge max:** **776 calls** (`A10 edge-w`, 614,140 tris) / **622,616 triangles** (`B12 edge-w`, 582 calls).
  - All views sit well below accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194).
- **138-sector Regression & 250-seam Stitch:**
  - Pre-accept `REGRESSION_MODE=compare` (117 sectors) passed overall **PASS** after `d332b69` with zero geometry/instance regressions.
  - `REGRESSION_MODE=accept` appended all 21 Z06 rows additively (0 deletions across the 117 frozen entries); `REGRESSION_MODE=compare` across all **138 sectors** passed overall **PASS** (`accepted-regression.md`).
  - `stitch-probe.cjs` across all **138 sectors** passed **250 seams · 38,750/38,750 rays covered · 0 voids · 0 below −1.5 m** (`y −1.37..111.9 m`), adding 48 Z06-connected seams (all 7 north seams `A06/A07..G06/G07`, 3 `C08` anchor seams `C07/C08, B08/C08, C08/D08`, core/east seams `B09/C09..B12/C12, D08/D09..G08/G09, G07/H07, G08/H08`, and 28 internal Z06 seams — all 155/155 covered); stitched `stitch-top` **2,403 / 1,296,128**, `stitch-overview` **3,709 / 1,776,732**. South seams `A12-A13` and `B12-B13` defer to Z09.

## Source changes & rationale

- **Commit `d332b69` (`fix(tokyo): horizon-cull distant split road-sector tiles`)**: Pre-fix triage at `46cd978` passed structure and void 21/21 but failed Gate 4 on `B11 street-back` (**893 calls / 770,404 tris**, +20,404 over 750k) and `A11 street-left` (**829 calls / 750,706 tris**, +706 over 750k) because `RoadView` rendered all 444 split `320 m` road-sector meshes unconditionally regardless of distance (250 far-field tiles rendered past 1.1 km on `B11 street-back`). Implemented a render-only XZ horizon distance cull:
  - `src/render/tokyoRoads.js`: collect `{ mesh, cx, cz, r }` per split `* sector` mesh into `view.sectorTiles`.
  - `src/render/RoadView.js`: add `update(pos)` hiding split tiles with `Math.hypot(t.cx - pos.x, t.cz - pos.z) - t.r > 1800 + Math.max(0, pos.y - 40) * 45`, keeping elevated overview cameras unclipped while culling street-level tiles past the 1,800 m horizon/fog limit; clear `sectorTiles` in `dispose()`.
  - `src/core/Game.js`: pass `roads: this.roads` to `TokyoCity`.
  - `src/render/TokyoCity.js`: store `this.roads` in constructor and invoke `this.roads?.update?.(pos)` inside `update(...)` (so both live frames and headless `autopilot.js` `renderStill()` apply the cull).
  - **Measured result:** `B11 street-back` dropped from `893 / 770,404` to **704 / 584,544**; `A11 street-left` dropped from `829 / 750,706` to **633 / 584,964**; **0** colliders, instances, solids, or draw buckets changed; all 117 accepted sectors remained **PASS** within the ±5% gate.
- No changes to `src/world/tokyoZones.js`, `src/world/tokyoSectors.js`, `SURVEY_FOV = 44`, or any existing 117 entries in `accepted-baseline.json`.

## Evidence commands

- Build & unit tests: `npm run build` (exit 0) and `npm test` (exit 0 across all 23 suites; `tests/launch.test.mjs` 44 passed / 0 failed).
- Batch triage: `node artifacts/tokyo/zone-survey.cjs Z06` → exit 0 (`artifacts/tokyo/zones/Z06/log-zone-survey.txt`, `rollup.md`, `contact.jpg`, `21/21 candidates, 0 blocked, 6,069/6,069 voids covered`).
- Per-sector survey: `node artifacts/tokyo/sector-survey.cjs <ID>` for all 21 IDs sequentially (`log-survey-<ID>.txt`, all exit 0).
- Per-sector void: `node artifacts/tokyo/void-probe.cjs <ID>` for all 21 IDs sequentially (`log-void-<ID>.txt`, all exit 0; 6,069/6,069 covered).
- Per-sector sightline: `node artifacts/tokyo/sector-sightline.cjs <ID>` for all 21 IDs sequentially (`log-sight-<ID>.txt`, all exit 0).
- Map-wide FR-003 solid probe: `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`log-solid-probe.txt`, 9,036/9,036 solids, 214/214 colliders, PASS).
- 138-sector regression: `REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs` then `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` → exit 0 (`log-regression-accept.txt`, `log-regression-compare.txt`, overall **PASS**).
- 138-sector stitch: `node artifacts/tokyo/stitch-probe.cjs` → exit 0 (`log-stitch.txt`, 250 seams, 38,750/38,750 rays, 0 voids, 0 sinks).

## Residual risks & notes for map-wide integration

- **Elevated blade-sign / parapet tangential overlap (`E07`, `E08`):** In `E07/road-6-8842.jpg` (`s ≈ 8842.5`) and `E08` (`s ≈ 8664.8`), a visual-only storefront blade sign (`TokyoCity.js:654`, `y = 6.65..14.95`) overlaps the outer concrete parapet shoulder outside the 8.0 m drivable asphalt (`0` collider / `0` barrier intrusion). This matches the pre-existing elevated-curve pattern already accepted across `I01`, `I09`, and `H04..H06` and was left untouched under the minimal-change policy.
- **High-mount tunnel approach stills (`A11 road-6-6314`, `B11 road-6-6135`):** `sector-survey.cjs` shoots `road-*` views at `up = 4.0 m`, placing the camera above the single-sided `-0.38 m` `Tokyo city floor` roof cover sheet while looking into the rising portal throat (matching the accepted `G02 road-2-6026` / `C09 road-6-7909` / `E09 road-2-8892` behaviour documented in Z03). Driver-height captures inside the bore (`street-forward`, `up = 1.6 m`) confirm clean asphalt and flush luminaires.
- **Subsurface backdrop batch vantages (`C07`, `D08`) & empty outer backdrops (`A07`, `B07`):** `A07` and `B07` have no surface road within 700 m (`streetFrom = sector-interior`), and `C07`/`D08` pick `road 6 s=8048 (y = -2 m)` inside the `C08` tunnel throat. All four sit on continuous `-0.38/-0.35 m` floor with `0` voids and `0` surface sightline holes.
- **Benign same-height overlaps (`A11`, `B12`):** `A11` reports 3 and `B12` reports 14 at-grade merge ownership overlap samples with `0.00 m` height mismatch and `0.00 m` max sink, matching previously accepted overlaps across Z01/core (`C11, C12, D09, D11, F10, F13, G10, G13, H12, H13`).
- **Deferred southern seams:** `A12-A13` and `B12-B13` cross into unaccepted Z09 and are deferred to Z09 acceptance.
- **Coordinator build note:** Z06 adds a render-only horizon cull for `RoadView` split sector tiles (`d332b69`); remaining zones (`Z05, Z07..Z10`) benefit automatically once merged without changing any colliders, instances, or previously accepted baselines.
