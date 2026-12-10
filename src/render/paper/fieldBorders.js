// Paper Vale: the borders of the shared patchwork (src/world/paperFields.js) as line segments, for the hedgerows and
// drystone walls PaperScene runs along them. Each field is the Voronoi cell of its site; a cell is cut out of a big
// square by the half-planes of its neighbours (the same 5 x 5 neighbourhood `sample` searches), and every cell edge
// remembers the neighbour that cut it, so an edge between two fields comes out once, with both fields attached.
//
// Pure data, no three.js: also used by the Node tests.

/** Clip a labelled convex polygon (vertices [x, z, label of the edge to the next vertex]) by the half-plane
 *  (p - m) . n <= 0; the new edge along the clip line gets `label`. */
function clip(poly, mx, mz, nx, nz, label) {
  const out = [];
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    const da = (a[0] - mx) * nx + (a[1] - mz) * nz, db = (b[0] - mx) * nx + (b[1] - mz) * nz;
    if (da <= 0) out.push([a[0], a[1], a[2]]);
    if ((da <= 0) !== (db <= 0)) {
      const t = da / (da - db);
      const x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
      // entering the kept side: the edge from here keeps a's label; leaving it: the clip line starts here
      out.push([x, z, da <= 0 ? label : a[2]]);
    }
  }
  return out;
}

/** The labelled Voronoi cell of field (i, j): [[x, z, neighbourKey], ...]. */
export function fieldCell(fields, i, j) {
  const s = fields.siteAt(i, j), c = fields.cell;
  let poly = [[s.x - 2 * c, s.z - 2 * c, null], [s.x + 2 * c, s.z - 2 * c, null], [s.x + 2 * c, s.z + 2 * c, null], [s.x - 2 * c, s.z + 2 * c, null]];
  for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
    if (!di && !dj) continue;
    const o = fields.siteAt(i + di, j + dj);
    poly = clip(poly, (s.x + o.x) / 2, (s.z + o.z) / 2, o.x - s.x, o.z - s.z, `${i + di},${j + dj}`);
    if (poly.length < 3) break;
  }
  return poly;
}

/**
 * Every field border with at least one point inside the box [x0, z0, x1, z1]: [{ ax, az, bx, bz, a, b }] (a and b
 * are the two fields' sites). Deterministic order.
 */
export function fieldBorders(fields, x0, z0, x1, z1) {
  const c = fields.cell;
  const i0 = Math.floor(x0 / c) - 1, i1 = Math.floor(x1 / c) + 1, j0 = Math.floor(z0 / c) - 1, j1 = Math.floor(z1 / c) + 1;
  const out = [];
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const poly = fieldCell(fields, i, j);
    const key = `${i},${j}`;
    for (let k = 0; k < poly.length; k++) {
      const [ax, az, label] = poly[k], [bx, bz] = poly[(k + 1) % poly.length];
      if (!label) continue;
      const [ni, nj] = label.split(',').map(Number);
      // each border once: from the field with the smaller key
      if (nj < j || (nj === j && ni < i)) continue;
      if (Math.max(ax, bx) < x0 || Math.min(ax, bx) > x1 || Math.max(az, bz) < z0 || Math.min(az, bz) > z1) continue;
      if (Math.hypot(bx - ax, bz - az) < 0.5) continue;
      out.push({ ax, az, bx, bz, a: fields.siteAt(i, j), b: fields.siteAt(ni, nj), key: `${key}|${label}` });
    }
  }
  return out;
}

/** A stable 0..1 hash of a border (both orders give the same value). */
export function borderHash(a, b, salt = 0) {
  const lo = a.i < b.i || (a.i === b.i && a.j < b.j) ? a : b, hi = lo === a ? b : a;
  let h = (Math.imul(lo.i | 0, 73856093) ^ Math.imul(lo.j | 0, 19349663) ^ Math.imul(hi.i | 0, 83492791) ^ Math.imul(hi.j | 0, 2654435761) ^ Math.imul(salt | 0, 40503)) | 0;
  h = Math.imul(h ^ (h >>> 15), 2246822507);
  h = Math.imul(h ^ (h >>> 13), 3266489909);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
