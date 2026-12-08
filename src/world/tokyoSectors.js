// Tokyo: After Hours — sector grid, coverage rules and manifest generator.
//
// Pure module: no Three.js, no DOM. It is the single source of truth for the
// 320 m plan grid used by the renderer, the build tool and the Node tests.
//
// Grid:
//   col = floor((x + 960) / 320)     0..13  -> A..N
//   row = floor((z + 3520) / 320)    0..16  -> 01..17
//   id  = letter(col) + (row + 1).padStart(2, '0')
//
// The envelope is x -960..3520, z -3520..1920. Every road sample, named
// anchor, solid and generated instance is expected to land inside it.
import { FLOOR_NAMES, FLOOR_RISE } from './Tokyo.js';
import {
  DRIFT_SECTOR_ANCHORS,
  LANDMARK_ANCHORS,
  PARKADE_FLOOR_ANCHORS,
  STREET_STOP_ANCHORS,
} from './tokyoAnchors.js';

export const SECTOR_SIZE = 320;
export const SECTOR_ORIGIN_X = -960;
export const SECTOR_ORIGIN_Z = -3520;
export const SECTOR_COLS = 14;
export const SECTOR_ROWS = 17;
export const SECTOR_COUNT = SECTOR_COLS * SECTOR_ROWS;
export const SECTOR_LETTERS = 'ABCDEFGHIJKLMN';

export const SECTOR_ENVELOPE = Object.freeze({
  minX: SECTOR_ORIGIN_X,
  minZ: SECTOR_ORIGIN_Z,
  maxX: SECTOR_ORIGIN_X + SECTOR_COLS * SECTOR_SIZE,
  maxZ: SECTOR_ORIGIN_Z + SECTOR_ROWS * SECTOR_SIZE,
});

export const SECTOR_GRID = Object.freeze({
  size: SECTOR_SIZE,
  originX: SECTOR_ORIGIN_X,
  originZ: SECTOR_ORIGIN_Z,
  cols: SECTOR_COLS,
  rows: SECTOR_ROWS,
  count: SECTOR_COUNT,
  envelope: SECTOR_ENVELOPE,
});

// Vertical bands used to isolate decks. A sector is a plan cell, not a single
// floor: flyovers, tunnels and the nine parkade decks are separate strata.
export const STRATA = Object.freeze({
  U2: Object.freeze({ label: 'Deep underground', minY: -Infinity, maxY: -8 }),
  U1: Object.freeze({ label: 'Tunnel and underpass', minY: -8, maxY: -1.5 }),
  S: Object.freeze({ label: 'Street level', minY: -1.5, maxY: 8 }),
  E1: Object.freeze({ label: 'Low flyover', minY: 8, maxY: 16 }),
  E2: Object.freeze({ label: 'Expressway deck', minY: 16, maxY: Infinity }),
  ...Object.fromEntries(FLOOR_NAMES.map((label, floor) => [
    'P' + floor,
    Object.freeze({ label: 'Parkade ' + label, floor, minY: (floor - 2) * FLOOR_RISE - 2.8, maxY: (floor - 2) * FLOOR_RISE + 2.8 }),
  ])),
});

export const STRATA_ORDER = Object.freeze([
  'U2', 'U1', 'S', 'E1', 'E2',
  ...FLOOR_NAMES.map((_, floor) => 'P' + floor),
]);

// Initial per-sector ceilings. Phase 1 measures the real numbers; these keep
// the work comparable until then. `l1`/`l2` are the merged-ring draw caps.
export const SECTOR_BUDGETS = Object.freeze({
  core: Object.freeze({ draws: 24, tris: 60000, l1Draws: 6, l2Draws: 2 }),
  parkade: Object.freeze({ draws: 14, tris: 30000, l1Draws: 4, l2Draws: 0 }),
  highway: Object.freeze({ draws: 12, tris: 55000, l1Draws: 4, l2Draws: 1 }),
  port: Object.freeze({ draws: 14, tris: 40000, l1Draws: 5, l2Draws: 1 }),
  tour: Object.freeze({ draws: 10, tris: 35000, l1Draws: 3, l2Draws: 1 }),
  link: Object.freeze({ draws: 10, tris: 30000, l1Draws: 3, l2Draws: 1 }),
  water: Object.freeze({ draws: 2, tris: 2000, l1Draws: 1, l2Draws: 1 }),
  backdrop: Object.freeze({ draws: 4, tris: 6000, l1Draws: 1, l2Draws: 1 }),
});

export const PARKADE_FLOOR_BUDGET = Object.freeze({ draws: 14, tris: 30000, l1Draws: 4, l2Draws: 0 });

const CORE_DISTRICT_ZONES = Object.freeze([
  Object.freeze({ id: 'minato', c0: 2, c1: 4, r0: 7, r1: 9 }),
  Object.freeze({ id: 'shibuya', c0: 0, c1: 3, r0: 9, r1: 12 }),
  Object.freeze({ id: 'akihabara', c0: 5, c1: 7, r0: 8, r1: 10 }),
  Object.freeze({ id: 'bay', c0: 7, c1: 11, r0: 11, r1: 14 }),
  Object.freeze({ id: 'meet', c0: 4, c1: 6, r0: 12, r1: 12 }),
  Object.freeze({ id: 'downtown', c0: 4, c1: 7, r0: 10, r1: 11 }),
]);

const round = (value, digits = 2) => {
  if (!Number.isFinite(value)) return null;
  const scale = 10 ** digits;
  return Math.round(value * scale) / scale;
};

/* ------------------------------------------------------------------ grid */

export function sectorIndex(col, row) {
  if (!Number.isInteger(col) || !Number.isInteger(row)) return -1;
  if (col < 0 || col >= SECTOR_COLS || row < 0 || row >= SECTOR_ROWS) return -1;
  return row * SECTOR_COLS + col;
}

export function sectorId(col, row) {
  return sectorIdFromIndex(sectorIndex(col, row));
}

export function sectorIdFromIndex(index) {
  if (!Number.isInteger(index) || index < 0 || index >= SECTOR_COUNT) return null;
  const col = index % SECTOR_COLS;
  const row = Math.floor(index / SECTOR_COLS);
  return SECTOR_LETTERS[col] + String(row + 1).padStart(2, '0');
}

export function sectorIndexFromId(id) {
  if (typeof id !== 'string') return -1;
  const value = id.trim().toUpperCase();
  if (value.length !== 3) return -1;
  const col = SECTOR_LETTERS.indexOf(value[0]);
  const row = Number(value.slice(1)) - 1;
  return sectorIndex(col, row);
}

export function parseSectorId(id) {
  const index = sectorIndexFromId(id);
  if (index < 0) return null;
  return { index, col: index % SECTOR_COLS, row: Math.floor(index / SECTOR_COLS), id: sectorIdFromIndex(index) };
}

export function sectorIndexAt(x, z) {
  if (!Number.isFinite(x) || !Number.isFinite(z)) return -1;
  const col = Math.floor((x - SECTOR_ORIGIN_X) / SECTOR_SIZE);
  const row = Math.floor((z - SECTOR_ORIGIN_Z) / SECTOR_SIZE);
  return sectorIndex(col, row);
}

export function sectorIdAt(x, z) {
  return sectorIdFromIndex(sectorIndexAt(x, z));
}

export function boundsFromIndex(index) {
  if (!Number.isInteger(index) || index < 0 || index >= SECTOR_COUNT) return null;
  const col = index % SECTOR_COLS;
  const row = Math.floor(index / SECTOR_COLS);
  const minX = SECTOR_ORIGIN_X + col * SECTOR_SIZE;
  const minZ = SECTOR_ORIGIN_Z + row * SECTOR_SIZE;
  return {
    index, col, row, id: sectorIdFromIndex(index),
    minX, minZ, maxX: minX + SECTOR_SIZE, maxZ: minZ + SECTOR_SIZE,
    cx: minX + SECTOR_SIZE / 2, cz: minZ + SECTOR_SIZE / 2,
  };
}

export function boundsOf(idOrIndex) {
  const index = typeof idOrIndex === 'number' ? idOrIndex : sectorIndexFromId(idOrIndex);
  return boundsFromIndex(index);
}

/** 0 inside the cell, otherwise metres from the point to the cell's AABB. */
export function sectorDistance(idOrIndex, x, z) {
  const bounds = boundsOf(idOrIndex);
  if (!bounds) return Infinity;
  const dx = x < bounds.minX ? bounds.minX - x : x > bounds.maxX ? x - bounds.maxX : 0;
  const dz = z < bounds.minZ ? bounds.minZ - z : z > bounds.maxZ ? z - bounds.maxZ : 0;
  return Math.hypot(dx, dz);
}

/** Inclusive col/row range touched by an AABB. A box on a boundary touches both cells. */
export function sectorRange(minX, minZ, maxX, maxZ) {
  const c0 = Math.max(0, Math.floor((Math.min(minX, maxX) - SECTOR_ORIGIN_X) / SECTOR_SIZE));
  const c1 = Math.min(SECTOR_COLS - 1, Math.floor((Math.max(minX, maxX) - SECTOR_ORIGIN_X) / SECTOR_SIZE));
  const r0 = Math.max(0, Math.floor((Math.min(minZ, maxZ) - SECTOR_ORIGIN_Z) / SECTOR_SIZE));
  const r1 = Math.min(SECTOR_ROWS - 1, Math.floor((Math.max(minZ, maxZ) - SECTOR_ORIGIN_Z) / SECTOR_SIZE));
  if (c1 < c0 || r1 < r0) return null;
  return { c0, c1, r0, r1, count: (c1 - c0 + 1) * (r1 - r0 + 1) };
}

/** Sector ids whose AABB is touched by a collision solid. */
export function sectorsForSolid(item) {
  if (!item?.p || !Number.isFinite(item.p.x) || !Number.isFinite(item.p.z)) return [];
  let ex = 0, ez = 0;
  if (item.box) {
    const tx = Number.isFinite(item.box.tx) ? item.box.tx : 1;
    const tz = Number.isFinite(item.box.tz) ? item.box.tz : 0;
    const length = Number.isFinite(item.box.length) ? item.box.length : 0;
    const width = Number.isFinite(item.box.width) ? item.box.width : 0;
    ex = Math.abs(tx) * length + Math.abs(tz) * width;
    ez = Math.abs(tz) * length + Math.abs(tx) * width;
  } else if (Number.isFinite(item.r)) {
    ex = ez = item.r;
  }
  const range = sectorRange(item.p.x - ex, item.p.z - ez, item.p.x + ex, item.p.z + ez);
  if (!range) return [];
  const ids = [];
  for (let row = range.r0; row <= range.r1; row += 1) {
    for (let col = range.c0; col <= range.c1; col += 1) ids.push(sectorId(col, row));
  }
  return ids;
}

export function stratumAt(y) {
  if (!Number.isFinite(y)) return null;
  if (y <= -8) return 'U2';
  if (y <= -1.5) return 'U1';
  if (y <= 8) return 'S';
  if (y <= 16) return 'E1';
  return 'E2';
}

export function parkadeFloorAt(y) {
  if (!Number.isFinite(y)) return null;
  return Math.max(0, Math.min(FLOOR_NAMES.length - 1, Math.round(y / FLOOR_RISE) + 2));
}

export function parkadeStratumAt(y) {
  const floor = parkadeFloorAt(y);
  return floor === null ? null : 'P' + floor;
}

/* ------------------------------------------------------- water reference */

// Mirrors TokyoCity.bayContour()/inBasin(): the basin follows the Bay Run
// centreline, and the open water east of the elevated shore span has no road.
function buildBayPolygon(world, step = 12) {
  const road = world?.roads?.[3];
  if (!road) return null;
  const pts = [];
  const frame = {};
  for (let s = 0; s < road.length; s += step) {
    road.frameAt(s, frame);
    pts.push([frame.x, frame.z]);
  }
  if (pts.length < 3) return null;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const [x, z] of pts) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  return { pts, minX, maxX, minZ, maxZ };
}

function pointInPolygon(poly, x, z) {
  if (x < poly.minX || x > poly.maxX || z < poly.minZ || z > poly.maxZ) return false;
  const pts = poly.pts;
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i, i += 1) {
    const [xi, zi] = pts[i];
    const [xj, zj] = pts[j];
    if (((zi > z) !== (zj > z)) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function makeWaterTest(world, options = {}) {
  const poly = buildBayPolygon(world, options.bayStep ?? 12);
  const openBay = options.openBay !== false;
  return (x, z) => {
    if (openBay && x > 2830 && z > -460 && z < 1660) return true;
    return poly ? pointInPolygon(poly, x, z) : false;
  };
}

/* -------------------------------------------------------------- manifest */

function frameAnchor(world, roadId, station) {
  const road = world?.roads?.[roadId];
  if (!road) return null;
  const frame = road.frameAt(station, {});
  return { x: frame.x, y: frame.y, z: frame.z, sector: sectorIdAt(frame.x, frame.z) };
}

function districtFor(record) {
  if (record.role === 'water') return 'water';
  if (record.role === 'backdrop') return 'backdrop';
  if (record.role === 'parkade') return 'parkade';
  if (record.role === 'port') return 'bay';
  if (record.role === 'core') {
    for (const zone of CORE_DISTRICT_ZONES) {
      if (record.col >= zone.c0 && record.col <= zone.c1 && record.row >= zone.r0 && record.row <= zone.r1) return zone.id;
    }
    return 'downtown';
  }
  if (record.role === 'highway') return 'expressway';
  if (record.role === 'tour') return 'tour';
  return 'link';
}

function priorityFor(record) {
  if (record.role === 'water' || record.role === 'backdrop') return 'P3';
  if (record.role === 'core' || record.role === 'parkade') return 'P0';
  if (record.role === 'port') return 'P1';
  if (record.landmarks.length || record.activities.length) return 'P1';
  return 'P2';
}

export function buildSectorMap(world, options = {}) {
  if (!world?.roads?.length) throw new Error('tokyoSectors: buildSectorMap needs a built Tokyo world');
  const sampleStep = Math.max(4, Number(options.sampleStep) || 8);
  const waterAt = makeWaterTest(world, options);
  const sectors = [];

  for (let index = 0; index < SECTOR_COUNT; index += 1) {
    const bounds = boundsFromIndex(index);
    sectors.push({
      index,
      id: bounds.id,
      col: bounds.col,
      row: bounds.row,
      role: 'backdrop',
      district: 'backdrop',
      priority: 'P3',
      active: false,
      water: false,
      parkade: false,
      bounds: { minX: bounds.minX, minZ: bounds.minZ, maxX: bounds.maxX, maxZ: bounds.maxZ },
      center: { x: bounds.cx, z: bounds.cz },
      roads: [],
      roadMetres: 0,
      strata: [],
      routes: [],
      landmarks: [],
      activities: [],
      parkadeFloors: [],
      budget: null,
      status: 'raw',
      _roadMap: new Map(),
      _strata: new Set(),
    });
  }

  const outOfBounds = [];
  const roadTotals = new Map();
  const roadSectorCounts = new Map();
  let roadSamples = 0;

  for (const road of world.roads) {
    let total = 0;
    for (let i = 0; i < road.segments; i += 1) {
      const j = (i + 1) % road.count;
      const ax = road.px[i], ay = road.py[i], az = road.pz[i];
      const bx = road.px[j], by = road.py[j], bz = road.pz[j];
      const dx = bx - ax, dy = by - ay, dz = bz - az;
      const length = Math.hypot(dx, dy, dz);
      if (!(length > 0)) continue;
      const count = Math.max(1, Math.ceil(length / sampleStep));
      const piece = length / count;
      for (let k = 0; k < count; k += 1) {
        const t = (k + 0.5) / count;
        const x = ax + dx * t;
        const y = ay + dy * t;
        const z = az + dz * t;
        // Road.frameAt() parameterises stations as (index + u) * spacing.
        const roadStation = (i + t) * road.spacing;
        const sectorIndexValue = sectorIndexAt(x, z);
        if (sectorIndexValue < 0) {
          if (outOfBounds.length < 32) outOfBounds.push({ road: road.id, station: round(roadStation, 2), x: round(x, 2), z: round(z, 2) });
          continue;
        }
        const record = sectors[sectorIndexValue];
        let entry = record._roadMap.get(road.id);
        if (!entry) {
          entry = { id: road.id, name: road.name, metres: 0, spans: [], yMin: Infinity, yMax: -Infinity };
          record._roadMap.set(road.id, entry);
          record.roads.push(entry);
        }
        entry.metres += piece;
        const lastSpan = entry.spans[entry.spans.length - 1];
        if (lastSpan && roadStation - lastSpan[1] <= sampleStep * 1.5) lastSpan[1] = roadStation;
        else entry.spans.push([roadStation, roadStation]);
        if (y < entry.yMin) entry.yMin = y;
        if (y > entry.yMax) entry.yMax = y;
        record.roadMetres += piece;
        record._strata.add(stratumAt(y));
        roadSamples += 1;
      }
      total += length;
    }
    roadTotals.set(road.id, total);
    roadSectorCounts.set(road.id, sectors.filter((record) => record._roadMap.has(road.id)).length);
  }

  for (const record of sectors) record.water = waterAt(record.center.x, record.center.z);

  const parkadeSectors = [];
  const parkade = world.parkade;
  if (parkade && Number.isFinite(parkade.cx) && Number.isFinite(parkade.cz)) {
    const ax = parkade.ax || 1, az = parkade.az || 0;
    const bx = parkade.bx || 0, bz = parkade.bz || 1;
    // The code treats the footprint as a 67 x 41 m ellipse in these axes.
    const ex = Math.hypot(67 * ax, 41 * bx);
    const ez = Math.hypot(67 * az, 41 * bz);
    const range = sectorRange(parkade.cx - ex, parkade.cz - ez, parkade.cx + ex, parkade.cz + ez);
    if (range) {
      for (let row = range.r0; row <= range.r1; row += 1) {
        for (let col = range.c0; col <= range.c1; col += 1) parkadeSectors.push(sectorId(col, row));
      }
    }
  }

  const anchorReport = { streetStops: [], driftZones: [], landmarks: [], parkadeFloors: [] };
  const missingAnchors = [];

  const addLandmark = (sectorIdValue, landmark) => {
    if (!sectorIdValue) {
      missingAnchors.push(landmark);
      return;
    }
    const record = sectors[sectorIndexFromId(sectorIdValue)];
    if (!record) {
      missingAnchors.push(landmark);
      return;
    }
    record.landmarks.push(landmark);
  };

  for (const site of world.tokyoSites || []) {
    const sectorIdValue = sectorIdAt(site.x, site.z);
    addLandmark(sectorIdValue, {
      kind: 'district',
      name: site.name,
      road: site.id,
      station: round(site.s, 1),
    });
  }

  if (world.tower) {
    addLandmark(sectorIdAt(world.tower.x, world.tower.z), { kind: 'tower', name: 'Tokyo Tower' });
  }

  if (parkade) {
    addLandmark(sectorIdAt(parkade.cx, parkade.cz), { kind: 'parkade', name: 'Midnight Parkade' });
    if (parkade.gate) addLandmark(sectorIdAt(parkade.gate.x, parkade.gate.z), { kind: 'parkade-entrance', name: 'Parkade entrance' });
  }

  for (const anchor of LANDMARK_ANCHORS) {
    const frame = frameAnchor(world, anchor.road, anchor.station);
    const entry = { ...anchor, x: round(frame?.x, 2), z: round(frame?.z, 2), sector: frame?.sector ?? null };
    anchorReport.landmarks.push(entry);
    addLandmark(entry.sector, { kind: entry.kind, name: entry.name, road: entry.road, station: round(entry.station, 1) });
  }

  for (const anchor of STREET_STOP_ANCHORS) {
    const frame = frameAnchor(world, anchor.road, anchor.station);
    const entry = { ...anchor, sector: frame?.sector ?? null };
    anchorReport.streetStops.push(entry);
    if (!entry.sector) {
      missingAnchors.push(entry);
      continue;
    }
    sectors[sectorIndexFromId(entry.sector)].activities.push({
      kind: 'street-stop',
      name: entry.name,
      road: entry.road,
      station: entry.station,
    });
  }

  for (const anchor of DRIFT_SECTOR_ANCHORS) {
    const road = world.roads[anchor.road];
    if (!road) {
      missingAnchors.push(anchor);
      continue;
    }
    let station = anchor.from;
    let curvature = 0;
    const frame = {};
    for (let s = anchor.from; s < anchor.to; s += 4) {
      road.frameAt(s, frame);
      const bend = Math.abs(frame.curvature);
      if (bend > curvature) {
        curvature = bend;
        station = s;
      }
    }
    road.frameAt(station, frame);
    const entry = { ...anchor, station, sector: sectorIdAt(frame.x, frame.z) };
    anchorReport.driftZones.push(entry);
    if (!entry.sector) {
      missingAnchors.push(entry);
      continue;
    }
    sectors[sectorIndexFromId(entry.sector)].activities.push({
      kind: 'drift-zone',
      name: entry.name,
      road: entry.road,
      station,
    });
  }

  for (const anchor of PARKADE_FLOOR_ANCHORS) {
    const frame = frameAnchor(world, anchor.road, anchor.station);
    const entry = { ...anchor, sector: frame?.sector ?? null };
    anchorReport.parkadeFloors.push(entry);
    addLandmark(entry.sector, { kind: 'parkade-floor', name: entry.name, floor: entry.floor, y: round(entry.y, 2) });
  }

  for (const sectorIdValue of parkadeSectors) {
    const record = sectors[sectorIndexFromId(sectorIdValue)];
    if (!record) continue;
    record.parkade = true;
    record.parkadeFloors = FLOOR_NAMES.map((label, floor) => ({
      floor,
      label,
      y: round((floor - 2) * FLOOR_RISE, 2),
      budget: { ...PARKADE_FLOOR_BUDGET },
    }));
    for (let floor = 0; floor < FLOOR_NAMES.length; floor += 1) record._strata.add('P' + floor);
  }

  const routes = {};
  for (const [routeId, route] of Object.entries(world.routes || {})) {
    const road = world.roads[route.roadId];
    if (!road) continue;
    const seen = [];
    const seenSet = new Set();
    const samples = Math.max(2, Math.ceil((route.length || 1) / 24));
    let lastIndex = -1;
    for (let k = 0; k <= samples; k += 1) {
      const distance = ((route.length || 0) * k) / samples;
      const frame = road.frameAt(route.startS + route.direction * distance, {});
      const index = sectorIndexAt(frame.x, frame.z);
      if (index < 0 || index === lastIndex) continue;
      lastIndex = index;
      const id = sectorIdFromIndex(index);
      if (!seenSet.has(id)) {
        seenSet.add(id);
        seen.push(id);
      }
    }
    const startFrame = road.frameAt(route.startS, {});
    const finishFrame = road.frameAt(route.finishS, {});
    routes[routeId] = {
      id: routeId,
      roadId: route.roadId,
      closed: Boolean(route.closed),
      direction: route.direction,
      startS: round(route.startS, 1),
      finishS: round(route.finishS, 1),
      length: round(route.length, 1),
      startSector: sectorIdAt(startFrame.x, startFrame.z),
      finishSector: sectorIdAt(finishFrame.x, finishFrame.z),
      sectors: seen,
    };
    for (const id of seen) {
      const record = sectors[sectorIndexFromId(id)];
      if (record && !record.routes.includes(routeId)) record.routes.push(routeId);
    }
  }

  for (const record of sectors) {
    const roadIds = new Set(record.roads.map((entry) => entry.id));
    if (!record.roads.length) {
      record.role = record.water ? 'water' : 'backdrop';
    } else if (record.parkade && !roadIds.has(0) && !roadIds.has(1) && !roadIds.has(2) && !roadIds.has(3) && !roadIds.has(6)) {
      record.role = 'parkade';
    } else if (roadIds.has(3) || roadIds.has(11)) {
      record.role = 'port';
    } else if (roadIds.has(0) || roadIds.has(1)) {
      record.role = 'core';
    } else if (roadIds.has(2)) {
      record.role = 'highway';
    } else if (roadIds.has(6)) {
      record.role = 'tour';
    } else {
      record.role = 'link';
    }
    record.active = record.roads.length > 0;
    record.district = districtFor(record);
    record.priority = priorityFor(record);
    record.budget = { ...(SECTOR_BUDGETS[record.role] || SECTOR_BUDGETS.backdrop) };
    record.strata = [...record._strata].sort((a, b) => STRATA_ORDER.indexOf(a) - STRATA_ORDER.indexOf(b));
    record.roads.sort((a, b) => b.metres - a.metres);
    record.roads = record.roads.map((entry) => ({
      id: entry.id,
      name: entry.name,
      metres: round(entry.metres, 2),
      spans: entry.spans.map(([a, b]) => [round(a, 1), round(b, 1)]),
      yMin: round(entry.yMin, 2),
      yMax: round(entry.yMax, 2),
    }));
    record.roadMetres = round(record.roadMetres, 2);
    delete record._roadMap;
    delete record._strata;
  }

  const byRole = {};
  const byPriority = {};
  const byStratum = {};
  let totalRoadMetres = 0;
  let active = 0;
  let waterSectors = 0;
  let backdropSectors = 0;
  let landmarks = 0;
  let activities = 0;
  for (const record of sectors) {
    byRole[record.role] = (byRole[record.role] || 0) + 1;
    byPriority[record.priority] = (byPriority[record.priority] || 0) + 1;
    if (record.active) active += 1;
    if (record.role === 'water') waterSectors += 1;
    if (record.role === 'backdrop') backdropSectors += 1;
    totalRoadMetres += record.roadMetres;
    landmarks += record.landmarks.length;
    activities += record.activities.length;
    for (const stratum of record.strata) byStratum[stratum] = (byStratum[stratum] || 0) + 1;
  }

  const network = {
    roads: world.roads.map((road) => ({
      id: road.id,
      name: road.name,
      length: round(road.length, 2),
      length3D: round(roadTotals.get(road.id), 2),
      sectors: roadSectorCounts.get(road.id) || 0,
    })),
    totalLength3D: round([...roadTotals.values()].reduce((sum, value) => sum + value, 0), 2),
  };

  const checks = [];
  const check = (id, ok, detail) => checks.push({ id, ok: Boolean(ok), detail });
  check('grid', SECTOR_COUNT === 238 && SECTOR_ENVELOPE.maxX - SECTOR_ENVELOPE.minX === 4480 && SECTOR_ENVELOPE.maxZ - SECTOR_ENVELOPE.minZ === 5440,
    `${SECTOR_COLS}x${SECTOR_ROWS} @ ${SECTOR_SIZE} m`);
  const uniqueIds = new Set(sectors.map((record) => record.id));
  check('unique-ids', uniqueIds.size === SECTOR_COUNT, `${uniqueIds.size} unique ids`);
  check('roads-covered', network.roads.every((road) => road.length3D > 0 && road.sectors > 0),
    network.roads.map((road) => `${road.id}:${road.sectors}`).join(' '));
  const lengthDelta = Math.abs(totalRoadMetres - network.totalLength3D);
  check('road-length-coverage', lengthDelta < 0.05, `${round(totalRoadMetres, 2)} / ${network.totalLength3D} m, delta ${round(lengthDelta, 3)}`);
  check('out-of-envelope', outOfBounds.length === 0, outOfBounds.length ? JSON.stringify(outOfBounds.slice(0, 4)) : '0 samples');
  check('sites-mapped', (world.tokyoSites || []).every((site) => sectorIndexAt(site.x, site.z) >= 0), `${world.tokyoSites?.length || 0} districts`);
  check('anchors-mapped', missingAnchors.length === 0, missingAnchors.length ? JSON.stringify(missingAnchors.slice(0, 4)) : 'all anchors mapped');
  check('parkade-zone', parkadeSectors.includes('C10') && parkadeSectors.includes('C11'), parkadeSectors.join(' '));
  check('role-coverage', sectors.every((record) => record.active === (record.roads.length > 0)) && sectors.every((record) => record.role !== 'backdrop' || !record.roads.length),
    `${active} active, ${waterSectors} water, ${backdropSectors} backdrop`);
  check('strata', sectors.every((record) => !record.roads.length || record.strata.length > 0), Object.entries(byStratum).map(([key, value]) => `${key}:${value}`).join(' '));
  check('budgets', sectors.every((record) => record.budget && Number.isFinite(record.budget.draws)), `${SECTOR_COUNT} budgets`);
  check('routes', Object.values(routes).every((route) => route.sectors.length >= 2), `${Object.keys(routes).length} routes`);
  check('water-role', sectors.every((record) => (record.role === 'water') === (record.water && !record.roads.length)),
    `${waterSectors} water sectors`);

  return {
    version: 1,
    map: 'tokyo',
    grid: SECTOR_GRID,
    summary: {
      sectors: SECTOR_COUNT,
      active,
      roadSectors: sectors.filter((record) => record.roadMetres > 0).length,
      water: waterSectors,
      backdrop: backdropSectors,
      parkadeSectors: parkadeSectors.length,
      roadSamples,
      roadKilometres: round(network.totalLength3D / 1000, 3),
      outOfBounds: outOfBounds.length,
      landmarks,
      activities,
      routes: Object.keys(routes).length,
      byRole,
      byPriority,
    },
    network,
    parkadeSectors,
    anchors: anchorReport,
    routes,
    sectors,
    validation: { ok: checks.every((entry) => entry.ok), checks },
  };
}
