// Tokyo: After Hours — single-sector survey.
//
// Captures a fixed set of stills and structural probes for one plan sector so a
// Phase 1 pass can be judged on evidence instead of a single screenshot.
//
// Usage:
//   node artifacts/tokyo/sector-survey.cjs C11
//   TOKYO_SURVEY_QUALITY=Medium node artifacts/tokyo/sector-survey.cjs C11
//
// Writes artifacts/tokyo/sectors/<ID>/survey.{json,md} plus JPEG stills.
// This file never overwrites the tracked district screenshots.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const SECTOR = (process.argv[2] || process.env.SECTOR || 'C11').toUpperCase();
const QUALITY = process.env.TOKYO_SURVEY_QUALITY || 'High';
const WIDTH = Number(process.env.TOKYO_SURVEY_WIDTH || 1280);
const HEIGHT = Number(process.env.TOKYO_SURVEY_HEIGHT || 720);
const OUT = path.join(__dirname, 'sectors', SECTOR);
fs.mkdirSync(OUT, { recursive: true });
// A rerun must not leave stills that no longer correspond to the current map
// (a fixed hit disappears, the old close-up would still show it).
for (const file of fs.readdirSync(OUT)) {
  if (file.endsWith('.jpg')) fs.unlinkSync(path.join(OUT, file));
}

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new',
  '--autoplay-policy=no-user-gesture-required',
  '--enable-unsafe-swiftshader',
  '--no-first-run',
  '--disable-background-networking',
  '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`,
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-survey-')),
  'about:blank',
], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });

let server;
const pending = new Map();
let seq = 0;
let buf = '';
let sessionId;

function send(method, params = {}, session = sessionId) {
  return new Promise((resolve, reject) => {
    pending.set(++seq, { resolve, reject });
    chrome.stdio[3].write(JSON.stringify({ id: seq, method, params, sessionId: session }) + '\0');
  });
}
chrome.stdio[4].on('data', (chunk) => {
  buf += chunk;
  let i;
  while ((i = buf.indexOf('\0')) >= 0) {
    const message = JSON.parse(buf.slice(0, i));
    buf = buf.slice(i + 1);
    if (message.id) {
      const call = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) call.reject(message.error);
      else call.resolve(message.result);
    } else if (message.method === 'Runtime.exceptionThrown') {
      console.error(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    }
  }
});

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, userGesture: true, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function writeImage(name, data) {
  fs.writeFileSync(path.join(OUT, name + '.jpg'), Buffer.from(data.split(',')[1], 'base64'));
}

(async () => {
  server = await (await import('vite')).createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } });
  await server.listen();
  const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
  const { targetInfos } = await send('Target.getTargets');
  sessionId = (await send('Target.attachToTarget', {
    targetId: targetInfos.find((t) => t.type === 'page').targetId,
    flatten: true,
  })).sessionId;

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Network.setBlockedURLs', { urls: ['https://*', 'wss://*'] });
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `localStorage.setItem('slop-drift-settings-v2', JSON.stringify({map:'tokyo',quality:'${QUALITY}',startGate:false,timeOfDay:'night'}))`,
  });
  await send('Page.navigate', { url: origin });
  for (let i = 0; i < 260; i += 1) {
    await wait(500);
    const state = await evaluate('document.querySelector(".fatal-error")?.innerText || globalThis.__SLOP_DRIFT__?.state');
    if (state === 'menu') break;
    if (i === 120) throw new Error('Boot timeout ' + await evaluate('JSON.stringify([location.href,document.readyState,document.body.innerText.slice(0,500)])'));
    if (state && state !== 'loading') throw new Error(state);
  }

  await evaluate(`(async()=>{
    window.T = await import('/node_modules/.vite/deps/three.js');
    window.S = await import('/src/world/tokyoSectors.js');
    window.p = await import('/tests/autopilot.js');
    window.g = await p.ready();
    p.attach();
    g.hud.loadingActive = false;
    g.renderer.setPixelRatio(1);
    g.renderer.setSize(${WIDTH}, ${HEIGHT}, false);
    g.canvas.width = ${WIDTH};
    g.canvas.height = ${HEIGHT};
    return true;
  })()`);

  const sector = await evaluate(`(()=>{
    const map = g.scenery.sectorMap;
    const record = map.sectors.find(s => s.id === '${SECTOR}');
    if (!record) throw new Error('Unknown sector ${SECTOR}');
    const audit = g.scenery.sectorAudit.sectors.find(s => s.sector === '${SECTOR}') || null;
    const anchors = [
      ...map.anchors.streetStops.map(a => ({ ...a, kind: 'street stop' })),
      ...map.anchors.driftZones.map(a => ({ ...a, kind: 'drift zone' })),
      ...map.anchors.landmarks.map(a => ({ ...a, kind: 'landmark' })),
      ...map.anchors.parkadeFloors.map(a => ({ ...a, kind: 'parkade floor' })),
    ].filter(a => a.sector === '${SECTOR}');
    // Where named landmarks physically sit, so a station mismatch is visible.
    const landmarks = record.landmarks.map(l => {
      if (l.road === undefined || l.station === undefined) return l;
      const f = g.world.roads[l.road].frameAt(l.station, {});
      return { ...l, x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), at: S.sectorIdAt(f.x, f.z) };
    });
    // The landmark scramble is hand-placed at the start of the main circuit.
    const scramble = (() => {
      const f = g.world.roads[0].frameAt(0, {});
      return { x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), at: S.sectorIdAt(f.x, f.z) };
    })();
    // Junctions that shape this sector. A dressed junction is a 4-quadrant
    // landmark, so include the ones whose apex sits just outside the bounds.
    const b = record.bounds;
    const junctions = (g.scenery.junctionSites || [])
      .filter(j => j.x >= b.minX - 45 && j.x <= b.maxX + 45 && j.z >= b.minZ - 45 && j.z <= b.maxZ + 45)
      .map(j => ({
        x: +j.x.toFixed(2), y: +j.y.toFixed(2), z: +j.z.toFixed(2),
        roads: [j.a.id, j.b.id], names: [j.a.name, j.b.name],
        sA: +j.sA.toFixed(1), sB: +j.sB.toFixed(1),
        at: S.sectorIdAt(j.x, j.z),
      }));
    const nearest = (x, z) => {
      let best = null;
      for (const j of junctions) {
        const d = Math.hypot(j.x - x, j.z - z);
        if (!best || d < best.distance) best = { ...j, distance: +d.toFixed(1) };
      }
      return best;
    };
    scramble.nearestJunction = nearest(scramble.x, scramble.z);
    for (const l of landmarks) if (l.x !== undefined) l.nearestJunction = nearest(l.x, l.z);
    // Street-furniture placement contract: registry population, indexed solid
    // count and the road intrusions the audit still reports, plus the subset
    // that physically lands inside this sector.
    const placementReport = g.scenery.sectorReport();
    const intrusionRecords = g.scenery.auditRoadIntrusions(0);
    const placement = {
      registered: placementReport.registeredCount,
      registeredPhysical: placementReport.registeredPhysicalCount,
      registeredCollidable: placementReport.registeredCollidableCount,
      physicalCount: placementReport.physicalCount,
      solidCount: placementReport.solidCount,
      skippedKiosks: placementReport.skippedKiosks,
      cornerAprons: placementReport.cornerAprons,
      corners: placementReport.corners,
      // Corner apron centres (hl/hw 2.7 is the corner-apron signature). Used to
      // measure how much disc still fits between the kerbs, in plain Node.
      aprons: g.world.tokyoPavements.filter(p => p.hl === 2.7 && p.hw === 2.7).map(p => ({ x: p.x, z: p.z, y: p.y })),
      roadIntrusions: placementReport.roadIntrusions.count,
      sectorIntrusions: intrusionRecords.filter(r => S.sectorIdAt(r.x, r.z) === '${SECTOR}').length,
      records: intrusionRecords,
    };
    return { record, audit, anchors, landmarks, scramble, junctions, placement };
  })()`);

  // Exact content owned by the sector, plus the tile/mesh cost that currently
  // carries it. Tile figures are upper bounds because a 180 m tile may also
  // hold a neighbouring sector's props.
  const content = await evaluate(`(()=>{
    const id = '${SECTOR}';
    const batches = [['city', g.scenery.kit], ['parking', g.scenery.parkKit]];
    const shapes = {};
    const tiles = { count: 0, meshes: 0, triangles: 0, sharedTiles: 0, materials: {}, skipped: [] };
    // Every CityBatch geometry is a normal BufferGeometry, but a survey must
    // not die on one odd instanced mesh. Count what is measurable and record
    // anything without a position attribute for review.
    const triangleCount = (geometry) => {
      const index = geometry?.index, position = geometry?.attributes?.position;
      if (index && typeof index.count === 'number') return index.count / 3;
      if (position && typeof position.count === 'number') return position.count / 3;
      return 0;
    };
    for (const [name, batch] of batches) {
      if (!batch) continue;
      for (const tile of batch.tiles || []) {
        if (!tile.userData.sectors?.includes(id)) continue;
        tiles.count += 1;
        if (tile.userData.sectors.length > 1) tiles.sharedTiles += 1;
        for (const obj of tile.children) {
          if (!obj.isInstancedMesh) continue;
          const tris = triangleCount(obj.geometry);
          if (!tris) {
            const matrix = new T.Matrix4();
            obj.getMatrixAt(0, matrix);
            tiles.skipped.push({
              batch: name, tile: [tile.userData.cx, tile.userData.cz, tile.userData.level],
              object: obj.name || null, material: obj.material?.name || obj.material?.uuid?.slice(0, 8) || null,
              position: [+matrix.elements[12].toFixed(1), +matrix.elements[13].toFixed(1), +matrix.elements[14].toFixed(1)],
              geometry: obj.geometry?.type || null,
              attributes: Object.keys(obj.geometry?.attributes || {}),
              instances: obj.count,
            });
            continue;
          }
          tiles.meshes += 1;
          tiles.triangles += tris * obj.count;
          const mat = obj.material;
          const key = name + ':' + (mat.name || mat.uuid.slice(0, 8)) + ':' + (obj.geometry.type || 'geo');
          const entry = tiles.materials[key] || (tiles.materials[key] = { meshes: 0, triangles: 0, instances: 0 });
          entry.meshes += 1;
          entry.triangles += tris * obj.count;
          entry.instances += obj.count;
        }
      }
      for (const [shape, geometry] of Object.entries(batch.geometries || {})) {
        shapes[shape] = { triangles: triangleCount(geometry), geometry: geometry?.type || null };
      }
    }
    const roads = { meshes: 0, triangles: 0, names: [] };
    const bounds = g.scenery.sectorMap.sectors.find(s => s.id === id).bounds;
    const box = new T.Box3(new T.Vector3(bounds.minX, -40, bounds.minZ), new T.Vector3(bounds.maxX, 60, bounds.maxZ));
    g.roads.group.traverse(obj => {
      if (!obj.isMesh) return;
      obj.geometry.computeBoundingBox();
      if (obj.geometry.boundingBox.clone().applyMatrix4(obj.matrixWorld).intersectsBox(box)) {
        roads.meshes += 1;
        roads.triangles += (obj.geometry.index ? obj.geometry.index.count : obj.geometry.attributes.position.count) / 3;
        if (roads.names.length < 12) roads.names.push(obj.name || obj.parent?.name || 'road');
      }
    });
    return { shapes, tiles, roads };
  })()`);

  // Structural probes along every station of every road that runs through the
  // sector. No state is mutated.
  const probes = await evaluate(`(()=>{
    const id = '${SECTOR}';
    const record = g.scenery.sectorMap.sectors.find(s => s.id === id);
    const out = [];
    for (const sectorRoad of record.roads) {
      const road = g.world.roads[sectorRoad.id];
      const entry = { roadId: sectorRoad.id, name: road.name, samples: 0, inSector: 0, clearance: [], height: [], owner: 0, ownerSamples: [], surface: [], offRoad: 0, sinkMax: 0, barrier: [], edgeGap: [] };
      for (const [from, to] of sectorRoad.spans) {
        for (let s = Math.max(1, from); s < Math.min(road.length - 1, to); s += 2) {
          const f = road.frameAt(s, {});
          if (S.sectorIdAt(f.x, f.z) !== id) continue;
          entry.samples += 1;
          entry.inSector += 1;
          const ground = {};
          g.world.sampleGround(f.x, f.z, ground, f.y);
          const gap = Math.abs((ground.y ?? -999) - f.y);
          // Two roads that meet at the same height are a junction, not a sink.
          // Only a vertical difference can put a wheel under the tarmac.
          if (gap > 0.22) {
            entry.height.push({ s: Math.round(s), want: +f.y.toFixed(2), got: +(ground.y ?? -999).toFixed(2), road: ground.roadId });
            entry.sinkMax = Math.max(entry.sinkMax, gap);
          } else if (ground.roadId !== sectorRoad.id) {
            entry.owner += 1;
            if (entry.ownerSamples.length < 8) entry.ownerSamples.push({ s: Math.round(s), road: ground.roadId });
          }
          if (ground.surface !== 0 && ground.surface !== undefined) entry.surface.push({ s: Math.round(s), surface: ground.surface });
          // A car is 2.1 m wide: sample the outer wheel lines as well, or a
          // road whose centreline is solid can still drop a wheel through a
          // deck edge that the centre never touches.
          const edge = road.halfWidth[0] - 1.1;
          for (const lateral of [-edge, edge]) {
            const x = f.x + f.rx * lateral, z = f.z + f.rz * lateral, e = {};
            g.world.sampleGround(x, z, e, f.y);
            // The deck is banked: the wheel line rides lateral * bank above
            // or below the centreline. Compare against the banked plane, not
            // the centreline, or every cambered curve reads as a dropped wheel.
            const want = f.y + lateral * (f.bank ?? 0);
            const gap = Math.abs((e.y ?? -999) - want);
            if (gap > 0.22 && entry.edgeGap.length < 20) {
              entry.edgeGap.push({ s: Math.round(s), lateral: +lateral.toFixed(2), want: +want.toFixed(2), got: +(e.y ?? -999).toFixed(2), road: e.roadId });
            }
          }
          for (const lateral of [-2.2, 0, 2.2]) {
            const x = f.x + f.rx * lateral, z = f.z + f.rz * lateral, hit = {};
            g.world.collideObstacle(x, f.y + 0.65, z, 1.05, hit);
            if (hit.hit) {
              const solid = hit.solid ? {
                x: +hit.solid.p.x.toFixed(2), y: +hit.solid.p.y.toFixed(2), z: +hit.solid.p.z.toFixed(2),
                h: hit.solid.h ?? null, r: hit.solid.r ?? null,
                box: hit.solid.box ? {
                  tx: +hit.solid.box.tx.toFixed(3), tz: +hit.solid.box.tz.toFixed(3),
                  length: +(hit.solid.box.length * 2).toFixed(2), width: +(hit.solid.box.width * 2).toFixed(2),
                } : null,
              } : null;
              // A full-width wall at the last few metres of a deck is the
              // deliberate terminal barrier, not a pole parked in the lane.
              const terminal = (s <= 4 || s >= road.length - 4) &&
                solid?.box && solid.box.width >= 10;
              if (entry.clearance.length < 20) {
                entry.clearance.push({ s: Math.round(s), lateral, depth: +hit.depth.toFixed(2), kind: terminal ? 'terminal' : 'obstacle', solid });
              } else entry.clearance.push(null);
            }
          }
          // No barrier may stand inside the drivable corridor. A car hugging
          // the outside lane (its full 2.1 m width still on asphalt) must never
          // meet a rail there; that is an invisible wall at a junction mouth,
          // a ramp transition or a parkade entrance. Rails are free to sit
          // just past the asphalt edge where the deck probe expects them.
          const hw = road.halfWidth[0];
          for (const lateral of [-(hw - 1.2), 0, hw - 1.2]) {
            const x = f.x + f.rx * lateral, z = f.z + f.rz * lateral, hit = {};
            g.world.collideBarrier(x, f.y + 0.65, z, 1.05, hit);
            if (hit.hit && entry.barrier.length < 20) {
              entry.barrier.push({ s: Math.round(s), lateral: +lateral.toFixed(2), depth: +hit.depth.toFixed(2), y: +f.y.toFixed(1) });
            }
          }
          if (!ground.roadId && ground.roadId !== 0) entry.offRoad += 1;
        }
      }
      entry.clearance = entry.clearance.filter(Boolean);
      entry.surfaceMismatches = entry.surface.length;
      out.push(entry);
    }
    return out;
  })()`);

  // Every parking slot in the sector gets a car-footprint ground probe. A slot
  // that straddles two layers drops one side of the car through the deck.
  const slots = await evaluate(`(()=>{
    const id = '${SECTOR}';
    const out = [];
    for (const slot of (g.scenery.slots || [])) {
      const { f, side, floor } = slot;
      if (S.sectorIdAt(f.x, f.z) !== id) continue;
      let maxGap = 0, min = Infinity, max = -Infinity, road = null;
      const heights = [];
      for (const along of [-1.9, 0, 1.9]) for (const lat of [-0.95, 0, 0.95]) {
        const x = f.x + along * f.tx + (side + lat) * f.rx;
        const z = f.z + along * f.tz + (side + lat) * f.rz;
        const gr = {};
        g.world.sampleGround(x, z, gr, f.y);
        const y = gr.y ?? -999;
        if (heights.length < 9) heights.push(+y.toFixed(2));
        maxGap = Math.max(maxGap, Math.abs(y - f.y));
        min = Math.min(min, y); max = Math.max(max, y); road = gr.roadId;
      }
      out.push({
        floor, road: slot.road ?? road, s: slot.s ?? null,
        side: +side.toFixed(2), x: +f.x.toFixed(1), z: +f.z.toFixed(1), y: +f.y.toFixed(2),
        maxGap: +maxGap.toFixed(2), span: +(max - min).toFixed(2), roadAtGround: road, heights,
      });
    }
    return out;
  })()`);

  // Elevated decks need an edge every metre. Scan outward from the centreline
  // until a barrier collider answers, so an invisible rail parked outside the
  // slab is distinguishable from a real rail on the deck edge.
  const barriers = await evaluate(`(()=>{
    const id = '${SECTOR}';
    const record = g.scenery.sectorMap.sectors.find(s => s.id === id);
    const out = [];
    for (const sectorRoad of record.roads) {
      const road = g.world.roads[sectorRoad.id];
      const entry = {
        roadId: sectorRoad.id, name: road.name, samples: 0,
        halfWidth: +road.halfWidth[0].toFixed(2), railInset: road.railInset ?? null,
        edgeMin: null, edgeMax: null, openings: 0, misses: [],
      };
      for (const [from, to] of sectorRoad.spans) {
        for (let s = Math.max(2, from); s < Math.min(road.length - 2, to); s += 4) {
          const f = road.frameAt(s, {});
          if (Math.abs(f.y) < 1.5) continue;
          if (S.sectorIdAt(f.x, f.z) !== id) continue;
          entry.samples += 1;
          for (const side of [-1, 1]) {
            let edge = null;
            for (let lat = 0.5; lat <= road.halfWidth[0] + 3; lat += 0.25) {
              const x = f.x + f.rx * lat * side, z = f.z + f.rz * lat * side, hit = {};
              g.world.collideBarrier(x, f.y + 0.6, z, 0.3, hit);
              if (hit.hit) { edge = lat + 0.3; break; }
            }
            if (edge === null) {
              // A parkade entrance deliberately has no parapet; count it as an
              // opening rather than a gap.
              const q = {};
              const lx = road.halfWidth[0] + 1;
              const atEntrance = g.world.roads.some(other => other !== road && other.locate(f.x + f.rx * side * lx, f.z + f.rz * side * lx, q, f.y) && q.distance < 12);
              if (atEntrance) entry.openings += 1;
              else entry.misses.push({ s: Math.round(s), side, y: +f.y.toFixed(1) });
              continue;
            }
            entry.edgeMin = entry.edgeMin === null ? edge : Math.min(entry.edgeMin, edge);
            entry.edgeMax = entry.edgeMax === null ? edge : Math.max(entry.edgeMax, edge);
          }
        }
      }
      if (entry.samples) out.push(entry);
    }
    return out;
  })()`);

  // A terminal deck end is a full-width wall at the last station of the road.
  // The normal sweep stops one metre short, so probe both ends directly: every
  // deck that ends must be sealed across the whole carriageway, not just at
  // the centreline.
  const terminalEnds = await evaluate(`(()=>{
    const id = '${SECTOR}';
    const record = g.scenery.sectorMap.sectors.find(s => s.id === id);
    const out = [];
    for (const sectorRoad of record.roads) {
      const road = g.world.roads[sectorRoad.id];
      if (road.closed) continue;
      for (const [label, s] of [['start', 1], ['end', road.length - 1]]) {
        const f = road.frameAt(s, {});
        if (S.sectorIdAt(f.x, f.z) !== id) continue;
        // An end that joins another carriageway is a junction or an entrance,
        // not a dead end, so it is not expected to carry a terminal wall.
        const q = {};
        const joins = g.world.roads.some(other => other !== road &&
          other.locate(f.x, f.z, q, f.y + 0.5) && q.distance < 9 &&
          Math.abs((q.y ?? 999) - f.y) < 1.2);
        if (joins) continue;
        const hits = [];
        for (const lateral of [-road.halfWidth[0] + 1.3, -2.2, 0, 2.2, road.halfWidth[0] - 1.3]) {
          const x = f.x + f.rx * lateral, z = f.z + f.rz * lateral, hit = {};
          g.world.collideObstacle(x, f.y + 0.65, z, 1.05, hit);
          hits.push({
            lateral: +lateral.toFixed(2), hit: hit.hit,
            depth: hit.hit ? +hit.depth.toFixed(2) : null,
            solid: hit.solid ? {
              x: +hit.solid.p.x.toFixed(2), y: +hit.solid.p.y.toFixed(2), z: +hit.solid.p.z.toFixed(2),
              width: hit.solid.box ? +(hit.solid.box.width * 2).toFixed(2) : null,
            } : null,
          });
        }
        out.push({ roadId: road.id, name: road.name, label, s: +s.toFixed(1),
          x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), hits });
      }
    }
    return out;
  })()`);

  const report = {
    sector: SECTOR,
    quality: QUALITY,
    size: [WIDTH, HEIGHT],
    generated: new Date().toISOString(),
    record: sector.record,
    anchors: sector.anchors,
    landmarks: sector.landmarks,
    scramble: sector.scramble,
    junctions: sector.junctions,
    audit: sector.audit,
    placement: sector.placement,
    content,
    probes,
    terminals: terminalEnds,
    slots,
    barriers,
    views: [],
  };

  // ---- stills ------------------------------------------------------------
  const record = sector.record;
  const cx = record.center.x;
  const cz = record.center.z;
  const bounds = record.bounds;
  const aspect = WIDTH / HEIGHT;

  // A still, plus the renderer's draw/triangle count for that exact pose. The
  // fixed poses make those numbers comparable between survey runs.
  async function shot(name, expression) {
    const result = await evaluate(expression);
    const data = typeof result === 'string' ? result : result?.data;
    if (!data?.startsWith?.('data:image/jpeg')) throw new Error('No image for ' + name);
    writeImage(name, data);
    // Optional raw plate before labels are composited, for debugging a survey
    // still whose base looks wrong.
    if (result?.base) writeImage(name + '-base', result.base);
    const info = typeof result === 'string' ? null : result.info;
    report.views.push({
      name,
      file: name + '.jpg',
      calls: info?.calls ?? null,
      triangles: info?.triangles ?? null,
      ...(result?.extra || {}),
    });
  }

  // Orthographic plan: the fastest way to see holes, missing frontage and roads
  // that stop short. A temporary sun makes the night city legible from above.
  await shot('top', `(()=>{
    const size = 185;
    const cam = new T.OrthographicCamera(-size * ${aspect}, size * ${aspect}, size, -size, 0.1, 2000);
    cam.position.set(${cx}, 500, ${cz});
    cam.up.set(0, 0, -1);
    cam.lookAt(${cx}, 0, ${cz});
    const ambient = new T.AmbientLight(0xffffff, 1.3);
    const sun = new T.DirectionalLight(0xffffff, 2.2);
    sun.position.set(${cx + 140}, 420, ${cz - 120});
    sun.target.position.set(${cx}, 0, ${cz});
    g.scene.add(ambient, sun, sun.target);
    sun.target.updateMatrixWorld();
    const fog = g.scene.fog; g.scene.fog = null;
    g.scenery.update(new T.Vector3(${cx}, 0, ${cz}), 0, false);
    g.renderer.render(g.scene, cam);
    const info = g.renderer.info.render;
    const result = { info: { calls: info.calls, triangles: info.triangles }, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    g.scene.remove(ambient, sun, sun.target);
    g.scene.fog = fog;
    return result;
  })()`);

  // Clay pass: one uniform material so a hole cannot hide behind a dark
  // texture, a missing lamp or a sign. The red loop marks the sector edge.
  await shot('clay', `(()=>{
    const size = 185;
    const cam = new T.OrthographicCamera(-size * ${aspect}, size * ${aspect}, size, -size, 0.1, 2000);
    cam.position.set(${cx}, 500, ${cz});
    cam.up.set(0, 0, -1);
    cam.lookAt(${cx}, 0, ${cz});
    const hidden = [g.scenery.skyDome, g.scenery.skyGlow, g.scenery.horizon].filter(Boolean);
    const visibility = hidden.map(o => o.visible);
    hidden.forEach(o => { o.visible = false; });
    const background = g.scene.background, fog = g.scene.fog, saved = g.scene.overrideMaterial;
    g.scene.background = new T.Color(0x0a0e13); g.scene.fog = null;
    const override = new T.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.95, metalness: 0 });
    g.scene.overrideMaterial = override;
    const ambient = new T.AmbientLight(0xffffff, 1.5);
    const sun = new T.DirectionalLight(0xffffff, 2.4);
    sun.position.set(${cx + 160}, 480, ${cz + 100});
    sun.target.position.set(${cx}, 0, ${cz});
    g.scene.add(ambient, sun, sun.target);
    sun.target.updateMatrixWorld();
    const points = [
      new T.Vector3(${bounds.minX}, 120, ${bounds.minZ}),
      new T.Vector3(${bounds.maxX}, 120, ${bounds.minZ}),
      new T.Vector3(${bounds.maxX}, 120, ${bounds.maxZ}),
      new T.Vector3(${bounds.minX}, 120, ${bounds.maxZ}),
    ];
    const line = new T.LineLoop(new T.BufferGeometry().setFromPoints(points),
      new T.LineBasicMaterial({ color: 0xff3366, depthTest: false, transparent: true, opacity: 0.9 }));
    line.renderOrder = 999; g.scene.add(line);
    g.scenery.update(new T.Vector3(${cx}, 0, ${cz}), 0, false);
    g.renderer.render(g.scene, cam);
    const info = g.renderer.info.render;
    const result = { info: { calls: info.calls, triangles: info.triangles }, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    g.scene.remove(line); line.geometry.dispose(); line.material.dispose();
    g.scene.remove(ambient, sun, sun.target);
    g.scene.overrideMaterial = saved; override.dispose();
    hidden.forEach((o, i) => { o.visible = visibility[i]; });
    g.scene.background = background; g.scene.fog = fog;
    return result;
  })()`);

  // Labelled plan: the orthographic still with road centrelines, station
  // numbers, the named landmarks and a scale bar composited on top. The
  // world-to-screen mapping matches the orthographic camera above.
  await shot('plan', `(async()=>{
    const W = ${WIDTH}, H = ${HEIGHT}, size = 185, aspect = W / H;
    const cam = new T.OrthographicCamera(-size * aspect, size * aspect, size, -size, 0.1, 2000);
    cam.position.set(${cx}, 500, ${cz});
    cam.up.set(0, 0, -1);
    cam.lookAt(${cx}, 0, ${cz});
    const ambient = new T.AmbientLight(0xffffff, 1.3);
    const sun = new T.DirectionalLight(0xffffff, 2.2);
    sun.position.set(${cx + 140}, 420, ${cz - 120});
    sun.target.position.set(${cx}, 0, ${cz});
    g.scene.add(ambient, sun, sun.target);
    sun.target.updateMatrixWorld();
    const fog = g.scene.fog; g.scene.fog = null;
    g.scenery.update(new T.Vector3(${cx}, 0, ${cz}), 0, false);
    g.renderer.render(g.scene, cam);
    const info = g.renderer.info.render;
    const infoCopy = { calls: info.calls, triangles: info.triangles };
    // Read the drawing buffer before touching the scene again; with
    // preserveDrawingBuffer off a later clear can blank the base plate.
    const base = g.canvas.toDataURL('image/jpeg', 0.92);
    g.scene.remove(ambient, sun, sun.target);
    g.scene.fog = fog;

    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    await new Promise((resolve) => {
      const img = new Image();
      // Draw only after decode; calling drawImage right after setting src
      // paints nothing and the labelled plan ends up on a black plate.
      img.onload = () => { ctx.drawImage(img, 0, 0, W, H); resolve(); };
      img.src = base;
    });

    const sx = (x) => W / 2 + (x - (${cx})) / (2 * size * aspect) * W;
    const sy = (z) => H / 2 + (z - (${cz})) / (2 * size) * H;
    const palette = ['#ff4d5e', '#3fd2ff', '#ffd166', '#8bffb0', '#c792ff', '#ff9b45', '#5f7cff', '#ff6ec7', '#9be36d', '#e0e0e0', '#7ff0e0', '#ffcc7a'];
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.font = '11px ui-monospace, monospace';
    ctx.textBaseline = 'middle';

    // Road centrelines and station ticks inside the sector (plus a margin).
    const m = 40;
    for (const road of g.world.roads) {
      const pts = [];
      for (let s = 0; s <= road.length; s += 8) {
        const f = road.frameAt(s, {});
        const X = sx(f.x), Y = sy(f.z);
        if (X < -m || X > W + m || Y < -m || Y > H + m) continue;
        pts.push({ X, Y, s });
      }
      if (pts.length < 2) continue;
      const color = palette[road.id % palette.length];
      ctx.strokeStyle = color; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.9;
      ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.X, p.Y) : ctx.moveTo(p.X, p.Y)); ctx.stroke();
      let last = -1e9;
      for (const p of pts) {
        if (p.s - last < 100) continue;
        last = p.s;
        ctx.globalAlpha = 1; ctx.fillStyle = color;
        ctx.beginPath(); ctx.arc(p.X, p.Y, 1.9, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.85; ctx.fillStyle = '#e8ecf2';
        ctx.fillText(String(Math.round(p.s)), p.X + 5, p.Y - 6);
      }
      const mid = pts[Math.floor(pts.length / 2)];
      ctx.globalAlpha = 1; ctx.fillStyle = color;
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.fillText(road.name, mid.X + 6, mid.Y + 12);
      ctx.font = '11px ui-monospace, monospace';
    }

    // Sector bounds.
    ctx.globalAlpha = 1;
    ctx.strokeStyle = '#ff3366'; ctx.lineWidth = 1.4;
    ctx.strokeRect(sx(${bounds.minX}), sy(${bounds.minZ}), sx(${bounds.maxX}) - sx(${bounds.minX}), sy(${bounds.maxZ}) - sy(${bounds.minZ}));
    ctx.fillStyle = '#ff3366'; ctx.font = 'bold 13px ui-monospace, monospace';
    ctx.fillText('${SECTOR}', sx(${bounds.minX}) + 6, sy(${bounds.minZ}) + 14);

    // Scramble and named landmarks.
    const mark = (x, z, label, color) => {
      ctx.fillStyle = color; ctx.strokeStyle = '#05070a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(sx(x), sy(z), 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(label, sx(x) + 7, sy(z) - 8);
    };
    mark(${sector.scramble.x}, ${sector.scramble.z}, 'SCRAMBLE', '#ff3366');
    ${sector.landmarks.filter((l) => l.x !== undefined).map((l) => `mark(${l.x}, ${l.z}, ${JSON.stringify(l.name)}, '#ffd166');`).join('\n    ')}

    // Scale bar and north arrow.
    const bar = sx(${cx} + 50) - sx(${cx});
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(W - 28, H - 26); ctx.lineTo(W - 28 - bar, H - 26); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.fillText('50 m', W - 28 - bar, H - 34);
    ctx.beginPath(); ctx.moveTo(30, 46); ctx.lineTo(30, 22); ctx.lineTo(25, 30); ctx.moveTo(30, 22); ctx.lineTo(35, 30); ctx.stroke();
    ctx.fillText('N', 25, 58);

    return { info: infoCopy, data: canvas.toDataURL('image/jpeg', 0.92), base };
  })()`);

  // Oblique overview from the south-east, low enough to keep the street wall.
  await shot('overview', `(()=>{
    const info = p.look([${cx + 205}, 155, ${cz + 205}], [${cx - 15}, 8, ${cz - 15}]);
    return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
  })()`);

  // One still per road span, at its midpoint, looking along the road.
  const spans = [];
  for (const road of record.roads) {
    for (const [a, b] of road.spans) {
      if (b - a < 28) continue;
      spans.push({ roadId: road.id, name: road.name, s: (a + b) / 2, span: b - a });
    }
  }
  spans.sort((a, b) => b.span - a.span);
  for (const span of spans.slice(0, 8)) {
    const road = await evaluate(`(()=>{const r=g.world.roads[${span.roadId}];return {halfWidth:r.halfWidth[0],length:r.length}})()`);
    const side = span.roadId === 4 ? 0 : Math.min(2.6, road.halfWidth * 0.45);
    await shot(`road-${span.roadId}-${Math.round(span.s)}`, `(()=>{
      const info = p.view(${span.roadId}, ${span.s}, {side:${side}, back:14, up:${span.roadId === 4 ? 1.7 : 4.0}, look:52});
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
  }

  // A named road landmark spans or sits beside the carriageway, so a road still
  // taken past it would miss it. One approach shot per landmark is enough to
  // catch a floating gantry, a blank sign or a bad instance argument.
  for (const landmark of sector.landmarks) {
    if (landmark.road === undefined || landmark.station === undefined || landmark.at !== SECTOR) continue;
    await shot(`landmark-${landmark.road}-${Math.round(landmark.station)}`, `(()=>{
      const info = p.view(${landmark.road}, ${landmark.station}, {side:2.4, back:26, up:2.2, look:22, lookUp:4.2});
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
  }

  // A sealed deck end needs its own still: the span sweep skips short end
  // spans, so the last few metres of a parkade would otherwise go unseen.
  for (const t of terminalEnds) {
    const camS = t.label === 'end' ? t.s - 18 : t.s + 18;
    const [cam, target] = await evaluate(`(()=>{
      const r = g.world.roads[${t.roadId}];
      const a = r.frameAt(${camS}, {}), b = r.frameAt(${t.s}, {});
      return [{ x: a.x, y: a.y, z: a.z }, { x: b.x, y: b.y, z: b.z }];
    })()`);
    await shot(`terminal-${t.roadId}-${t.label}`, `(()=>{
      const info = p.look([${cam.x}, ${cam.y + 1.9}, ${cam.z}], [${target.x}, ${target.y + 1.5}, ${target.z}]);
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
  }

  // Close-ups of any volume that physically reaches the driving circle. The
  // deliberate terminal walls at the ends of a deck are not defects, so they
  // are excluded from the close-up set and listed separately in the summary.
  const hitSpots = [];
  for (const probe of probes) {
    for (const hit of probe.clearance) {
      if (hit.kind !== 'obstacle') continue;
      if (hitSpots.some((h) => h.roadId === probe.roadId && Math.abs(h.s - hit.s) < 10)) continue;
      hitSpots.push({ roadId: probe.roadId, s: hit.s, depth: hit.depth });
    }
  }
  for (const spot of hitSpots.slice(0, 4)) {
    await shot(`hit-${spot.roadId}-${Math.round(spot.s)}`, `(()=>{
      const info = p.view(${spot.roadId}, ${spot.s}, {side:0, back:13, up:2.6, look:24});
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
  }

  // Shibuya's scramble is built at the start of the main circuit, on a sector
  // corner, so give it its own plan crop and eye-level views from each side.
  const crossing = sector.scramble;
  if (Math.hypot(crossing.x - cx, crossing.z - cz) < 300) {
    await shot('crossing-plan', `(()=>{
      const size = 64, cam = new T.OrthographicCamera(-size * ${aspect}, size * ${aspect}, size, -size, 0.1, 1200);
      cam.position.set(${crossing.x}, 300, ${crossing.z});
      cam.up.set(0, 0, -1);
      cam.lookAt(${crossing.x}, 0, ${crossing.z});
      const ambient = new T.AmbientLight(0xffffff, 1.4);
      const sun = new T.DirectionalLight(0xffffff, 2.3);
      sun.position.set(${crossing.x + 70}, 260, ${crossing.z - 60});
      sun.target.position.set(${crossing.x}, 0, ${crossing.z});
      g.scene.add(ambient, sun, sun.target);
      sun.target.updateMatrixWorld();
      const fog = g.scene.fog; g.scene.fog = null;
      g.scenery.update(new T.Vector3(${crossing.x}, 0, ${crossing.z}), 0, false);
      g.renderer.render(g.scene, cam);
      const info = g.renderer.info.render;
      const result = { info: { calls: info.calls, triangles: info.triangles }, data: g.canvas.toDataURL('image/jpeg', 0.9) };
      g.scene.remove(ambient, sun, sun.target);
      g.scene.fog = fog;
      return result;
    })()`);
    // Four eye-level views, each standing in a lane 26 m back along one of the
    // crossing roads. Fixed diagonal offsets used to land inside shopfronts.
    const cornerPoses = await evaluate(`(()=>{
      const cx = ${crossing.x}, cy = ${crossing.y}, cz = ${crossing.z};
      const out = [];
      for (const road of g.world.roads) {
        const q = {};
        if (!road.locate(cx, cz, q, cy) || q.distance > 7) continue;
        const base = (q.index + q.u) * road.spacing;
        for (const dir of [-1, 1]) {
          const s = base + dir * 26;
          const f = road.frameAt(s, {});
          const d = Math.hypot(f.x - cx, f.z - cz);
          if (d < 16 || d > 42) continue;
          const side = 2.6;
          out.push({
            road: road.id,
            x: +(f.x + f.rx * side).toFixed(2), y: +f.y.toFixed(2), z: +(f.z + f.rz * side).toFixed(2),
            dx: +(f.x - cx).toFixed(1), dz: +(f.z - cz).toFixed(1), d: +d.toFixed(1),
          });
        }
      }
      // One arm per approach: keep the four most spread-out poses.
      const kept = [];
      for (const pose of out.sort((a, b) => b.d - a.d)) {
        if (kept.length >= 4) break;
        if (kept.some((k) => Math.hypot(k.x - pose.x, k.z - pose.z) < 14)) continue;
        kept.push(pose);
      }
      const used = new Set();
      for (const pose of kept) {
        let name = (pose.dz < 0 ? 'n' : 's') + (pose.dx < 0 ? 'w' : 'e');
        if (used.has(name)) name += '-' + pose.road;
        used.add(name);
        pose.name = name;
      }
      return kept;
    })()`);
    for (const pose of cornerPoses) {
      await shot(`crossing-${pose.name}`, `(()=>{
        const info = p.look([${pose.x}, ${pose.y + 1.7}, ${pose.z}],
          [${crossing.x}, ${crossing.y + 1.2}, ${crossing.z}]);
        return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
      })()`);
    }
  }

  // Eye-level panorama from a street station nearest the sector centre, so the
  // camera stands on open asphalt instead of inside the parkade.
  const vantage = await evaluate(`(()=>{
    const record = g.scenery.sectorMap.sectors.find(s => s.id === '${SECTOR}');
    let best = null;
    for (const road of record.roads) {
      if (road.id === 4 || road.id === 5) continue;
      for (const [a, b] of road.spans) {
        const s = (a + b) / 2;
        const f = g.world.roads[road.id].frameAt(s, {});
        const d = Math.hypot(f.x - (${cx}), f.z - (${cz}));
        if (!best || d < best.d) best = { roadId: road.id, s, d };
      }
    }
    return best;
  })()`);
  if (vantage) {
    const f = await evaluate(`(()=>{const f=g.world.roads[${vantage.roadId}].frameAt(${vantage.s},{});return {x:f.x,y:f.y,z:f.z,tx:f.tx,tz:f.tz,rx:f.rx,rz:f.rz}})()`);
    for (const [name, ux, uz] of [
      ['forward', f.tx, f.tz], ['back', -f.tx, -f.tz],
      ['left', -f.rx, -f.rz], ['right', f.rx, f.rz],
    ]) {
      await shot(`street-${name}`, `(()=>{
        const info = p.look([${f.x}, ${f.y + 2.1}, ${f.z}], [${f.x + ux * 210}, ${f.y + 9}, ${f.z + uz * 210}]);
        return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
      })()`);
    }
  }

  // Shibuya's scramble crossing sits at the start of the main circuit.
  if (record.roads.some((r) => r.id === 0 && r.spans.some(([a, b]) => a <= 43 && b >= 43))) {
    await shot('shibuya-crossing', `(()=>{
      const info = p.view(0, 43, {side:-1.0, back:22, up:3.4, look:42});
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
    // The named stop is 43 m up the approach; this reverse view shows the
    // scramble itself from the spawn, so the offset is visible evidence.
    const approach = await evaluate(`(()=>{const f=g.world.roads[0].frameAt(55,{});return {x:f.x,y:f.y,z:f.z,rx:f.rx,rz:f.rz}})()`);
    await shot('crossing-approach', `(()=>{
      const info = p.look([${approach.x + approach.rx * 2.4}, ${approach.y + 2.2}, ${approach.z + approach.rz * 2.4}],
        [${sector.scramble.x}, ${sector.scramble.y + 1.1}, ${sector.scramble.z}]);
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
  }

  // The crossing / stop itself when one lives in this sector.
  for (const anchor of sector.anchors) {
    if (anchor.kind !== 'street stop') continue;
    const station = anchor.station;
    const roadId = anchor.road;
    await shot(`stop-${anchor.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, `(()=>{
      const info = p.view(${roadId}, ${station}, {side:-2.2, back:18, up:3.2, look:38});
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
  }

  // Parkade decks that sit in this sector, one per floor touched by road 4,
  // plus a cross-deck view on 1F and the roof.
  if (record.roads.some((r) => r.id === 4)) {
    // The ramp mouth: the deck parapet opens for road 5, so inspect the join
    // from the ramp side a car actually crosses it on.
    const gate = await evaluate(`(()=>{
      const e = g.world.roads[5];
      const f = e.frameAt(e.length * .5, {});
      return { x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), tx: +f.tx.toFixed(3), tz: +f.tz.toFixed(3) };
    })()`);
    await shot('parkade-gate', `(()=>{
      const info = p.look([${gate.x - gate.tx * 10}, ${gate.y + 2.1}, ${gate.z - gate.tz * 10}],
        [${gate.x + gate.tx * 24}, ${gate.y + 2.4}, ${gate.z + gate.tz * 24}]);
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
    const floors = [];
    for (const [a, b] of record.roads.find((r) => r.id === 4).spans) {
      const mid = (a + b) / 2;
      const y = await evaluate(`g.world.roads[4].frameAt(${mid},{}).y`);
      const floor = Math.round(y / 5.6 + 2);
      if (!floors.some((f) => f.floor === floor)) floors.push({ floor, s: mid });
    }
    const ordered = floors.sort((a, b) => a.floor - b.floor).slice(0, 9);
    for (const entry of ordered) {
      await shot(`parkade-${entry.floor}`, `(()=>{
        const info = p.view(4, ${entry.s}, {side:0, back:10, up:1.65, look:32});
        return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
      })()`);
    }
    for (const entry of ordered.filter((e) => e.floor === 2 || e.floor === 8)) {
      const f = await evaluate(`(()=>{const f=g.world.roads[4].frameAt(${entry.s},{});return {x:f.x,y:f.y,z:f.z,rx:f.rx,rz:f.rz}})()`);
      await shot(`parkade-${entry.floor}-across`, `(()=>{
        const info = p.look([${f.x}, ${f.y + 1.7}, ${f.z}], [${f.x + f.rx * 38}, ${f.y + 1.3}, ${f.z + f.rz * 38}]);
        return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
      })()`);
    }
  }

  // Sector-independent work list: every registered prop the audit still finds
  // inside a carriageway. One run of any sector refreshes it.
  fs.writeFileSync(path.join(__dirname, 'placement-intrusions.json'),
    JSON.stringify(sector.placement.records, null, 2));
  fs.writeFileSync(path.join(OUT, 'survey.json'), JSON.stringify(report, null, 2));

  // ---- readable summary --------------------------------------------------
  const rows = [];
  rows.push(`# ${SECTOR} — ${record.district} / ${record.role} — survey`, '');
  rows.push(`Generated ${report.generated} · ${QUALITY} · ${WIDTH}×${HEIGHT}`, '');
  rows.push('## Content', '');
  rows.push(`- Instances (exact): **${sector.audit?.instances ?? 0}**`);
  rows.push(`- Solids (exact): **${sector.audit?.solids ?? 0}** (${sector.audit?.crossingSolids ?? 0} crossing)`);
  rows.push(`- Glow sources: **${sector.audit?.glows ?? 0}** · parking slots: **${sector.audit?.slots ?? 0}**`);
  rows.push(`- City tiles touching: **${content.tiles.count}** (${content.tiles.sharedTiles} shared) → **${content.tiles.meshes}** instanced meshes, **${Math.round(content.tiles.triangles).toLocaleString('en-US')}** triangles`);
  rows.push(`- Road meshes intersecting: **${content.roads.meshes}** → **${Math.round(content.roads.triangles).toLocaleString('en-US')}** triangles`);
  rows.push('', '## Landmark placement', '');
  rows.push(`- Scramble geometry: **${sector.scramble.x}, ${sector.scramble.z}** → sector **${sector.scramble.at}**`);
  for (const l of sector.landmarks) {
    if (l.x === undefined) continue;
    const offset = Math.hypot(l.x - sector.scramble.x, l.z - sector.scramble.z);
    rows.push(`- ${l.name} (${l.kind}): road ${l.road} @ ${l.station} → **${l.x}, ${l.z}** → sector **${l.at}** · ${offset.toFixed(1)} m from the scramble`);
  }
  if (sector.junctions.length) {
    rows.push('', `Junctions within 45 m: **${sector.junctions.length}**`);
    for (const j of sector.junctions.slice(0, 8)) {
      const d = Math.hypot(j.x - cx, j.z - cz);
      rows.push(`- ${j.names[0]} × ${j.names[1]} at **${j.x}, ${j.z}** (${d.toFixed(0)} m from centre, ${j.at})`);
    }
  }
  rows.push('', '## Structural probes', '');
  rows.push('| Road | Samples | Obstacle hits | Barrier hits | Edge gaps | Terminal gates in sweep | Height mismatches | Junction overlaps | Max sink | Off-road |');
  rows.push('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
  let clearance = 0, terminals = 0, mismatches = 0, owners = 0, samples = 0, barrierHits = 0, edgeGaps = 0;
  for (const probe of probes) {
    const gates = probe.clearance.filter((h) => h.kind === 'terminal').length;
    const obstacles = probe.clearance.length - gates;
    clearance += obstacles;
    terminals += gates;
    mismatches += probe.height.length;
    owners += probe.owner;
    samples += probe.inSector;
    barrierHits += probe.barrier.length;
    edgeGaps += probe.edgeGap.length;
    rows.push(`| ${probe.roadId} ${probe.name} | ${probe.inSector} | ${obstacles} | ${probe.barrier.length} | ${probe.edgeGap.length} | ${gates} | ${probe.height.length} | ${probe.owner} | ${probe.sinkMax.toFixed(2)} m | ${probe.offRoad} |`);
  }
  rows.push('', `**${samples}** stations in sector · **${clearance}** obstacle hits · **${barrierHits}** barrier intrusions into the drivable corridor · **${edgeGaps}** wheel-line ground gaps · **${terminals}** terminal gates in the sweep · **${mismatches}** centreline height mismatches · **${owners}** same-height junction overlaps.`, '');
  if (terminalEnds.length) {
    rows.push('### Terminal ends', '');
    rows.push('The station sweep stops 1 m short of a road end, so each end is probed separately across the full carriageway.', '');
    for (const t of terminalEnds) {
      const blocked = t.hits.filter((h) => h.hit).length;
      const width = t.hits.map((h) => h.solid?.width).find(Boolean);
      const sealed = blocked === t.hits.length;
      rows.push(`- Road ${t.roadId} ${t.name} **${t.label}** @ ${t.s} m (y ${t.y}) at **${t.x}, ${t.z}**: **${blocked}/${t.hits.length}** laterals blocked by a ${width ? width.toFixed(1) + ' m' : 'full-width'} wall · ${sealed ? 'sealed' : '**GAP**'}`);
    }
    rows.push('');
  }
  if (barriers.length) {
    rows.push('### Barrier edges', '');
    for (const b of barriers) {
      const span = b.edgeMin === null ? '—' : `${b.edgeMin.toFixed(2)}–${b.edgeMax.toFixed(2)} m`;
      const inset = b.railInset === null ? 'shoulder rail' : `parapet inset ${(+b.railInset).toFixed(2)} m`;
      rows.push(`- Road ${b.roadId} ${b.name}: **${b.samples}** raised stations · asphalt edge ${b.halfWidth} m · barrier span ${span} · ${inset} · **${b.openings}** entrance openings · **${b.misses.length}** gaps`);
    }
    rows.push('');
  }
  if (slots.length) {
    const bad = slots.filter((s) => s.maxGap > 0.22 || s.span > 0.22);
    const stations = slots.filter((s) => s.s !== null).map((s) => s.s);
    rows.push('### Parking slots', '');
    rows.push(`- Probed **${slots.length}** slots in sector · **${bad.length}** with a ground gap over 0.22 m`);
    if (stations.length) rows.push(`- Station range: **${Math.min(...stations).toFixed(1)}** … **${Math.max(...stations).toFixed(1)}** m along its road`);
    if (bad.length) {
      rows.push('', '| Floor | Road | Station | x | z | y | Max gap | Span |', '| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
      for (const s of bad.slice(0, 12)) rows.push(`| ${s.floor ?? '—'} | ${s.road ?? '—'} | ${s.s ?? '—'} | ${s.x} | ${s.z} | ${s.y} | ${s.maxGap} m | ${s.span} m |`);
    }
    rows.push('');
  }
  if (clearance || barrierHits || edgeGaps || mismatches || slots.some((s) => s.maxGap > 0.22)) {
    rows.push('```json', JSON.stringify({
      probes: probes.filter((p) => p.clearance.some((h) => h.kind === 'obstacle') || p.height.length || p.barrier.length || p.edgeGap.length),
      badSlots: slots.filter((s) => s.maxGap > 0.22 || s.span > 0.22),
    }, null, 2), '```', '');
  }
  rows.push('## Stills', '');
  rows.push('| View | Draw calls | Triangles | File |');
  rows.push('| --- | ---: | ---: | --- |');
  for (const view of report.views) {
    rows.push(`| ${view.name} | ${view.calls ?? '—'} | ${view.triangles ? view.triangles.toLocaleString('en-US') : '—'} | [${view.file}](${view.file}) |`);
  }
  rows.push('');
  fs.writeFileSync(path.join(OUT, 'survey.md'), rows.join('\n'));

  console.log(`Sector ${SECTOR}: ${record.district}, ${record.active ? 'active' : 'backdrop'}, ${record.roads.length} roads`);
  console.log(`Instances ${sector.audit?.instances ?? 0}, solids ${sector.audit?.solids ?? 0}, glows ${sector.audit?.glows ?? 0}`);
  console.log(`Tiles ${content.tiles.count} / ${content.tiles.meshes} meshes / ${Math.round(content.tiles.triangles)} tris; road meshes ${content.roads.meshes} / ${Math.round(content.roads.triangles)} tris`);
  if (content.tiles.skipped.length) console.log('Skipped tile meshes:', JSON.stringify(content.tiles.skipped.slice(0, 8)));
  console.log(`Probes: ${samples} stations, ${clearance} obstacle hits, ${barrierHits} barrier intrusions, ${edgeGaps} wheel-line gaps, ${terminals} terminal gates, ${mismatches} height mismatches, ${owners} junction overlaps`);
  console.log(`Slots: ${slots.length} probed, ${slots.filter((s) => s.maxGap > 0.22 || s.span > 0.22).length} blocked`);
  console.log(`Terminals: ${terminalEnds.length ? terminalEnds.map((t) => `road ${t.roadId} ${t.label} ${t.hits.filter((h) => h.hit).length}/${t.hits.length} blocked`).join(', ') : 'none in sector'}`);
  console.log(`Wrote ${report.views.length} stills + survey.json/md to artifacts/tokyo/sectors/${SECTOR}`);
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => {
  chrome.kill();
  await server?.close();
});
