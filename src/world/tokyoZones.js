// Tokyo: After Hours - ten acceptance zones.
//
// The runtime plan stays on the 320 m grid in tokyoSectors.js: 238 sector IDs,
// the same budgets and the same audit ownership. This module only groups the
// 204 sectors that were still open after J07 into ten contiguous acceptance
// batches, so one browser boot can audit a whole frontier instead of one
// sector at a time.
//
// The zone list is a frozen work plan, not a second source of truth for the
// map. A sector belongs to at most one zone; already-accepted sectors are
// deliberately absent except where a zone declares an `anchors` seam (Z01
// anchors on J07). Acceptance is still recorded per sector, and a zone only
// passes when every member has its own current survey, void, sightline and
// solid evidence.
//
// Pure module: no Three.js, no DOM, no filesystem.

const freezeZone = (id, name, rects, members, expected, anchors = []) => Object.freeze({
  id,
  name,
  rects: Object.freeze(rects.map((r) => Object.freeze(r))),
  members: Object.freeze(members),
  expected: Object.freeze(expected),
  anchors: Object.freeze(anchors),
});

export const TOKYO_ZONES = Object.freeze([
  freezeZone(
    'Z01',
    'Hairpin and expressway frontier',
    [[9, 6, 11, 9]],
    ['K07', 'L07', 'J08', 'K08', 'L08', 'J09', 'K09', 'L09', 'J10', 'K10', 'L10'],
    { members: 11, active: 7, water: 0, backdrop: 4 },
    ['J07'],
  ),
  freezeZone(
    'Z02',
    'Northwest backdrop belt',
    [[0, 0, 4, 5]],
    [
      'A01', 'B01', 'C01', 'D01', 'E01', 'A02', 'B02', 'C02', 'D02', 'E02',
      'A03', 'B03', 'C03', 'D03', 'E03', 'A04', 'B04', 'C04', 'D04', 'E04',
      'A05', 'B05', 'C05', 'D05', 'E05', 'A06', 'B06', 'C06', 'D06', 'E06',
    ],
    { members: 30, active: 7, water: 0, backdrop: 23 },
  ),
  freezeZone(
    'Z03',
    'North central active belt',
    [[5, 0, 8, 5]],
    [
      'F01', 'G01', 'H01', 'I01', 'F02', 'G02', 'H02', 'I02', 'F03', 'G03',
      'H03', 'I03', 'F04', 'G04', 'H04', 'I04', 'F05', 'G05', 'H05', 'I05',
      'F06', 'G06', 'H06', 'I06',
    ],
    { members: 24, active: 11, water: 0, backdrop: 13 },
  ),
  freezeZone(
    'Z04',
    'Northeast backdrop belt',
    [[9, 0, 11, 5]],
    [
      'J01', 'K01', 'L01', 'J02', 'K02', 'L02', 'J03', 'K03', 'L03',
      'J04', 'K04', 'L04', 'J05', 'K05', 'L05', 'J06', 'K06', 'L06',
    ],
    { members: 18, active: 4, water: 0, backdrop: 14 },
  ),
  freezeZone(
    'Z05',
    'East waterfront approach',
    [[12, 0, 13, 5]],
    [
      'M01', 'N01', 'M02', 'N02', 'M03', 'N03',
      'M04', 'N04', 'M05', 'N05', 'M06', 'N06',
    ],
    { members: 12, active: 7, water: 0, backdrop: 5 },
  ),
  freezeZone(
    'Z06',
    'West and southwest active ring',
    [[0, 6, 6, 7], [0, 8, 1, 11]],
    [
      'A07', 'B07', 'C07', 'D07', 'E07', 'F07', 'G07',
      'A08', 'B08', 'D08', 'E08', 'F08', 'G08',
      'A09', 'B09', 'A10', 'B10', 'A11', 'B11', 'A12', 'B12',
    ],
    { members: 21, active: 13, water: 0, backdrop: 8 },
  ),
  freezeZone(
    'Z07',
    'Southeast active belt',
    [[8, 9, 8, 11], [9, 10, 11, 16]],
    [
      'I10', 'I11', 'I12',
      'J11', 'K11', 'L11', 'J12', 'K12', 'L12',
      'J13', 'K13', 'L13', 'J14', 'K14', 'L14',
      'J15', 'K15', 'L15', 'J16', 'K16', 'L16', 'J17', 'K17', 'L17',
    ],
    { members: 24, active: 13, water: 0, backdrop: 11 },
  ),
  freezeZone(
    'Z08',
    'East water and backdrop belt',
    [[12, 6, 13, 16]],
    [
      'M07', 'N07', 'M08', 'N08', 'M09', 'N09', 'M10', 'N10', 'M11', 'N11',
      'M12', 'N12', 'M13', 'N13', 'M14', 'N14', 'M15', 'N15', 'M16', 'N16',
      'M17', 'N17',
    ],
    { members: 22, active: 1, water: 12, backdrop: 9 },
  ),
  freezeZone(
    'Z09',
    'Southwest backdrop belt',
    [[0, 12, 4, 16]],
    [
      'A13', 'B13', 'C13', 'D13', 'E13', 'A14', 'B14', 'C14', 'D14', 'E14',
      'A15', 'B15', 'C15', 'D15', 'E15', 'A16', 'B16', 'C16', 'D16', 'E16',
      'A17', 'B17', 'C17', 'D17', 'E17',
    ],
    { members: 25, active: 9, water: 0, backdrop: 16 },
  ),
  freezeZone(
    'Z10',
    'South central active belt',
    [[5, 12, 8, 16]],
    [
      'I13', 'F14', 'G14', 'H14', 'I14', 'F15', 'G15', 'H15', 'I15',
      'F16', 'G16', 'H16', 'I16', 'F17', 'G17', 'H17', 'I17',
    ],
    { members: 17, active: 12, water: 0, backdrop: 5 },
  ),
]);

export const ZONE_COUNT = TOKYO_ZONES.length;

export const ZONE_BY_ID = new Map(TOKYO_ZONES.map((zone) => [zone.id, zone]));

const ZONE_BY_SECTOR = new Map();
for (const zone of TOKYO_ZONES) {
  for (const id of zone.members) ZONE_BY_SECTOR.set(id, zone.id);
}

/** Zone id for a sector that is still open, or null for an accepted sector. */
export function zoneForSector(sectorId) {
  if (typeof sectorId !== 'string') return null;
  return ZONE_BY_SECTOR.get(sectorId.trim().toUpperCase()) || null;
}

/** Frozen member list for a zone id, or null. */
export function zoneMembers(zoneId) {
  return ZONE_BY_ID.get(zoneId)?.members || null;
}

/** The zone record for a sector, or null. */
export function zoneOfSector(sectorId) {
  const zoneId = zoneForSector(sectorId);
  return zoneId ? ZONE_BY_ID.get(zoneId) : null;
}

/**
 * Acceptance progress for one zone.
 *
 * `accepted` may be a Set, an array of sector ids, or a predicate. A zone is
 * complete only when every member is accepted. The returned `acceptedIds` is
 * ordered like the zone's member list, so verdict drafts stay deterministic.
 */
export function zoneProgress(zoneOrId, accepted) {
  const zone = typeof zoneOrId === 'string' ? ZONE_BY_ID.get(zoneOrId) : zoneOrId;
  if (!zone) return null;
  const isAccepted = accepted instanceof Set
    ? (id) => accepted.has(id)
    : typeof accepted === 'function'
      ? accepted
      : (id) => Array.isArray(accepted) && accepted.includes(id);
  const acceptedIds = zone.members.filter((id) => isAccepted(id));
  return {
    id: zone.id,
    name: zone.name,
    members: zone.members.length,
    accepted: acceptedIds.length,
    remaining: zone.members.length - acceptedIds.length,
    complete: acceptedIds.length === zone.members.length,
    acceptedIds,
  };
}
