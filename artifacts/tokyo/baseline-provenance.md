# Tokyo: After Hours — baseline provenance

This file pins the reference state that every Phase 1 quality pass is measured
against. Treat it as read-only during Phase 1.

## Source

| Field | Value |
| --- | --- |
| Repository | `Slop-drift` |
| Branch | `feat/tokyo-quality-pass` |
| Commit | `b211ef1` |
| Tag | `tokyo-pre-quality-pass` |

## Frozen baseline

- `artifacts/tokyo/baseline-sectors.json` is **frozen** at capture profile
  **Low, 942×504** (headless Intel UHD, ANGLE D3D11).
- **Do not regenerate `baseline-sectors.json` during Phase 1.** It is the
  before-picture the pass is diffed against. Regenerating it mid-phase erases
  the comparison and makes every later budget claim unverifiable.
- The readable companion `artifacts/tokyo/baseline-sectors.md` describes the
  same capture (116 active sectors, frame benchmarks, content totals) and is
  informational, not a pass gate.

## Phase 4 baseline corrections

- **J07 provisional entry refreshed at acceptance (2026-12-03).** The entry
  added when J07 was still in review carried the pre-hairpin audit
  (1,384 instances / 91 solids / 13 glows, 1,173 registered footprints,
  9,035 indexed solids, 22 corner aprons) and the old 62-degree perspective
  views. The final hairpin build measures 1,373 / 88 / 13, 1,164 registered
  footprints, 9,036 indexed solids, 19 corner aprons, overview 334 / 345,570.
  Only the `J07` key was replaced; every other frozen entry is unchanged.
  This is an acceptance-time correction to a provisional row, not a
  re-baseline of an already-accepted sector.
- **Survey lens pinned at 44 degrees.** The accepted baselines were captured
  while the menu camera held its 44-degree cinematic lens. A later harness
  change inherited the 62-degree gameplay base lens and produced false
  regressions (C12 overview rose from 558 to 640 calls). `tests/autopilot.js`
  now pins survey stills to `SURVEY_FOV = 44`; gameplay FOV is untouched.
- **Z01 rows added additively (2026-12-04).** The 11 Z01 members (K07, L07,
  J08, K08, L08, J09, K09, L09, J10, K10, L10) were appended to
  `accepted-baseline.json` with `REGRESSION_MODE=accept` from their current
  `survey.json` files. The file now holds 45 rows; the 34 pre-existing rows
  are byte-identical. No accepted row was re-derived or re-baselined, and no
  `src/` change was made for Z01 (acceptance build HEAD `0688652`).
- **Z02 rows added additively (2026-12-04).** The 30 Z02 members (A01-E06)
  were appended to `accepted-baseline.json` with `REGRESSION_MODE=accept` from
  their current `survey.json` files. The file now holds 75 rows; the 45
  pre-existing rows are byte-identical. The Z02 rows were frozen before the
  three tunnel-render fixes (`9fc0b84`, `3727ff8`, `cc22e54`); the post-fix
  `REGRESSION_MODE=compare` run passes the +/-5% top/overview gate and the
  three fixes add or remove no collider. No accepted row was re-derived or
  re-baselined. Acceptance build HEAD is `cc22e54`.
- **Z03/Z04 rows added additively (2026-12-04/05).** The 42 Z03/Z04 members
  (F01-I06, J01-L06) were appended to `accepted-baseline.json` with
  `REGRESSION_MODE=accept` from their current `survey.json` files. The file now
  holds 117 rows; the 75 pre-existing rows are byte-identical. The Z03/Z04 rows
  are the acceptance evidence: 22 Z03 members and all 18 Z04 members at
  `8a32e14`, plus the two Z03 tunnel sectors `F02`/`G02` re-probed at
  `cc22e54` after the render-only tunnel fixes (`9fc0b84`, `3727ff8`,
  `cc22e54`). The post-merge `REGRESSION_MODE=compare` run passes the +/-5%
  top/overview gate and the structure/content/FR-003 checks. No accepted row
  was re-derived or re-baselined. Acceptance build HEAD is `cc22e54`; merge
  commits are `9f1ce81` (Z03) and `b9bcf92` (Z04).
- **Zone batch vantage is evidence-only.** `zone-survey.cjs` now photographs
  road-less backdrops from the nearest real carriageway instead of a camera
  inside the empty plate, and it no longer deletes the sector-root survey
  stills. The regression baseline uses `top`/`overview` and the sector survey
  stills, not the batch street pose, so this cannot mask a draw-count
  regression.
- **Accepted lists extended.** `regression.cjs` and `stitch-probe.cjs` now
  cover 117 sectors instead of 75. This is an additive list update; the
  baseline comparison, gates and seam algorithm are unchanged.
- **Z06 rows added additively (2026-12-05).** The 21 Z06 members (`A07`-`G08`,
  `A09`-`B12`) were appended to `accepted-baseline.json` with
  `REGRESSION_MODE=accept` from their `d332b69` `survey.json` files. The file
  now holds 138 rows; all 117 pre-existing rows are byte-identical (0
  deletions). Render-only `RoadView` split-tile horizon culling (`d332b69`,
  base `46cd978`) resolved Gate 4 overflows in `A11`/`B11` with zero collider,
  instance, or draw-bucket changes and passes `REGRESSION_MODE=compare` across
  all 138 sectors (`accepted-regression.md`).
- **Accepted lists extended (138 sectors).** `regression.cjs` and
  `stitch-probe.cjs` now cover all 138 accepted sectors instead of 117; the
  baseline comparison, ±5% gate, and seam algorithm are unchanged.
- **Z07 rows added additively (2026-12-05).** All 24 Z07 members (`I10`-`I12`,
  `J11`-`L17`) were appended to `accepted-baseline.json` with
  `REGRESSION_MODE=accept` from their `87ceb7c` `survey.json` files (`1,644`
  lines inserted, `0` deletions across the 138 pre-existing frozen entries). The
  file now holds **162 rows** with zero runtime/source modifications on
  `feat/tokyo-z07`, and `REGRESSION_MODE=compare` passes across all 162 sectors
  (`accepted-regression.md`).
- **Accepted lists extended (162 sectors).** `regression.cjs` and
  `stitch-probe.cjs` now cover all 162 accepted sectors (including Z07's 44
  connected seams in the 294-seam stitch); the comparison thresholds and seam
  algorithm remain unchanged.
- **Z08 rows added additively (2026-12-05).** All 22 Z08 members (`M07`-`N17`)
  were appended to `accepted-baseline.json` with `REGRESSION_MODE=accept` (`1,230`
  lines inserted, `0` deletions across the 162 pre-existing frozen entries). The
  file now holds **184 rows**; render-only `src/render/TokyoCity.js` (`buildGround`
  open-bay floor cutout `x >= 2880, z -320..1600` plus extended `open` sea
  `x 2825..4525` with world-space UVs) left colliders, solids, and roads
  unchanged, all six bay-adjacent Z07 neighbors (`L11`-`L16`) were re-probed
  (`-0.0%` delta, `0` voids), and `REGRESSION_MODE=compare` passes across all 184
  sectors (`accepted-regression.md`).
- **Accepted lists extended & sea mesh wired into stitch (184 sectors).**
  `regression.cjs` and `stitch-probe.cjs` now cover all 184 accepted sectors
  (including Z08's 42 connected seams in the 336-seam stitch), and
  `stitch-probe.cjs` now includes `g.scenery.sea` in its surface target list
  alongside `base`, `basin`, and `sheen` so open-bay seams probe real water
  hits (`-1.40..-1.41 m`).
- **Z09 rows added additively (2026-12-05).** All 25 Z09 members (`A13`-`E17`)
  were appended to `accepted-baseline.json` with `REGRESSION_MODE=accept` (`1,551`
  lines inserted, `0` deletions across the 184 pre-existing frozen entries). The
  file now holds **209 rows** with zero runtime/source modifications on
  `feat/tokyo-z09` (evaluated at clean `feat/tokyo-z08` base `a296d65`), and
  `REGRESSION_MODE=compare` passes across all 209 sectors
  (`accepted-regression.md`).
- **Accepted lists extended (209 sectors).** `regression.cjs` and
  `stitch-probe.cjs` now cover all 209 accepted sectors (including Z09's 46
  connected seams — 5 north `A12/A13`-`E12/E13`, 1 east `E13/F13`, and 40
  internal seams — in the 382-seam stitch; 4 east seams `E14/F14`-`E17/F17`
  defer to Z10). Comparison thresholds and seam algorithm remain unchanged.
- **Z05 union merge (221 sectors, pre-Z10).** Merged `feat/tokyo-quality-pass`
  (`c62913b`, Z05 `M01`-`N06`, 12 sectors, 0 `src/` changes) onto the Z09
  acceptance tip (`c099191`). `accepted-baseline.json` now holds **221 rows**
  (the 209 Z01-Z04+Z06-Z09 `--ours` rows plus the 12 Z05 `--theirs` rows
  preserved byte-identically without re-baselining). Both `REGRESSION_MODE=compare`
  (`accepted-regression.md`, 221/221 PASS) and `stitch-probe.cjs` (`406 seams`,
  `62,930 / 62,930` covered, `0` voids, `0` sinks, including Z05↔Z08 seams
  `M06/M07` and `N06/N07`) pass cleanly on the unified 221-sector baseline.
- **Z10 rows added additively (238 sectors — map complete, 2026-12-05).** All
  17 Z10 members (`I13`, `F14`–`I17`) were appended to `accepted-baseline.json`
  with `REGRESSION_MODE=accept` from their `33aac60` `survey.json` files
  (`1,176` lines inserted, `1` trailing-comma line across the 221 frozen
  entries). The file now holds all **238 rows** with zero runtime/source
  modifications on `feat/tokyo-z10`, and `REGRESSION_MODE=compare` passes across
  all 238 sectors (`accepted-regression.md`, `+0.0%` on Z10).
- **Accepted lists extended (238 sectors — full 14 × 17 grid).**
  `regression.cjs` and `stitch-probe.cjs` now cover every sector (`A01`–`N17`:
  238 unique IDs, 0 remaining), completing the **445-seam** full-map stitch
  (`68,975 / 68,975` covered, `0` voids, `0` sinks; Z10 adds 39 connected seams)
  with unchanged comparison thresholds and seam algorithm.

## Phase 1 measurement hooks

`TokyoCity` now exposes a pure, renderer-free placement audit:

- `src/world/tokyoPlacement.js` — `createPlacementRegistry()`, `registerProp()`
  and `auditRoadIntrusions()`. No three/DOM/canvas/WebGL/GLTF imports; loads in
  plain Node (ESM).
- `TokyoCity.auditRoadIntrusions(margin = 0)` delegates to that module against
  `this.world.roads` with the same height-aware all-roads clearance rule as
  `clearsRoads()`.
- `TokyoCity.sectorReport()` (and `refreshSectorAudit()`) carry a
  `roadIntrusions` field: `{ count, first: <first 10 records> }`.

The registry records footprints only. It does not move props, change materials,
add draws or alter collision solids, so the frozen baseline above remains a
valid comparison point.
