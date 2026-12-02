// Pure street-furniture placement registry and road-intrusion audit.
//
// Deliberately dependency-free: no three, DOM, canvas, WebGL, GLTF or TokyoCity
// imports, so it loads in plain Node (ESM) and can be exercised without a
// renderer. TokyoCity registers the props it builds here and asks this module
// which footprints sit inside a carriageway, using the same height-aware
// all-roads clearance semantics as TokyoCity.clearsRoads().

const GRID = 3.5; // metres between footprint probes (matches clearsRoads)
const REQUIRED_FIELDS = ['x', 'z', 'radius', 'height'];

function requireFinite(entry, field) {
  const value = entry == null ? undefined : entry[field];
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`registerProp: ${field} must be a finite number`);
  }
  return value;
}

/**
 * Create an empty placement registry.
 * @returns {{entries: Array<object>}}
 */
export function createPlacementRegistry() {
  return { entries: [] };
}

/**
 * Validate, normalise and append one prop footprint to the registry.
 *
 * `x`, `z`, `radius` and `height` are required finite numbers; `radius` and
 * `height` must be strictly positive. The stored entry is
 * `{ x, z, radius, baseY, height, category, physical, exceptRoadId,
 * exceptRoadIds }`.
 *
 * `exceptRoadIds` is the multi-road form: a corner prop belongs to the junction
 * of two roads and is allowed inside both of them by construction. The single
 * `exceptRoadId` is kept as the first element so existing readers keep working.
 *
 * `collides` states the collision contract: the prop owns a collider built at
 * this footprint. It defaults to false because most street furniture is visual
 * only, and a registry that implies collision for every footprint cannot be
 * audited. Only the sites that actually build a collision solid set it.
 *
 * @param {{entries: Array<object>}} registry
 * @param {object} entry
 * @returns {object} the normalised entry that was pushed
 */
export function registerProp(registry, entry) {
  for (const field of REQUIRED_FIELDS) requireFinite(entry, field);
  const { x, z, radius, height } = entry;
  if (!(radius > 0)) throw new TypeError('registerProp: radius must be greater than 0');
  if (!(height > 0)) throw new TypeError('registerProp: height must be greater than 0');
  const exceptRoadIds = [];
  const addExcept = (id) => {
    if (typeof id === 'number' && Number.isFinite(id) && !exceptRoadIds.includes(id)) exceptRoadIds.push(id);
  };
  if (Array.isArray(entry.exceptRoadIds)) entry.exceptRoadIds.forEach(addExcept);
  addExcept(entry.exceptRoadId);
  const normalized = {
    x,
    z,
    radius,
    baseY: typeof entry.baseY === 'number' && Number.isFinite(entry.baseY) ? entry.baseY : 0,
    height,
    category: entry.category == null ? 'unknown' : entry.category,
    physical: entry.physical !== false,
    collides: entry.collides === true,
    exceptRoadId: exceptRoadIds.length ? exceptRoadIds[0] : null,
    exceptRoadIds,
  };
  registry.entries.push(normalized);
  return normalized;
}

function toEntries(entriesOrRegistry) {
  if (Array.isArray(entriesOrRegistry)) return entriesOrRegistry;
  if (entriesOrRegistry && Array.isArray(entriesOrRegistry.entries)) return entriesOrRegistry.entries;
  throw new TypeError('auditRoadIntrusions: expected a placement registry or an array of entries');
}

/**
 * Report every registered prop that intrudes on a road surface.
 *
 * Each entry's square footprint of half-size `radius` is probed on a 3.5 m grid
 * (always at least 3x3, so a small prop cannot slip between samples). A probe
 * flags when the road is not past its end, its surface is within the prop's
 * vertical span (`baseY - 1.3 .. baseY + height + 1`) and the plan distance is
 * inside the carriageway half-width plus `margin`. At most one record is
 * returned per (entry, road): the first flagged probe wins, so the audit
 * reports props in roads rather than probe counts.
 *
 * @param {{entries: Array<object>}|Array<object>} entriesOrRegistry
 * @param {Array<{id:number,name:string,locate:Function}>} roads
 * @param {{margin?: number}} [options]
 * @returns {Array<{entryIndex:number,category:string,roadId:number,roadName:string,distance:number,halfWidth:number,roadY:number,x:number,z:number}>}
 */
export function auditRoadIntrusions(entriesOrRegistry, roads, { margin = 0 } = {}) {
  const entries = toEntries(entriesOrRegistry);
  const records = [];
  const q = {}; // reusable RoadLocation, filled by road.locate()
  for (let entryIndex = 0; entryIndex < entries.length; entryIndex += 1) {
    const entry = entries[entryIndex];
    if (entry.physical === false) continue;
    const { x, z, radius, baseY, height, category } = entry;
    const exceptRoadIds = Array.isArray(entry.exceptRoadIds)
      ? entry.exceptRoadIds
      : entry.exceptRoadId == null ? [] : [entry.exceptRoadId];
    const seen = new Set();
    const intervals = Math.max(2, Math.ceil((2 * radius) / GRID));
    for (let ix = 0; ix <= intervals; ix += 1) {
      const px = x - radius + (ix / intervals) * (2 * radius);
      for (let iz = 0; iz <= intervals; iz += 1) {
        const pz = z - radius + (iz / intervals) * (2 * radius);
        for (const road of roads) {
          if (exceptRoadIds.includes(road.id)) continue;
          if (seen.has(road.id)) continue;
          if (!road.locate(px, pz, q)) continue;
          if (q.beyondEnd) continue;
          if (q.y < baseY - 1.3 || q.y > baseY + height + 1) continue;
          if (!(q.distance < q.halfWidth + margin)) continue;
          seen.add(road.id);
          records.push({
            entryIndex,
            category,
            roadId: road.id,
            roadName: road.name,
            distance: q.distance,
            halfWidth: q.halfWidth,
            roadY: q.y,
            x: px,
            z: pz,
          });
        }
      }
    }
  }
  return records;
}
