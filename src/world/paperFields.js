/**
 * Paper Vale patchwork: the countryside is cut into irregular fields (a jittered-lattice Voronoi), each one a
 * different printed crop. One deterministic layout shared by the ground shader (TerrainView bakes it into a
 * texture) and the scenery (PaperScene runs hedgerows along field borders and puts haystacks, sheep and copses in
 * the right fields), so the two always agree.
 *
 * Pure data, no three.js: also used by the Node tests.
 */

/** Crop kinds. base / row are sRGB hex; rows = furrow spacing in metres (0: no rows). */
export const CROPS = Object.freeze({
  wheat: Object.freeze({ id: 0, base: '#dcae48', row: '#b98832', rows: 3.2, weight: 3 }),
  barley: Object.freeze({ id: 1, base: '#d0c070', row: '#a8984a', rows: 2.6, weight: 2 }),
  rapeseed: Object.freeze({ id: 2, base: '#e8c83a', row: '#c8a424', rows: 0, weight: 1.4 }),
  pasture: Object.freeze({ id: 3, base: '#92b45a', row: '#7d9e4a', rows: 0, weight: 3.2 }),
  meadow: Object.freeze({ id: 4, base: '#b8c672', row: '#98aa5c', rows: 0, weight: 2.2 }),
  ploughed: Object.freeze({ id: 5, base: '#a87650', row: '#82583a', rows: 2.2, weight: 1.6 }),
  lavender: Object.freeze({ id: 6, base: '#9a88bc', row: '#7a68a0', rows: 2.4, weight: 0.8 }),
  cabbage: Object.freeze({ id: 7, base: '#7eaa72', row: '#5f8c58', rows: 1.8, weight: 1.1 }),
  copse: Object.freeze({ id: 8, base: '#6f8c4c', row: '#5c7640', rows: 0, weight: 1.3 }),
});
export const CROP_LIST = Object.freeze(Object.keys(CROPS).map((k) => ({ key: k, ...CROPS[k] })));

function hash2(i, j, seed) {
  let h = (Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) + Math.imul(seed | 0, 2246822519)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/**
 * @param {number} seed
 * @param {object} [options]
 * @param {number} [options.cell=78]  Mean field size (m).
 * @returns {{cell:number, siteAt:(i:number,j:number)=>object, sample:(x:number,z:number,out?:object)=>object}}
 */
export function createPaperFields(seed, { cell = 78 } = {}) {
  const sites = new Map();
  const total = CROP_LIST.reduce((a, c) => a + c.weight, 0);

  function siteAt(i, j) {
    const key = i * 65536 + j;
    let s = sites.get(key);
    if (s) return s;
    const x = (i + 0.5 + (hash2(i, j, seed) - 0.5) * 0.7) * cell;
    const z = (j + 0.5 + (hash2(i, j, seed + 1) - 0.5) * 0.7) * cell;
    let pick = hash2(i, j, seed + 2) * total, crop = CROP_LIST[0];
    for (const c of CROP_LIST) { pick -= c.weight; if (pick <= 0) { crop = c; break; } }
    // furrows mostly run along one of two farm directions, so neighbouring fields line up a little
    const farm = hash2(Math.floor(i / 3), Math.floor(j / 3), seed + 3) * Math.PI;
    const angle = farm + (hash2(i, j, seed + 4) < 0.5 ? 0 : Math.PI / 2) + (hash2(i, j, seed + 5) - 0.5) * 0.25;
    s = { i, j, x, z, crop: crop.key, cropId: crop.id, angle, tone: hash2(i, j, seed + 6) };
    sites.set(key, s);
    return s;
  }

  /** The field under (x, z): its site, and the distance (m) to the nearest field border. */
  function sample(x, z, out = {}) {
    const ci = Math.floor(x / cell), cj = Math.floor(z / cell);
    let best = null, bd = Infinity;
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const s = siteAt(ci + di, cj + dj);
      const d = (s.x - x) ** 2 + (s.z - z) ** 2;
      if (d < bd) { bd = d; best = s; }
    }
    let edge = Infinity, other = null;
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const s = siteAt(ci + di, cj + dj);
      if (s === best) continue;
      const dx = s.x - best.x, dz = s.z - best.z, len = Math.hypot(dx, dz);
      // distance from (x, z) to the bisector between best and s
      const e = (((s.x - x) ** 2 + (s.z - z) ** 2) - bd) / (2 * len);
      if (e < edge) { edge = e; other = s; }
    }
    out.site = best; out.edge = edge; out.neighbour = other;
    return out;
  }

  return { cell, siteAt, sample };
}
