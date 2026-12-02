// Executable coverage for the Tokyo street-furniture placement contract.
//
// Runs in plain Node: src/world/tokyoPlacement.js is deliberately renderer-free
// and the road set comes from the same World the game builds. The renderer half
// of the contract (solid indexing) is asserted through the registry population,
// which is the part expressible without a canvas.
import assert from 'node:assert/strict';
import { World } from '../src/world/World.js';
import { MAPS } from '../src/world/maps.js';
import {
  auditRoadIntrusions,
  createPlacementRegistry,
  registerProp,
} from '../src/world/tokyoPlacement.js';

const w = await new World(MAPS.tokyo.config).build();
const roads = w.roads;
const main = roads[0];
const centre = main.frameAt(500, {});
const intruder = {
  x: centre.x,
  z: centre.z,
  radius: 0.2,
  height: 3,
  category: 'test-intruder',
  baseY: centre.y,
};

// A prop standing in the carriageway is reported, against that road, once.
{
  const reg = createPlacementRegistry();
  registerProp(reg, intruder);
  const records = auditRoadIntrusions(reg, roads, { margin: 0 });
  assert.ok(records.length >= 1, 'centre prop must be flagged');
  assert.equal(records[0].entryIndex, 0);
  assert.ok(records.some((r) => r.roadId === main.id), 'main circuit must be named');
  assert.ok(records.every((r) => r.category === 'test-intruder'));
  // One record per (entry, road), however many probes hit it.
  assert.equal(new Set(records.map((r) => r.roadId)).size, records.length);
}

// A prop beyond halfWidth + margin at margin 0 is clear; the same prop is
// caught when the margin reaches it. This is the margin contract the guards
// rely on when they pass 0 at a kerb line.
{
  const f = main.frameAt(500, {});
  const off = f.halfWidth + 6;
  const reg = createPlacementRegistry();
  registerProp(reg, {
    x: f.x + f.rx * off,
    z: f.z + f.rz * off,
    radius: 0.2,
    height: 3,
    category: 'kerb-prop',
    baseY: f.y,
  });
  const strict = auditRoadIntrusions(reg, roads, { margin: 0 });
  assert.equal(strict.filter((r) => r.roadId === main.id).length, 0, 'kerb prop must not be flagged at margin 0');
  const wide = auditRoadIntrusions(reg, roads, { margin: 7 });
  assert.ok(wide.some((r) => r.roadId === main.id), 'margin must widen the test');
}

// Height band: a prop based well above the road surface cannot intrude.
{
  const reg = createPlacementRegistry();
  registerProp(reg, { ...intruder, baseY: centre.y + 40, category: 'high-prop' });
  assert.equal(auditRoadIntrusions(reg, roads, { margin: 0 }).length, 0, 'prop above the band must not be flagged');
}

// An injected intruder is caught and then cleared when it is removed.
{
  const reg = createPlacementRegistry();
  registerProp(reg, { ...intruder, category: 'clearable' });
  assert.ok(auditRoadIntrusions(reg, roads, { margin: 0 }).length >= 1, 'intruder must be caught');
  reg.entries.pop();
  assert.equal(auditRoadIntrusions(reg, roads, { margin: 0 }).length, 0, 'intruder must clear');
}

// physical:false is audit-exempt, so a reported entry index can only refer to a
// physical entry. That is the registry-side half of the solid contract.
{
  const reg = createPlacementRegistry();
  registerProp(reg, { ...intruder, category: 'decorative', physical: false });
  registerProp(reg, { ...intruder, category: 'physical' });
  const records = auditRoadIntrusions(reg, roads, { margin: 0 });
  assert.ok(records.length >= 1);
  assert.ok(records.every((r) => r.entryIndex === 1), 'decorative entry must be skipped');
  assert.equal(reg.entries.filter((e) => e.physical !== false).length, 1);
}

// Multi-road exception: corner props belong to the junction of two roads, so
// the audit must skip every named road and still flag any road not named.
{
  let multi = null;
  for (let s = 100; s < main.length && !multi; s += 25) {
    const f = main.frameAt(s, {});
    const probe = createPlacementRegistry();
    registerProp(probe, { x: f.x, z: f.z, radius: 0.2, height: 3, category: 'junction-probe', baseY: f.y });
    const ids = [...new Set(auditRoadIntrusions(probe, roads, { margin: 0 }).map((r) => r.roadId))];
    if (ids.length > 1) multi = { f, ids };
  }
  assert.ok(multi, 'a junction where two carriageways overlap must exist');

  const reg = createPlacementRegistry();
  registerProp(reg, { x: multi.f.x, z: multi.f.z, radius: 0.2, height: 3, category: 'corner', baseY: multi.f.y, exceptRoadIds: multi.ids });
  assert.equal(auditRoadIntrusions(reg, roads, { margin: 0 }).length, 0, 'every named road must be excepted');

  const partial = createPlacementRegistry();
  registerProp(partial, { x: multi.f.x, z: multi.f.z, radius: 0.2, height: 3, category: 'corner', baseY: multi.f.y, exceptRoadIds: multi.ids.slice(0, -1) });
  assert.ok(
    auditRoadIntrusions(partial, roads, { margin: 0 }).some((r) => r.roadId === multi.ids[multi.ids.length - 1]),
    'a road dropped from the set must be flagged again',
  );

  const single = createPlacementRegistry();
  const normalized = registerProp(single, { ...intruder, exceptRoadId: main.id });
  assert.deepEqual(normalized.exceptRoadIds, [main.id], 'single exception must normalise into the list');
  assert.equal(normalized.exceptRoadId, main.id);
  assert.equal(normalized.collides, false, 'collision must be opt-in, never implied by a footprint');
  assert.equal(registerProp(single, { ...intruder, collides: true }).collides, true, 'collides must survive normalisation');
}

// Malformed input fails closed rather than registering a bogus footprint.
{
  const reg = createPlacementRegistry();
  assert.throws(() => registerProp(reg, { x: 0, z: 0, radius: 0, height: 1 }), TypeError);
  assert.throws(() => registerProp(reg, { x: 0, z: 0, radius: 1, height: -1 }), TypeError);
  assert.throws(() => registerProp(reg, { z: 0, radius: 1, height: 1 }), TypeError);
  assert.throws(() => auditRoadIntrusions({}, roads), TypeError);
  assert.equal(reg.entries.length, 0);
}

console.log('Tokyo placement registry, margin contract, height band and fail-closed validation passed.');
