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
