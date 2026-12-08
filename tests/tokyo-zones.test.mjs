import assert from 'node:assert/strict';
import {
  TOKYO_ZONES,
  ZONE_COUNT,
  ZONE_BY_ID,
  zoneForSector,
  zoneOfSector,
  zoneMembers,
  zoneProgress,
} from '../src/world/tokyoZones.js';

// The 34 sectors accepted when the ten-zone plan was frozen (historical). They
// must not be members of any zone; J07 is only an anchor for the Z01 pilot.
// Z01's 11 members stay in the zone layer after acceptance so the batch record
// remains reproducible; acceptance is tracked by the baseline and verdicts.
const ACCEPTED_AT_PLAN = new Set([
  'C08', 'C09', 'C10', 'C11', 'C12', 'D09', 'D10', 'D11', 'D12', 'E09', 'E10', 'E11', 'E12',
  'F09', 'F10', 'F11', 'F12', 'F13', 'G09', 'G10', 'G11', 'G12', 'G13', 'H07', 'H08', 'H09',
  'H10', 'H11', 'H12', 'H13', 'I07', 'I08', 'I09', 'J07',
]);

const COLUMNS = 'ABCDEFGHIJKLMN';
const ROWS = 17;
const parse = (id) => {
  const col = COLUMNS.indexOf(id[0]);
  const row = Number(id.slice(1)) - 1;
  assert.ok(col >= 0 && row >= 0 && row < ROWS, 'valid sector id: ' + id);
  return { col, row };
};

assert.equal(ZONE_COUNT, 10, 'ten acceptance zones');
assert.equal(TOKYO_ZONES.length, 10);
assert.deepEqual(TOKYO_ZONES.map((zone) => zone.id), TOKYO_ZONES.map((_, i) => 'Z' + String(i + 1).padStart(2, '0')));

const seen = new Set();
const totals = { members: 0, active: 0, water: 0, backdrop: 0 };
for (const zone of TOKYO_ZONES) {
  assert.ok(zone.name.length > 0, zone.id + ' has a name');
  assert.equal(ZONE_BY_ID.get(zone.id), zone, zone.id + ' lookup');
  assert.ok(zone.members.length > 0, zone.id + ' has members');
  assert.equal(zone.expected.members, zone.members.length, zone.id + ' expected member count');
  assert.equal(
    zone.expected.active + zone.expected.water + zone.expected.backdrop,
    zone.members.length,
    zone.id + ' expected roles sum to members',
  );
  totals.members += zone.expected.members;
  totals.active += zone.expected.active;
  totals.water += zone.expected.water;
  totals.backdrop += zone.expected.backdrop;

  for (const id of zone.members) {
    assert.ok(!seen.has(id), 'sector appears in one zone only: ' + id);
    seen.add(id);
    assert.ok(!ACCEPTED_AT_PLAN.has(id), 'accepted sector is not a member: ' + id);
    const { col, row } = parse(id);
    assert.ok(
      zone.rects.some(([c0, r0, c1, r1]) => col >= c0 && col <= c1 && row >= r0 && row <= r1),
      zone.id + ' member ' + id + ' lies in a declared rectangle',
    );
    assert.equal(zoneForSector(id), zone.id, zone.id + ' sector lookup');
    assert.equal(zoneOfSector(id), zone, zone.id + ' sector record');
    assert.equal(zoneForSector(id.toLowerCase()), zone.id, 'case-insensitive lookup');
  }

  // Contiguity: each zone must be one 4-neighbour component, so the pilot can
  // drive between members without crossing an unassigned sector.
  const cells = new Set(zone.members);
  const queue = [zone.members[0]];
  const visited = new Set(queue);
  while (queue.length) {
    const { col, row } = parse(queue.shift());
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = col + dc;
      const r = row + dr;
      if (c < 0 || c >= COLUMNS.length || r < 0 || r >= ROWS) continue;
      const id = COLUMNS[c] + String(r + 1).padStart(2, '0');
      if (!cells.has(id) || visited.has(id)) continue;
      visited.add(id);
      queue.push(id);
    }
  }
  assert.equal(visited.size, zone.members.length, zone.id + ' is contiguous');
}

assert.equal(totals.members, 204, 'all open sectors grouped');
assert.equal(totals.active, 84, 'open active sectors grouped');
assert.equal(totals.water, 12, 'open water sectors grouped');
assert.equal(totals.backdrop, 108, 'open backdrop sectors grouped');
assert.equal(seen.size, 204);

// Every one of the 238 grid cells is either accepted or in exactly one zone.
let covered = 0;
for (let row = 0; row < ROWS; row += 1) {
  for (const letter of COLUMNS) {
    const id = letter + String(row + 1).padStart(2, '0');
    if (ACCEPTED_AT_PLAN.has(id)) {
      assert.equal(zoneForSector(id), null, 'accepted sector has no zone: ' + id);
    } else {
      assert.ok(zoneForSector(id), 'open sector has a zone: ' + id);
      covered += 1;
    }
  }
}
assert.equal(covered, 204);
assert.equal(covered + ACCEPTED_AT_PLAN.size, 238);

// Z01 is the approved pilot: it anchors the accepted J07 and keeps the small
// frontier batch that the first 3-4 hour block will audit.
const pilot = ZONE_BY_ID.get('Z01');
assert.deepEqual(pilot.anchors, ['J07']);
assert.ok(!pilot.members.includes('J07'));
assert.deepEqual(zoneMembers('Z01'), pilot.members);
assert.equal(zoneMembers('nope'), null);

const partial = zoneProgress('Z01', new Set(['K07', 'J08']));
assert.equal(partial.members, 11);
assert.equal(partial.accepted, 2);
assert.equal(partial.remaining, 9);
assert.equal(partial.complete, false);
assert.deepEqual(partial.acceptedIds, ['K07', 'J08']);

const complete = zoneProgress('Z01', new Set(pilot.members));
assert.equal(complete.accepted, 11);
assert.equal(complete.remaining, 0);
assert.equal(complete.complete, true);

const predicate = zoneProgress('Z01', (id) => id.endsWith('7'));
assert.equal(predicate.accepted, 2, 'predicate form: K07 and L07 only');
assert.equal(zoneProgress('nope', new Set()), null);

console.log('Tokyo ten acceptance zones: 238 cells, 34 accepted at plan freeze, 204 grouped across 10 contiguous batches passed.');
