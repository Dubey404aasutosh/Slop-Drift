# Z04 - Northeast backdrop belt - acceptance

Verdict: **pass** (2026-12-04, base commit `8a32e14`, profile High, 1280x720).

**Z04: 18/18 accepted** · **zone complete**

All 18 members of zone Z04 (4 active `highway` sectors `J01`, `K01`, `K02`, `L02`; 14 `backdrop` sectors `L01`, `J02`, `J03`, `K03`, `L03`, `J04`, `K04`, `L04`, `J05`, `K05`, `L05`, `J06`, `K06`, `L06`; 0 water; no anchors — matching the frozen plan) have current `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs`, and `solid-probe.cjs` evidence, a visual review of the stills, and a per-sector `verdict.md`. The generated [rollup.md](rollup.md) remains the batch triage record; this file is the zone-level acceptance record.

## Members (18/18)

| Sector | Role | Structure | Void | Sightline | Perf (max survey/batch) | Verdict |
| --- | --- | --- | --- | --- | --- | --- |
| J01 | highway | PASS (159 stn) | PASS (289/289) | 148 stn / 0v/0c | 437 / 537,700 (street-left) | [verdict](../../sectors/J01/verdict.md) |
| K01 | highway | PASS (135 stn) | PASS (289/289) | 115 stn / 1v/1c | 480 / 586,708 (street-left) | [verdict](../../sectors/K01/verdict.md) |
| L01 | backdrop | PASS (0 stn) | PASS (289/289) | 100 stn / 0v/0c | 140 / 220,432 (top) | [verdict](../../sectors/L01/verdict.md) |
| J02 | backdrop | PASS (0 stn) | PASS (289/289) | 179 stn / 0v/0c | 370 / 500,904 (batch-street) | [verdict](../../sectors/J02/verdict.md) |
| K02 | highway | PASS (34 stn) | PASS (289/289) | 124 stn / 1v/1c | 489 / 599,090 (street-left) | [verdict](../../sectors/K02/verdict.md) |
| L02 | highway | PASS (186 stn) | PASS (289/289) | 128 stn / 0v/0c | 477 / 592,212 (street-left) | [verdict](../../sectors/L02/verdict.md) |
| J03 | backdrop | PASS (0 stn) | PASS (289/289) | 59 stn / 0v/0c | 99 / 221,088 (batch-street) | [verdict](../../sectors/J03/verdict.md) |
| K03 | backdrop | PASS (0 stn) | PASS (289/289) | 44 stn / 0v/0c | 473 / 592,874 (batch-street) | [verdict](../../sectors/K03/verdict.md) |
| L03 | backdrop | PASS (0 stn) | PASS (289/289) | 95 stn / 0v/0c | 471 / 590,382 (batch-street) | [verdict](../../sectors/L03/verdict.md) |
| J04 | backdrop | PASS (0 stn) | PASS (289/289) | 0 stn / 0v/0c | 103 / 224,862 (batch-street) | [verdict](../../sectors/J04/verdict.md) |
| K04 | backdrop | PASS (0 stn) | PASS (289/289) | 0 stn / 0v/0c | 83 / 217,348 (overview) | [verdict](../../sectors/K04/verdict.md) |
| L04 | backdrop | PASS (0 stn) | PASS (289/289) | 0 stn / 0v/0c | 229 / 355,202 (batch-street) | [verdict](../../sectors/L04/verdict.md) |
| J05 | backdrop | PASS (0 stn) | PASS (289/289) | 0 stn / 0v/0c | 100 / 235,266 (batch-street) | [verdict](../../sectors/J05/verdict.md) |
| K05 | backdrop | PASS (0 stn) | PASS (289/289) | 0 stn / 0v/0c | 126 / 246,884 (batch-street) | [verdict](../../sectors/K05/verdict.md) |
| L05 | backdrop | PASS (0 stn) | PASS (289/289) | 50 stn / 0v/0c | 264 / 417,384 (batch-street) | [verdict](../../sectors/L05/verdict.md) |
| J06 | backdrop | PASS (0 stn) | PASS (289/289) | 170 stn / 6v/6c | 108 / 251,598 (overview) | [verdict](../../sectors/J06/verdict.md) |
| K06 | backdrop | PASS (0 stn) | PASS (289/289) | 182 stn / 2v/2c | 116 / 257,314 (overview) | [verdict](../../sectors/K06/verdict.md) |
| L06 | backdrop | PASS (0 stn) | PASS (289/289) | 132 stn / 0v/0c | 157 / 262,436 (overview) | [verdict](../../sectors/L06/verdict.md) |

## Zone gate & totals

- **Structure:** **18/18** pass; **514** road station samples across the 4 active `highway` sectors (`J01` 159, `K01` 135, `K02` 34, `L02` 186 along Metropolitan Expressway, road 2) and **258** raised barrier samples (8.5 m asphalt edge, 9.55-9.55 m shoulder rail, 0 openings, 0 gaps); **0** obstacle hits, **0** barrier intrusions, **0** wheel-line ground gaps, **0** terminal gates in sweep, **0** centreline height mismatches, **0** same-height junction overlaps, **0.00 m** max sink, **0** off-road samples.
- **Void:** **18/18** pass; **5,202/5,202** downward rays covered (`18 x 289`, 19 m inset, from y 300), **0** voids, **0** sinks (no surface below `-1.5 m`). All backdrop ground points land on the `-0.38 m` `Tokyo city floor` (`#232830`, `z -3520..3380`) or `-0.35 m` ground plane.
- **Placement & FR-003:** **18/18** pass; **154/154** Z04-owned solids answer at their own footprint (`J01` 47, `K01` 41, `K02` 11, `L02` 54, `L06` 1; 0 missed, 0 not indexed). Map-wide `solid-probe.cjs` passes: **9,036/9,036** indexed solids in their collision buckets (`8,754` self, `282` masked, **0** no answer), **1,164/1,164** registered footprints physically present (`0` road intrusions, `0` sector intrusions, `19/19` corner aprons), **214/214** declared colliders answering (`0` failing), `indexedSolids === physicalCount === solidCount === 9,036`.
- **Sightline & visual:** **1,526** road stations sampled within 300 m across the 18 sectors; **10 visible / 10 clear** (`K01` 1/1 and `K02` 1/1 onto the `-0.35 m` ground plane between roadside buildings; `J06` 6/6 and `K06` 2/2 onto the `-0.38 m` `Tokyo city floor` from elevated `road 6` stations in accepted Z01 `J07`/`K07`, hidden well below the parapet line). All other 14 sectors record `0 visible / 0 clear` (with `J04`, `K04`, `L04`, `J05`, `K05` having 0 road stations within 300 m). Reviewed [contact.jpg](contact.jpg), all 18 `views/zone/sheet.jpg` sheets, and per-sector `top`/`clay`/`plan`/`overview`/`road-*`/`street-*`/`sight-*`/`edge-*` stills: no seams, floating geometry, missing plate, unlit holes, barrier gaps, or bare interior blocks exposed to any carriageway.
- **Performance:** All 18 sectors sit comfortably inside the `900` draw call / `750,000` triangle ceiling with no new draw bucket.
  - Max survey/batch view: `K02` `street-left` at **489 calls / 599,090 triangles** (batch max `K03` `street` at **473 / 592,874**).
  - Max sightline edge still: `J02` `edge-e` at **583 calls / 621,492 triangles**.

## Source changes

- **None.** All 18 Z04 sectors pass on base commit `8a32e14` without modifying `src/`.
- Worktree environment note: removed the stray untracked NTFS junction `node_modules.junction` (`cmd /c rmdir node_modules.junction`) so Vite's file watcher would not crawl 387k+ parent `.cache` files on probe boot; zero repository diff.

## Evidence commands

- `npm run build`
- `node artifacts/tokyo/zone-survey.cjs Z04` (writes `artifacts/tokyo/zones/Z04/rollup.md`, `contact.jpg`, `survey.json`, `placement-intrusions.json`, and per-sector `views/zone/` stills)
- Per-sector sequential PowerShell loops across `J01 K01 L01 J02 K02 L02 J03 K03 L03 J04 K04 L04 J05 K05 L05 J06 K06 L06` (logs stored in `artifacts/tokyo/zones/Z04/log-{survey,void,sight}-<ID>.txt`, all exit 0):
  - `node artifacts/tokyo/sector-survey.cjs <ID>` (18/18 pass)
  - `node artifacts/tokyo/void-probe.cjs <ID>` (18/18 pass, 5,202/5,202 rays)
  - `node artifacts/tokyo/sector-sightline.cjs <ID>` (18/18 pass, 1,526 stations, 10 visible / 10 clear)
- `node artifacts/tokyo/solid-probe.cjs` (log `artifacts/tokyo/zones/Z04/log-solid.txt`, exit 0, 9,036/9,036 indexed, 214/214 declared colliders)

## Residual risk for map-wide regression / stitch

1. **Map-wide regression and stitch pending:** Per Z04 isolation rules, `regression.cjs` and `stitch-probe.cjs` were not run in this branch. The coordinator owns integrating Z04 into `regression/accepted-baseline.json` and running the seam stitch across Z04's boundaries (`x=1920` west to Z02, `z=-1600` south to Z01 `J07`/`K07`/`L07`, and `x=2880` east to Z05 `M01`–`M06`).
2. **`K04` `sector-interior` batch street fallback:** Road 2 runs underground (`y -9`) in rows 1–6 and every surface carriageway (`y >= -2`) lies more than 700 m from `K04`'s centre (`741.0 m` minimum at road 2 station 4380), so `zone-survey.cjs` records `sector-interior` for `K04`'s batch `street.jpg`. This is expected and is not a player view.
3. **`J06` nearest-road camera in Z01 `J07`:** `J06`'s batch street still (`road 6 s 10848`) and `sight-1..4` (`road 6 s 10424..10880`) look north from `J07`'s already-accepted Z01 hairpin; foreground deck/parapet features in those stills belong to `J07`, not `J06`.

## Merge addendum (2026-12-05)

- Merged into `feat/tokyo-quality-pass` at `cc22e54` (render-only tunnel fixes: flush luminaires, 1.2 m wall-joint overlap, flush exit plates). Z04 contains no tunnel interior; its four highway sectors are elevated at `y 16.55..19 m`, and the nearest tunnel portal (`G02`, `x 960..1280`, `z -3200..-2880`) lies more than 640 m west of `J01`, outside the 420 m survey cull. The `8a32e14` Z04 evidence and stills remain valid; the coordinator's 117-sector `compare` and stitch at the merged HEAD are the final map-wide gates.
