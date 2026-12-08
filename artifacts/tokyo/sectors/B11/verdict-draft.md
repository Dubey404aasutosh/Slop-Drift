# B11 — verdict draft (Z06 batch)

Generated 2026-12-04T22:59:15.049Z · High 1280x720 · core, active

**CANDIDATE** — batch triage only; not an acceptance verdict.

| Gate | Result | Evidence |
|---|---|---|
| Structure | PASS | 294 stations, 0 obstacles, 0 in-corridor barriers, 0 wheel gaps, 0 height mismatches, 0 off-road, 0 open deck ends |
| Void | PASS | 289/289 covered, 0 voids, 0 sinks, y -0.38 … 99.65 |
| Placement | PASS | 9036 physical = 9036 solids, 1164 registered, 0 sector intrusions |
| FR-003 | PASS | 166 self, 5 masked, 0 no answer, 0 not indexed of 171 |
| Perf sanity | OK | plan-clay 553/505906 · overview 500/456638 · street 257/349134 |

## Stills

- `views/zone/plan-clay.jpg` — clay orthographic plan with sector bounds
- `views/zone/overview.jpg` — oblique night overview
- `views/zone/street.jpg` — eye-level road view (or edge view for a road-less backdrop)
- `views/zone/sheet.jpg` — three-panel contact sheet

Street pose: in-sector, road 7 s 1500 (55.8 m).

## Acceptance note

A candidate here is not accepted. Acceptance requires `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` and `solid-probe.cjs` at the same HEAD, visual review of the stills, a written `verdict.md`, then a regression `compare` and stitch. Z01 also anchors the accepted J07 baseline.
