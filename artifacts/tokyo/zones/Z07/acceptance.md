# Z07 — Southeast active belt — acceptance

Verdict: **pass** (2026-12-05, base commit `87ceb7c` on `feat/tokyo-z06` / `feat/tokyo-z07`, profile High, 1280×720).

**Z07: 24/24 accepted** · **zone complete**.

All 24 frozen members of Z07 (`I10`–`I12` and `J11`–`L17`: **13 active** — 8 `port`, 4 `tour`, 1 `link`; **11 backdrop**; **0 water**; **no anchors**) passed all four gates at the same HEAD (`87ceb7c`) with fresh individual `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs`, and `solid-probe.cjs` runs, full visual review, 162-sector `regression.cjs`, and 294-seam `stitch-probe.cjs`. The generated `rollup.md` remains the batch triage record; this document is the zone acceptance record.

## Members (24/24)

| Sector | Role | Structure | Void | Sightline | Perf | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| I10 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 150) | PASS (max 348/402,836) | [verdict](../../sectors/I10/verdict.md) |
| I11 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/34c of 288) | PASS (max 355/457,592) | [verdict](../../sectors/I11/verdict.md) |
| I12 | port (active) | PASS (317 st) | PASS (289/289) | PASS (36v/18c of 536) | PASS (max 506/560,332) | [verdict](../../sectors/I12/verdict.md) |
| J11 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/32c of 160) | PASS (max 255/424,960) | [verdict](../../sectors/J11/verdict.md) |
| K11 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/36c of 73) | PASS (max 252/423,310) | [verdict](../../sectors/K11/verdict.md) |
| L11 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 0) | PASS (max 247/416,166) | [verdict](../../sectors/L11/verdict.md) |
| J12 | port (active) | PASS (435 st, 84 ov) | PASS (289/289) | PASS (32v/14c of 352) | PASS (max 458/532,794) | [verdict](../../sectors/J12/verdict.md) |
| K12 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/28c of 271) | PASS (max 417/522,868) | [verdict](../../sectors/K12/verdict.md) |
| L12 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (36v/31c of 92) | PASS (max 299/482,958) | [verdict](../../sectors/L12/verdict.md) |
| J13 | port (active) | PASS (382 st, 12 ov) | PASS (289/289) | PASS (34v/4c of 495) | PASS (max 465/559,714) | [verdict](../../sectors/J13/verdict.md) |
| K13 | port (active) | PASS (162 st) | PASS (289/289) | PASS (34v/8c of 443) | PASS (max 451/569,294) | [verdict](../../sectors/K13/verdict.md) |
| L13 | port (active) | PASS (235 st) | PASS (289/289) | PASS (36v/18c of 209) | PASS (max 408/560,568) | [verdict](../../sectors/L13/verdict.md) |
| J14 | port (active) | PASS (329 st, 8 ov) | PASS (289/289) | PASS (28v/5c of 434) | PASS (max 546/615,178) | [verdict](../../sectors/J14/verdict.md) |
| K14 | port (active) | PASS (254 st) | PASS (289/289) | PASS (36v/12c of 428) | PASS (max 582/630,074) | [verdict](../../sectors/K14/verdict.md) |
| L14 | port (active) | PASS (250 st) | PASS (289/289) | PASS (36v/13c of 230) | PASS (max 415/564,846) | [verdict](../../sectors/L14/verdict.md) |
| J15 | tour (active) | PASS (368 st) | PASS (289/289) | PASS (29v/27c of 378) | PASS (max 680/644,978) | [verdict](../../sectors/J15/verdict.md) |
| K15 | link (active) | PASS (96 st) | PASS (289/289) | PASS (35v/34c of 332) | PASS (max 588/622,954) | [verdict](../../sectors/K15/verdict.md) |
| L15 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (35v/31c of 135) | PASS (max 406/563,514) | [verdict](../../sectors/L15/verdict.md) |
| J16 | tour (active) | PASS (119 st) | PASS (289/289) | PASS (11v/11c of 281) | PASS (max 608/582,660) | [verdict](../../sectors/J16/verdict.md) |
| K16 | tour (active) | PASS (85 st) | PASS (289/289) | PASS (17v/16c of 178) | PASS (max 475/559,034) | [verdict](../../sectors/K16/verdict.md) |
| L16 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 14) | PASS (max 378/559,592) | [verdict](../../sectors/L16/verdict.md) |
| J17 | tour (active) | PASS (145 st) | PASS (289/289) | PASS (0v/0c of 162) | PASS (max 517/531,750) | [verdict](../../sectors/J17/verdict.md) |
| K17 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 81) | PASS (max 413/541,092) | [verdict](../../sectors/K17/verdict.md) |
| L17 | backdrop (backdrop) | PASS (0 st) | PASS (289/289) | PASS (0v/0c of 0) | PASS (max 374/555,686) | [verdict](../../sectors/L17/verdict.md) |

## Zone totals & gates

- **Structure:** **24/24** pass; **3,177** road station samples across 13 active sectors (**0** in the 11 backdrops); **0** obstacle hits, **0** in-corridor barrier intrusions, **0** wheel-line ground gaps, **0** terminal gates in the sweep, **0** centreline height mismatches, **0.00 m** max sink, **0** off-road samples, **0** surface mismatches; **45** parking slots probed (**0** blocked, max ground gap **0.09 m** — `K14` 0.09 m, `K13` 0.05 m, `I12/J12/J13/J14` 0.00 m); **104** benign same-height at-grade port/junction overlap samples (**84** in `J12` — 30 on road 6 and 54 on road 11 owned by road 3; **12** in `J13` — 1 on road 6 owned by road 3 and 11 on road 9 owned by road 6; **8** in `J14` — road 6 s=503–517 owned by road 3; 0.00 m height mismatch, 0.00 m sink, matching `C11/C12/D09/D11/F10/A11/B12`). `K14` reports **7** (road 3) and **8** (road 10) elevated Y-junction gore barrier openings with **0** misses and **0** gaps.
- **Placement & FR-003:** **24/24** pass; **1,164/1,164** registered footprints present, **0** road intrusions, **0** sector intrusions, **0** skipped kiosks, **19/19** corner aprons; **779/779** Z07-owned solids answer inside their own sector (**770** self, **9** masked in `J15`, **0** missed, **0** not indexed; sector audit sum with crossing solids **828**, crossing solids **97**, **13,973** instances, **186** glows); map-wide `solid-probe.cjs` **9,036/9,036** indexed (**8,754** self, **282** masked, **0** no answer), **214/214** declared colliders answering, `indexedSolids === physicalCount === solidCount === 9,036`.
- **Void:** **24/24** pass; **6,936/6,936** downward rays covered (24 × 289, 19 m inset, y = 300), **0 voids**, **0 sinks** (no surface below −1.5 m; surface range **-1.37 to 106.93 m** `J17`). `-1.37 m` hits are bounded Tokyo Bay basin water inside concrete quay walls across port sectors `I12`–`L14`; all backdrop and outer ground rays land on continuous `-0.38 m` `Tokyo city floor` or `-0.35 m` coarse apron.
- **Sightline & Visual:** **24/24** audited; **5,722** road stations sampled within 300 m across 24 sectors, **579 visible / 372 clear** across 18 sectors (`I11` 36v/34c, `I12` 36v/18c, `J11` 36v/32c, `K11` 36v/36c, `J12` 32v/14c, `K12` 36v/28c, `L12` 36v/31c, `J13` 34v/4c, `K13` 34v/8c, `L13` 36v/18c, `J14` 28v/5c, `K14` 36v/12c, `L14` 36v/13c, `J15` 29v/27c, `K15` 35v/34c, `L15` 35v/31c, `J16` 11v/11c, `K16` 17v/16c; remaining 6 sectors `0v/0c`: `I10`, `L11`, `L16`, `J17`, `K17`, `L17`). Direct inspection of `contact.jpg`, all 24 `views/zone/sheet.jpg`, `stitch-top.jpg`, `stitch-overview.jpg`, plus full-resolution corridor/landmark/clay/sightline stills across every active bay, dock, flyover, and clear-sightline backdrop confirms intact concrete quay walls with zero water leaks under piers, seated harbour buildings with zero units in the basin, clean `Shibaura Dock Arena` tarmac/gates/pylons, sealed elevated `road 3`/`road 6`/`road 10` soffits and parapets, and solid `-0.35/-0.38 m` backdrop plates.
- **Performance:** **24/24** pass inside the **900 draw calls / 750,000 triangles** ceiling with **0 new draw buckets** (0 skipped tiles):
  - **Survey max:** **680 calls / 644,978 triangles** (`J15 overview`).
  - **Batch max:** **680 calls / 644,978 triangles** (`J15 overview`).
  - **Sightline / edge max:** **434 calls** (`J15 sight-4`, 386,496 tris) / **398,634 triangles** (`I12 edge-e`, 408 calls).
  - All views sit inside the `900 / 750,000` budget and below accepted map-wide ceilings (`C11 top` 660 / 557,266; `C12 street-forward` 800 / 684,194), helped automatically by Z06 render-only `RoadView` horizon culling (`d332b69`).
- **162-sector Regression & 294-seam Stitch:**
  - `REGRESSION_MODE=accept` appended all 24 Z07 rows additively (`1,644` inserted lines, `0` deletions across the 138 pre-existing frozen entries); `REGRESSION_MODE=compare` across all **162 sectors** passed overall **PASS** (`accepted-regression.md`).
  - `stitch-probe.cjs` across all **162 sectors** passed **294 seams · 45,570/45,570 rays covered · 0 voids · 0 sinks** (`y −1.37..111.9 m`), adding **44 Z07-connected seams** (`3` west core seams `H10/I10, H11/I11, H12/I12`; `5` north/core/Z01 seams `I09/I10, I10/J10, J10/J11, K10/K11, L10/L11`; and `36` internal Z07 seams — all 155/155 covered); stitched `stitch-top` **2,403 / 1,296,128**, `stitch-overview` **3,709 / 1,776,732**.
  - Deferred seams: **7** east seams (`L11–L17` bordering unaccepted Z08) defer to Z08; **6** southwest seams (`I12/I13` south edge and `J13–J17` west edges bordering unaccepted Z10) defer to Z10; `J17, K17, L17` south edge is the outer `z = 1,920 m` map boundary.

## Source changes & rationale

- **None.** Evaluated directly at clean `feat/tokyo-z06` base `87ceb7c` (`46cd978` + render-only horizon cull `d332b69`). Zero runtime/source files were modified, keeping all 138 previously accepted baselines byte-identical.

## Evidence commands

- Build & unit tests: `npm run build` (exit 0) and `npm test` (exit 0 across all 23 suites; `tests/launch.test.mjs` 44 passed / 0 failed).
- Batch triage: `node artifacts/tokyo/zone-survey.cjs Z07` → exit 0 (`artifacts/tokyo/zones/Z07/log-zone-survey.txt`, `rollup.md`, `contact.jpg`, `24/24 candidates, 0 blocked, 6,936/6,936 voids covered`).
- Per-sector survey: `node artifacts/tokyo/sector-survey.cjs <ID>` for all 24 IDs sequentially (`log-survey-<ID>.txt`, all exit 0).
- Per-sector void: `node artifacts/tokyo/void-probe.cjs <ID>` for all 24 IDs sequentially (`log-void-<ID>.txt`, all exit 0; 6,936/6,936 covered).
- Per-sector sightline: `node artifacts/tokyo/sector-sightline.cjs <ID>` for all 24 IDs sequentially (`log-sight-<ID>.txt`, all exit 0).
- Map-wide FR-003 solid probe: `node artifacts/tokyo/solid-probe.cjs` → exit 0 (`log-solid.txt`, 9,036/9,036 solids, 214/214 colliders, PASS).
- 162-sector regression: `REGRESSION_MODE=accept node artifacts/tokyo/regression.cjs` then `REGRESSION_MODE=compare node artifacts/tokyo/regression.cjs` → exit 0 (`log-regression-accept.txt`, `log-regression-compare.txt`, overall **PASS**).
- 162-sector stitch: `node artifacts/tokyo/stitch-probe.cjs` → exit 0 (`log-stitch.txt`, 294 seams, 45,570/45,570 rays, 0 voids, 0 sinks).

## Residual risks & notes for map-wide integration

- **Curved viaduct guardrail vs straight parapet chords (`K16`, pre-existing):** On `K16` (`road 6`, sweeping elevated turn), spline-following `RoadView.js:588` W-beam guardrail (`9.05 m` offset) slightly grazes inside straight `9 m` `TokyoCity.js:878` concrete parapet chords (`8.775..9.225 m`) where turn radius permits single-chord spans. The overlap is visual-only outside the `8.0 m` drivable asphalt (`0` collider / `0` barrier intrusion), matching previously accepted elevated curves across Z01–Z06 and left untouched to avoid churn across existing baselines.
- **Elevated blade sign beside ramp shoulder (`K15`, pre-existing):** On `K15` (`road 10`), a visual-only `夜光電機` storefront blade sign (`TokyoCity.js:654`) sits close to the outer elevated concrete parapet outside the `6.0 m` drivable carriageway (`0` collider / `0` barrier intrusion, matching the `I01/I09/H04..H06/E07/E08` pattern).
- **Benign same-height dock/junction overlaps (`J12`, `J13`, `J14`):** `J12` (`84` samples), `J13` (`12` samples), and `J14` (`8` samples) share flat `y = 0.00 m` harbour/junction tarmac across `road 3`, `road 6`, `road 9`, and `road 11` with `0.00 m` height mismatch and `0.00 m` max sink.
- **Outer/interior backdrop border tiles (`K12`, `L12`, `L15`, `K17`) & zero-station outer corners (`L11`, `L17`):** Four interior backdrops share minor border-tile crossing props (`5`–`14` instances, `1` crossing solid on `K12`, `0` owned solids), while outer northeast/southeast corners `L11` (`428 m`) and `L17` (`317.1 m`) sit outside the `300 m` sightline horizon (`0v/0c`); all 11 backdrops return `289/289` continuous floor hits with `0` voids.
- **Deferred seam handoffs:** East column seams `L11–L17` border unaccepted `Z08`, and `I12/I13` plus `J13–J17` west seams border unaccepted `Z10`; those 13 boundary seams become active stitch checks when Z08 and Z10 are accepted.
