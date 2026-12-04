# K08 — verdict draft (Z01 batch)

Generated 2026-12-04T10:45:50.323Z · High 1280x720 · tour, active

**CANDIDATE** — batch triage only; not an acceptance verdict.

| Gate | Result | Evidence |
|---|---|---|
| Structure | PASS | 179 stations, 0 obstacles, 0 in-corridor barriers, 0 wheel gaps, 0 height mismatches, 0 off-road, 0 open deck ends |
| Void | PASS | 289/289 covered, 0 voids, 0 sinks, y -0.38 … 107 |
| Placement | PASS | 9036 physical = 9036 solids, 1164 registered, 0 sector intrusions |
| FR-003 | PASS | 57 self, 0 masked, 0 no answer, 0 not indexed of 57 |
| Perf sanity | OK | plan-clay 277/274188 · overview 412/376998 · street 132/227796 |

## Stills

- `views/zone/plan-clay.jpg` — clay orthographic plan with sector bounds
- `views/zone/overview.jpg` — oblique night overview
- `views/zone/street.jpg` — eye-level road view (or edge view for a road-less backdrop)
- `views/zone/sheet.jpg` — three-panel contact sheet

Street pose: in-sector, road 6 s 11289 (89.9 m).

## Acceptance note

A candidate here is not accepted. Acceptance requires `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` and `solid-probe.cjs` at the same HEAD, visual review of the stills, a written `verdict.md`, then a regression `compare` and stitch. Z01 also anchors the accepted J07 baseline.
