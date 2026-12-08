import assert from 'node:assert/strict';
import * as T from 'three';
import { World } from '../src/world/World.js';
import { MAPS } from '../src/world/maps.js';
import { CityBatch } from '../src/render/tokyoKit.js';
import {
  SECTOR_COUNT,
  SECTOR_COLS,
  SECTOR_ROWS,
  SECTOR_ENVELOPE,
  boundsOf,
  buildSectorMap,
  parkadeFloorAt,
  sectorId,
  sectorIdAt,
  sectorIndexAt,
  sectorIndexFromId,
  sectorRange,
  sectorsForSolid,
  stratumAt,
} from '../src/world/tokyoSectors.js';

// ---------------------------------------------------------------- grid math
assert.equal(SECTOR_COLS * SECTOR_ROWS, SECTOR_COUNT);
assert.equal(SECTOR_COUNT, 238);
assert.equal(SECTOR_ENVELOPE.maxX - SECTOR_ENVELOPE.minX, 4480);
assert.equal(SECTOR_ENVELOPE.maxZ - SECTOR_ENVELOPE.minZ, 5440);
assert.equal(sectorId(0, 0), 'A01');
assert.equal(sectorId(13, 16), 'N17');
assert.equal(sectorId(-1, 0), null);
assert.equal(sectorId(14, 0), null);
for (let index = 0; index < SECTOR_COUNT; index += 1) {
  const bounds = boundsOf(index);
  assert.equal(sectorIndexFromId(bounds.id), index, 'id round trip ' + bounds.id);
  assert.ok(sectorIndexAt(bounds.cx, bounds.cz) === index, 'centre of ' + bounds.id);
  assert.equal(sectorIdAt(bounds.minX, bounds.minZ), bounds.id);
  assert.ok(sectorIdAt(bounds.maxX - 1e-3, bounds.maxZ - 1e-3) === bounds.id, 'inside far corner of ' + bounds.id);
}
// A point on a shared boundary belongs to the cell that starts there.
assert.equal(sectorIdAt(0, 0), 'D12');
assert.equal(sectorIdAt(-1e-6, -1e-6), 'C11');
assert.equal(sectorIdAt(320, 320), 'E13');

assert.deepEqual(stratumAt(-20), 'U2');
assert.deepEqual(stratumAt(-8), 'U2');
assert.deepEqual(stratumAt(-1.6), 'U1');
assert.deepEqual(stratumAt(0), 'S');
assert.deepEqual(stratumAt(8), 'S');
assert.deepEqual(stratumAt(8.1), 'E1');
assert.deepEqual(stratumAt(16.1), 'E2');
assert.equal(parkadeFloorAt(0 - 2 * 5.6), 0);
assert.equal(parkadeFloorAt(6 * 5.6), 8);

const range = sectorRange(-1, -1, 1, 1);
assert.deepEqual(range, { c0: 2, c1: 3, r0: 10, r1: 11, count: 4 });
const boxSectors = sectorsForSolid({ p: { x: 0, y: 0, z: 0 }, h: 4, box: { tx: 1, tz: 0, length: 2, width: 2 } });
assert.deepEqual(boxSectors, ['C11', 'D11', 'C12', 'D12']);
const roundSectors = sectorsForSolid({ p: { x: 0, y: 0, z: 0 }, r: 1, h: 4 });
assert.deepEqual(roundSectors, boxSectors);
assert.deepEqual(sectorsForSolid({ p: { x: 1e9, y: 0, z: 1e9 }, r: 1, h: 2 }), []);

// ------------------------------------------------------------ batch audit
{
  const group = new T.Group();
  const material = new T.MeshBasicMaterial();
  const batch = new CityBatch(group);
  batch.put('box', material, 0, 0, 0, 1, 1, 1);
  batch.put('box', material, -200, 0, -200, 1, 1, 1);
  batch.put('box', material, 99999, 0, 0, 1, 1, 1);
  batch.flush();
  const stats = batch.stats();
  assert.equal(stats.instances, 3);
  assert.equal(stats.bins, 3);
  assert.equal(stats.outside, 1);
  assert.equal(group.children.length, 3, 'one tile group per 180 m cell');
  for (const tile of group.children) {
    assert.equal(tile.isGroup, true);
    assert.equal(tile.children.length, 1);
    assert.equal(tile.children[0].isInstancedMesh, true);
    assert.ok(Array.isArray(tile.userData.sectors));
    assert.ok(tile.userData.sector === null || typeof tile.userData.sector === 'string');
  }
  assert.deepEqual(stats.sectors, [
    { sector: 'C11', instances: 1 },
    { sector: 'D12', instances: 1 },
  ]);
  assert.deepEqual(stats.outsideSamples, [{ x: 99999, y: 0, z: 0 }]);
  batch.dispose();
  material.dispose();
}

// -------------------------------------------------------------- manifest
const world = await new World(MAPS.tokyo.config).build();
const map = buildSectorMap(world);
assert.equal(map.sectors.length, SECTOR_COUNT);
assert.equal(map.validation.ok, true, JSON.stringify(map.validation.checks.filter((c) => !c.ok)));
const checkIds = new Set(map.validation.checks.map((check) => check.id));
for (const id of ['grid', 'unique-ids', 'roads-covered', 'road-length-coverage', 'out-of-envelope', 'sites-mapped',
  'anchors-mapped', 'parkade-zone', 'role-coverage', 'strata', 'budgets', 'routes', 'water-role']) {
  assert.ok(checkIds.has(id), 'missing validation ' + id);
}
assert.equal(new Set(map.sectors.map((sector) => sector.id)).size, SECTOR_COUNT);
assert.equal(map.summary.active, map.sectors.filter((sector) => sector.active).length);
assert.ok(map.summary.active >= 110 && map.summary.active <= 125, 'active sector count ' + map.summary.active);
assert.equal(map.summary.active + map.summary.water + map.summary.backdrop, SECTOR_COUNT);
assert.equal(map.summary.outOfBounds, 0);
assert.ok(Math.abs(map.summary.roadKilometres - 45.6) < 1, 'road kilometres ' + map.summary.roadKilometres);

// Every road has full station coverage, and the per-sector metres add up.
for (const road of map.network.roads) {
  assert.ok(road.length > 0 && road.sectors > 0, 'road ' + road.id + ' coverage');
}
const sectorMetres = map.sectors.reduce((sum, sector) => sum + sector.roadMetres, 0);
assert.ok(Math.abs(sectorMetres - map.network.totalLength3D) < 0.05, 'road metres ' + sectorMetres);
for (const sector of map.sectors.filter((entry) => entry.active)) {
  assert.ok(sector.roadMetres > 0, 'active sector ' + sector.id + ' has road metres');
  assert.ok(sector.roads.some((road) => road.metres > 0));
  assert.ok(sector.strata.length > 0, 'active sector ' + sector.id + ' has a stratum');
  assert.ok(sector.budget && Number.isFinite(sector.budget.draws) && sector.budget.draws > 0);
  for (const road of sector.roads) {
    for (const span of road.spans) {
      assert.ok(span[1] >= span[0], 'span order in ' + sector.id);
      const total = map.network.roads.find((entry) => entry.id === road.id).length;
      assert.ok(span[0] >= -1 && span[1] <= total + 1, 'span range in ' + sector.id);
    }
  }
}

// Landmarks land in the sectors the design brief expects.
const districtSector = (name) => {
  const found = map.sectors.find((sector) => sector.landmarks.some((landmark) => landmark.kind === 'district' && landmark.name === name));
  return found?.id;
};
assert.equal(districtSector('Shibuya Crossing'), 'C11');
assert.equal(districtSector('Minato Tower'), 'D09');
assert.equal(districtSector('Akihabara Electric Town'), 'G10');
assert.equal(districtSector('Shinjuku Backstreets'), 'B12');
assert.equal(districtSector('Tokyo Bay'), 'J12');
assert.equal(districtSector('Midnight Auto Meet'), 'F13');
assert.equal(districtSector('Midnight Expressway'), 'K07');

// Midnight Parkade is a two-cell, nine-deck zone.
const parkadeSectors = map.sectors.filter((sector) => sector.parkade);
assert.deepEqual(parkadeSectors.map((sector) => sector.id).sort(), ['C10', 'C11']);
for (const sector of parkadeSectors) {
  assert.equal(sector.parkadeFloors.length, 9);
  for (let floor = 0; floor < 9; floor += 1) assert.ok(sector.strata.includes('P' + floor), sector.id + ' floor ' + floor);
}
assert.ok(map.sectors.find((sector) => sector.id === 'C11').role === 'core');

// Named anchors: four stops, three drift zones, nine parkade floors, all mapped.
assert.equal(map.anchors.streetStops.length, 4);
assert.equal(map.anchors.driftZones.length, 3);
assert.equal(map.anchors.parkadeFloors.length, 9);
for (const anchor of [...map.anchors.streetStops, ...map.anchors.driftZones, ...map.anchors.landmarks, ...map.anchors.parkadeFloors]) {
  assert.ok(anchor.sector && sectorIndexFromId(anchor.sector) >= 0, 'unmapped anchor ' + JSON.stringify(anchor));
}
assert.equal(map.summary.activities, 4 + 3);

// Every route is continuous in sector space and its endpoints are mapped.
assert.equal(Object.keys(map.routes).length, 8);
for (const route of Object.values(map.routes)) {
  assert.ok(route.sectors.length >= 2, 'route ' + route.id + ' crosses sectors');
  assert.ok(route.startSector && route.finishSector, 'route ' + route.id + ' endpoints');
  for (const id of route.sectors) assert.ok(map.sectors[sectorIndexFromId(id)].active, route.id + ' crosses inactive ' + id);
}

// The generated workbook must match the live manifest, so the plan cannot drift
// from the code between runs.
const { readFile } = await import('node:fs/promises');
const shipped = JSON.parse(await readFile(new URL('../artifacts/tokyo/sector-map.json', import.meta.url)));
assert.equal(shipped.version, map.version);
assert.equal(shipped.summary.sectors, map.summary.sectors);
assert.equal(shipped.summary.active, map.summary.active);
assert.equal(shipped.validation.ok, true);
for (const sector of map.sectors) {
  const other = shipped.sectors[sector.index];
  assert.equal(other.id, sector.id);
  assert.equal(other.role, sector.role);
  assert.equal(other.roadMetres, sector.roadMetres);
}

console.log('Tokyo sector grid, 238-cell manifest, parkade zone, anchors, routes and batch audit passed.');
