// How much corner apron still fits between the kerbs, measured per apron.
//
// The corner apron is drawn as a disc of radius 2.8 m at 0.74 r along the
// junction diagonal, but its placement guard excepts the two roads that form
// the corner, so on a skew junction the slab can lap into a lane. This reads
// the apron centres a sector survey dumped and, for each one, finds the largest
// disc that clears every carriageway at margin 0 using the same locate() and
// height-band rule as TokyoCity.clearsRoads().
//
// Usage: node artifacts/tokyo/apron-clearance.mjs [SECTOR]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { World } from '../../src/world/World.js';
import { MAPS } from '../../src/world/maps.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SECTOR = (process.argv[2] || 'H13').toUpperCase();
const survey = JSON.parse(fs.readFileSync(path.join(HERE, 'sectors', SECTOR, 'survey.json'), 'utf8'));
const aprons = survey.placement?.aprons || [];

const w = await new World(MAPS.tokyo.config).build();
const roads = w.roads;
const q = {};

// Largest penetration of a disc of radius R into any road (<= 0 means clear).
function worstPenetration(cx, cz, y, R, segments = 24) {
  let worst = -Infinity;
  let road = null;
  let centre = -Infinity;
  for (let i = 0; i < segments; i += 1) {
    const a = ((i + 0.5) / segments) * Math.PI * 2;
    const px = cx + Math.cos(a) * R;
    const pz = cz + Math.sin(a) * R;
    for (const r of roads) {
      if (!r.locate(px, pz, q) || q.beyondEnd) continue;
      if (q.y < y - 1.3 || q.y > y + 1.3) continue;
      const p = q.halfWidth - q.distance;
      if (p > worst) { worst = p; road = r.name; }
    }
  }
  if (R > 0) {
    for (const r of roads) {
      if (!r.locate(cx, cz, q) || q.beyondEnd) continue;
      if (q.y < y - 1.3 || q.y > y + 1.3) continue;
      const p = q.halfWidth - q.distance;
      if (p > centre) centre = p;
    }
  }
  return { worst, road, centre };
}

const rows = [];
for (const [i, a] of aprons.entries()) {
  // The pavement record stores the deck top; the pad frame sits at j.y, and the
  // guard's vertical band is measured from there.
  const y = a.y - 0.155;
  let rMax = 0;
  let binding = null;
  for (let R = 2.8; R >= 0; R -= 0.05) {
    const { worst, road } = worstPenetration(a.x, a.z, y, R);
    if (worst <= 0) { rMax = R; binding = road; break; }
  }
  const at28 = worstPenetration(a.x, a.z, y, 2.8);
  const centre = worstPenetration(a.x, a.z, y, 0);
  rows.push({
    i, x: +a.x.toFixed(1), z: +a.z.toFixed(1),
    rMax: +rMax.toFixed(2),
    lap28: +at28.worst.toFixed(2),
    centreLap: +centre.worst.toFixed(2),
    road: at28.road || binding || '',
  });
}

rows.sort((p, r) => r.lap28 - p.lap28);
console.log('aprons', rows.length, '| radius 2.8 fits:', rows.filter((r) => r.rMax >= 2.8).length,
  '| furniture (2.52) fits:', rows.filter((r) => r.rMax >= 2.52).length);
for (const r of rows) {
  console.log(String(r.i).padStart(2), 'rMax', String(r.rMax).padStart(4), 'lap@2.8', String(r.lap28).padStart(5),
    'centreLap', String(r.centreLap).padStart(5), r.road);
}
