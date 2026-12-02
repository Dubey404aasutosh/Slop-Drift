# Phase 4 map-wide verification

Date 2026-12-02 · Tokyo night · same build as the 19-sector stitch (`HEAD` after H11; E11 was added later as evidence only and changed no source).

## Drive-line clearance and scene stills

`node artifacts/tokyo/verify.cjs` boots the city in roam, sweeps every road at
4 m spacing with three probes per station (centreline and both wheel lines,
1.15 m radius at wheel height) and throws on the first obstacle. The sweep
reported **no hits**. It then rendered:

- 10 named scenes: `shibuya`, `minato`, `akihabara`, `shinjuku`, `expressway`,
  `tunnel`, `bay`, `meet`, `lantern-counter`, `arcade-counter`;
- 9 parkade levels: `b2`, `b1`, `1f`, `2f`, `3f`, `4f`, `5f`, `6f`, `roof`;
- the `night-drive.jpg` postcard at the Shibuya start.

All 20 JPEGs were written. The run log is `verify-phase4.log`; the shell
reported a non-zero status because PowerShell wrapped Vite's stderr warnings
(`THREE.WebGLProgram ... X4122`) as a native-command error, but the script
reached the end of its work with no exception and every artifact present.

## Benchmarks

Low preset, 960×600 window (canvas 942×504), Intel UHD Graphics, 90 samples
after a 5-frame warm-up:

| Area | Median | p95 | Draw calls | Triangles |
|---|---:|---:|---:|---:|
| parkade | 16.8 ms | 25.3 ms | 355 | 352,626 |
| roam | 16.4 ms | 23.4 ms | 618 | 551,151 |

Both medians sit at the 60 fps frame budget (16.7 ms); the p95 stays under
25.3 ms on integrated graphics.

## FR-003 collision contract

`node artifacts/tokyo/solid-probe.cjs`:

- indexed solids **8,923 / 8,923** in their collision bucket;
- **8,644** answer as themselves, **279** are masked by a neighbour at the same
  point (depth contest), **0** no answer;
- registered prop footprints **1,163**, declared `collides` **214**, visual-only
  **949**; **214 / 214** declared colliders own an answering solid, 0 failing;
- `physicalCount === solidCount === indexed === 8,923`.

Full tables: `solid-probe.md` / `solid-probe.json`.

## Stitch

The 28-seam stitch is reported in `stitch-probe.md` / `stitch.json` and
summarised in `accepted-regression.md`: **4,340 / 4,340 rays covered, 0 voids,
0 sinks**, surface y −1.37 (harbour sheen) … 111.63. The four E11 seams added by
the nineteenth sector are `x@320 D11/E11`, `z@−320 E10/E11`, `z@0 E11/E12` and
`x@640 E11/F11`; all 155 rays each. The two empty-edge seams are interior floor
(−0.38 m), not road frontage. The `stitch-top.jpg` / `stitch-overview.jpg`
plates are unchanged because the acceptance changed no rendered content.
