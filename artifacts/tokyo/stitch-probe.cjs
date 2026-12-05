// Tokyo: After Hours - stitch probe across the accepted union.
//
// The per-sector void probe insets 19 m from every edge, so the band that
// straddles a shared sector boundary is never ray-probed by either neighbour.
// This walks every seam between two accepted sectors at 10 m spacing and casts
// down at 0, ±9 and ±19 m across it, closing the band exactly where the sector
// grids begin. It also renders a stitched top plate of the whole accepted union.
//
// A cell with no hit is a void. A cell whose top surface is below -1.5 m is a
// sink. Sky meshes are ignored by renderOrder, as in void-probe.cjs.
//
// Usage:
//   node artifacts/tokyo/stitch-probe.cjs
// Writes artifacts/tokyo/stitch.json, artifacts/tokyo/stitch-probe.md and
// artifacts/tokyo/stitch-top.jpg / stitch-overview.jpg.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = process.env.TOKYO_SURVEY_QUALITY || 'High';
const WIDTH = Number(process.env.TOKYO_SURVEY_WIDTH || 1280);
const HEIGHT = Number(process.env.TOKYO_SURVEY_HEIGHT || 720);
const ACCEPTED = [
  'C08', 'C09', 'C10', 'C11', 'C12', 'D09', 'D10', 'D11', 'D12', 'E09', 'E10', 'E11', 'E12', 'F09', 'F10',
  'F11', 'F12', 'F13', 'G09', 'G10', 'G11', 'G12', 'G13', 'H07', 'H08', 'H09', 'H10', 'H11', 'H12', 'H13', 'I08',
  'I09', 'I07', 'J07',
  'K07', 'L07', 'J08', 'K08', 'L08', 'J09', 'K09', 'L09', 'J10', 'K10', 'L10',
  'A01', 'B01', 'C01', 'D01', 'E01', 'A02', 'B02', 'C02', 'D02', 'E02',
  'A03', 'B03', 'C03', 'D03', 'E03', 'A04', 'B04', 'C04', 'D04', 'E04',
  'A05', 'B05', 'C05', 'D05', 'E05', 'A06', 'B06', 'C06', 'D06', 'E06',
  'F01', 'G01', 'H01', 'I01', 'F02', 'G02', 'H02', 'I02', 'F03', 'G03', 'H03', 'I03',
  'F04', 'G04', 'H04', 'I04', 'F05', 'G05', 'H05', 'I05', 'F06', 'G06', 'H06', 'I06',
  'J01', 'K01', 'L01', 'J02', 'K02', 'L02', 'J03', 'K03', 'L03', 'J04', 'K04', 'L04',
  'J05', 'K05', 'L05', 'J06', 'K06', 'L06',
  'A07', 'B07', 'C07', 'D07', 'E07', 'F07', 'G07', 'A08', 'B08', 'D08', 'E08', 'F08',
  'G08', 'A09', 'B09', 'A10', 'B10', 'A11', 'B11', 'A12', 'B12',
  'I10', 'I11', 'I12', 'J11', 'K11', 'L11', 'J12', 'K12', 'L12', 'J13', 'K13', 'L13',
  'J14', 'K14', 'L14', 'J15', 'K15', 'L15', 'J16', 'K16', 'L16', 'J17', 'K17', 'L17',
  'M07', 'N07', 'M08', 'N08', 'M09', 'N09', 'M10', 'N10', 'M11', 'N11', 'M12', 'N12',
  'M13', 'N13', 'M14', 'N14', 'M15', 'N15', 'M16', 'N16', 'M17', 'N17',
  'A13', 'B13', 'C13', 'D13', 'E13', 'A14', 'B14', 'C14', 'D14', 'E14',
  'A15', 'B15', 'C15', 'D15', 'E15', 'A16', 'B16', 'C16', 'D16', 'E16',
  'A17', 'B17', 'C17', 'D17', 'E17',
  'M01', 'N01', 'M02', 'N02', 'M03', 'N03', 'M04', 'N04', 'M05', 'N05', 'M06', 'N06',
  'I13', 'F14', 'G14', 'H14', 'I14', 'F15', 'G15', 'H15', 'I15',
  'F16', 'G16', 'H16', 'I16', 'F17', 'G17', 'H17', 'I17',
];
const STEP = 10;
const OFFSETS = [0, -9, 9, -19, 19];
const TOP = 300;
const SKY_RENDER_ORDER = -1000;
const SINK_Y = -1.5;
const OUT_JSON = path.join(__dirname, 'stitch.json');
const OUT_MD = path.join(__dirname, 'stitch-probe.md');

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
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-stitch-probe-')),
  'about:blank',
], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });

let server;
const pending = new Map();
let seq = 0;
let buf = '';
let sessionId;
let chromeExit = null;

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
chrome.on('exit', (code) => {
  chromeExit = code;
  for (const call of pending.values()) call.reject(new Error('chrome exited ' + code));
  pending.clear();
});

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, userGesture: true, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function writeImage(name, data) {
  const base64 = String(data).split(',')[1];
  if (!base64) throw new Error('No image data for ' + name);
  fs.writeFileSync(path.join(__dirname, name + '.jpg'), Buffer.from(base64, 'base64'));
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
    return true;
  })()`);

  const seams = await evaluate(`(()=>{
    const accepted = ${JSON.stringify(ACCEPTED)};
    const sectors = accepted.map(id => {
      const record = g.scenery.sectorMap.sectors.find(s => s.id === id);
      if (!record) throw new Error('Unknown sector ' + id);
      return { id, bounds: record.bounds, center: record.center };
    });
    const near = (a, b) => Math.abs(a - b) < 0.01;
    const seams = [];
    const seen = new Set();
    for (let i = 0; i < sectors.length; i += 1) {
      for (let j = i + 1; j < sectors.length; j += 1) {
        const a = sectors[i], b = sectors[j];
        const A = a.bounds, B = b.bounds;
        if (near(A.maxX, B.minX) && near(A.minZ, B.minZ) && near(A.maxZ, B.maxZ)) {
          const key = 'x:' + A.maxX + ':' + A.minZ;
          if (!seen.has(key)) { seen.add(key); seams.push({ axis: 'x', at: A.maxX, from: A.minZ, to: A.maxZ, a: a.id, b: b.id }); }
        } else if (near(B.maxX, A.minX) && near(A.minZ, B.minZ) && near(A.maxZ, B.maxZ)) {
          const key = 'x:' + B.maxX + ':' + A.minZ;
          if (!seen.has(key)) { seen.add(key); seams.push({ axis: 'x', at: B.maxX, from: A.minZ, to: A.maxZ, a: b.id, b: a.id }); }
        } else if (near(A.maxZ, B.minZ) && near(A.minX, B.minX) && near(A.maxX, B.maxX)) {
          const key = 'z:' + A.maxZ + ':' + A.minX;
          if (!seen.has(key)) { seen.add(key); seams.push({ axis: 'z', at: A.maxZ, from: A.minX, to: A.maxX, a: a.id, b: b.id }); }
        } else if (near(B.maxZ, A.minZ) && near(A.minX, B.minX) && near(A.maxX, B.maxX)) {
          const key = 'z:' + B.maxZ + ':' + A.minX;
          if (!seen.has(key)) { seen.add(key); seams.push({ axis: 'z', at: B.maxZ, from: A.minX, to: A.maxX, a: b.id, b: a.id }); }
        }
      }
    }
    return seams;
  })()`);
  console.log(`seams: ${seams.length}`);

  const seamReports = [];
  const allCells = [];
  for (let index = 0; index < seams.length; index += 1) {
    const seam = seams[index];
    const report = await evaluate(`(()=>{
      const seam = ${JSON.stringify(seam)};
      const mid = seam.axis === 'x'
        ? { x: seam.at, z: (seam.from + seam.to) / 2 }
        : { x: (seam.from + seam.to) / 2, z: seam.at };
      g.scenery.update(new T.Vector3(mid.x, 0, mid.z), 0, false);
      // Only the tiles that can answer this seam and the road renderer. Walking
      // the whole city per ray is what makes a 3,720-ray sweep too heavy.
      const tiles = [...(g.scenery.kit?.tiles || []), ...(g.scenery.parkKit?.tiles || [])]
        .filter(t => (t.userData.cx - mid.x) ** 2 + (t.userData.cz - mid.z) ** 2 < 260 * 260);
      const targets = [];
      for (const tile of tiles) tile.traverse(o => { if (o.isMesh || o.isInstancedMesh) targets.push(o); });
      g.roads.group.traverse(o => { if (o.isMesh) targets.push(o); });
      // The city floor, harbour basin, and open-bay sea sheet are single regular
      // meshes, not instanced tiles. Without them a seam over the backdrop
      // floor or open water answers with no hit and reads as a false void.
      for (const mesh of [g.scenery.base, g.scenery.basin, g.scenery.sheen, g.scenery.sea]) {
        if (mesh) targets.push(mesh);
      }
      const sky = new Set([g.scenery.skyDome, g.scenery.skyGlow, g.scenery.horizon].filter(Boolean));
      const ray = new T.Raycaster();
      const down = new T.Vector3(0, -1, 0);
      const origin = new T.Vector3();
      const visible = (o) => {
        for (let p = o; p; p = p.parent) if (p.visible === false) return false;
        return true;
      };
      const cells = [];
      for (let along = seam.from + ${STEP}; along <= seam.to - ${STEP}; along += ${STEP}) {
        for (const offset of ${JSON.stringify(OFFSETS)}) {
          const x = seam.axis === 'x' ? seam.at + offset : along;
          const z = seam.axis === 'x' ? along : seam.at + offset;
          origin.set(x, ${TOP}, z);
          ray.set(origin, down);
          ray.far = ${TOP} + 200;
          const hits = ray.intersectObjects(targets, false);
          let top = null;
          for (const h of hits) {
            const o = h.object;
            if (!o || sky.has(o)) continue;
            if (!visible(o)) continue;
            if ((o.renderOrder ?? 0) <= ${SKY_RENDER_ORDER}) continue;
            top = h;
            break;
          }
          const cell = { x: +x.toFixed(1), z: +z.toFixed(1), offset };
          if (!top) { cell.hit = false; }
          else {
            const m = top.object.material;
            cell.hit = true;
            cell.y = +top.point.y.toFixed(2);
            cell.name = top.object.name || top.object.parent?.name || top.object.type;
            cell.material = (m && (m.name || m.type)) || top.object.type;
          }
          cells.push(cell);
        }
      }
      const voids = cells.filter((c) => !c.hit);
      const sinks = cells.filter((c) => c.hit && c.y < ${SINK_Y});
      const heights = cells.filter((c) => c.hit).map((c) => c.y);
      return {
        axis: seam.axis, at: seam.at, from: seam.from, to: seam.to, a: seam.a, b: seam.b,
        tiles: tiles.length, targets: targets.length,
        probes: cells.length, hits: cells.length - voids.length,
        voids: voids.map((c) => ({ x: c.x, z: c.z })),
        sinks: sinks.map((c) => ({ x: c.x, z: c.z, y: c.y, name: c.name })),
        minY: heights.length ? Math.min(...heights) : null,
        maxY: heights.length ? Math.max(...heights) : null,
        cells,
      };
    })()`);
    seamReports.push(report);
    allCells.push(...report.cells);
    console.log(`  ${index + 1}/${seams.length} ${report.axis}@${report.at} ${report.a}/${report.b}: ${report.hits}/${report.probes} covered, ${report.voids.length} voids, ${report.sinks.length} sinks, y ${report.minY}..${report.maxY}`);
  }

  const voids = allCells.filter((c) => !c.hit);
  const sinks = allCells.filter((c) => c.hit && c.y < SINK_Y);
  const hitCells = allCells.filter((c) => c.hit);
  const heights = hitCells.map((c) => c.y);
  // Name the extremes so a low answer can be checked against the water table
  // instead of being mistaken for a sink.
  const lowest = hitCells.reduce((a, b) => (a && a.y <= b.y ? a : b), null);
  const highest = hitCells.reduce((a, b) => (a && a.y >= b.y ? a : b), null);
  const summary = {
    generated: new Date().toISOString(),
    profile: QUALITY + ' ' + WIDTH + 'x' + HEIGHT,
    accepted: ACCEPTED,
    step: STEP,
    offsets: OFFSETS,
    seams: seamReports.length,
    probes: allCells.length,
    hits: allCells.length - voids.length,
    voids: voids.map((c) => ({ x: c.x, z: c.z })),
    sinks: sinks.map((c) => ({ x: c.x, z: c.z, y: c.y, name: c.name })),
    minY: heights.length ? Math.min(...heights) : null,
    maxY: heights.length ? Math.max(...heights) : null,
    minSurface: lowest ? { name: lowest.name, material: lowest.material, x: lowest.x, z: lowest.z } : null,
    maxSurface: highest ? { name: highest.name, material: highest.material, x: highest.x, z: highest.z } : null,
    seamReports,
    cells: allCells,
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(summary, null, 2));
  console.log(`stitch: ${summary.seams} seams, ${summary.probes} rays, ${summary.hits} covered, ${summary.voids.length} voids, ${summary.sinks.length} below ${SINK_Y} m, y ${summary.minY}..${summary.maxY}`);

  // Stitched plates of the accepted union. The kit culls tiles 650 m from the
  // camera, so widen the radius for these two diagnostic poses only.
  console.log('rendering stitch-top ...');
  const top = await evaluate(`(()=>{
    const W = 1920, H = 1280, size = 640, aspect = W / H;
    const cam = new T.OrthographicCamera(-size * aspect, size * aspect, size, -size, 0.1, 2400);
    cam.position.set(640, 600, 0);
    cam.up.set(0, 0, -1);
    cam.lookAt(640, 0, 0);
    const ambient = new T.AmbientLight(0xffffff, 1.3);
    const sun = new T.DirectionalLight(0xffffff, 2.2);
    sun.position.set(780, 420, -120);
    sun.target.position.set(640, 0, 0);
    const fog = g.scene.fog; g.scene.fog = null;
    const radius = g.scenery.radius;
    g.renderer.setSize(W, H, false);
    g.scenery.radius = 1500;
    g.scene.add(ambient, sun, sun.target);
    sun.target.updateMatrixWorld();
    g.scenery.update(new T.Vector3(640, 0, 0), 0, false);
    g.renderer.render(g.scene, cam);
    const info = g.renderer.info.render;
    const data = g.canvas.toDataURL('image/jpeg', 0.9);
    g.scene.remove(ambient, sun, sun.target);
    g.scene.fog = fog;
    g.scenery.radius = radius;
    g.renderer.setSize(${WIDTH}, ${HEIGHT}, false);
    return { data, calls: info.calls, triangles: info.triangles };
  })()`);
  writeImage('stitch-top', top.data);
  console.log(`stitch-top: ${top.calls} calls / ${top.triangles} tris`);

  console.log('rendering stitch-overview ...');
  const overview = await evaluate(`(()=>{
    const W = 1600, H = 1000;
    const cam = new T.PerspectiveCamera(46, W / H, 0.5, 4000);
    cam.position.set(-260, 380, -1540);
    cam.lookAt(640, 30, 0);
    const ambient = new T.AmbientLight(0xffffff, 0.9);
    const sun = new T.DirectionalLight(0xffffff, 1.8);
    sun.position.set(900, 500, -900);
    sun.target.position.set(640, 0, 0);
    const fog = g.scene.fog; g.scene.fog = null;
    const radius = g.scenery.radius;
    g.renderer.setSize(W, H, false);
    g.scenery.radius = 1500;
    g.scene.add(ambient, sun, sun.target);
    sun.target.updateMatrixWorld();
    g.scenery.update(new T.Vector3(640, 0, 0), 0, false);
    g.renderer.render(g.scene, cam);
    const info = g.renderer.info.render;
    const data = g.canvas.toDataURL('image/jpeg', 0.9);
    g.scene.remove(ambient, sun, sun.target);
    g.scene.fog = fog;
    g.scenery.radius = radius;
    g.renderer.setSize(${WIDTH}, ${HEIGHT}, false);
    return { data, calls: info.calls, triangles: info.triangles };
  })()`);
  writeImage('stitch-overview', overview.data);
  console.log(`stitch-overview: ${overview.calls} calls / ${overview.triangles} tris`);

  const md = [];
  md.push(`# Stitch probe - ${ACCEPTED.length} accepted sectors`, '');
  md.push(`Profile ${QUALITY} ${WIDTH}x${HEIGHT} · ${summary.seams} seams · ${STEP} m along the seam · offsets ${OFFSETS.join(', ')} m · from y ${TOP} · ${summary.generated}`, '');
  md.push('The per-sector void grids stop 19 m short of every edge. This probe walks');
  md.push('every seam between two accepted sectors at 10 m spacing and casts down at');
  md.push('0, ±9 and ±19 m across it, so the unprobed boundary band is covered. A cell');
  md.push(`is a void when no visible surface answers; a sink is a top surface below ${SINK_Y} m.`, '');
  md.push(`**${summary.seams} seams · ${summary.probes} rays · ${summary.hits} covered · ${summary.voids.length} voids · ${summary.sinks.length} sinks · y ${summary.minY} … ${summary.maxY}**`, '');
  if (summary.minSurface) {
    md.push(`Lowest surface: ${summary.minSurface.name} (${summary.minSurface.material}) at (${summary.minSurface.x}, ${summary.minSurface.z}), y ${summary.minY}.`);
    md.push(`Highest surface: ${summary.maxSurface.name} (${summary.maxSurface.material}) at (${summary.maxSurface.x}, ${summary.maxSurface.z}), y ${summary.maxY}.`);
    md.push('The harbour sheen is water and is expected below 0 m; only a surface below the sink bar counts as a sink.', '');
  }
  md.push('| Seam | Sectors | Tiles | Targets | Probes | Covered | Voids | Sinks | Surface y |');
  md.push('|---|---|---:|---:|---:|---:|---:|---:|---:|');
  for (const s of summary.seamReports) {
    md.push(`| ${s.axis} @ ${s.at} | ${s.a} / ${s.b} | ${s.tiles} | ${s.targets} | ${s.probes} | ${s.hits} | ${s.voids.length} | ${s.sinks.length} | ${s.minY} … ${s.maxY} |`);
  }
  md.push('');
  if (summary.voids.length) {
    md.push('Voids:', '');
    for (const v of summary.voids) md.push(`- (${v.x}, ${v.z})`);
    md.push('');
  }
  if (summary.sinks.length) {
    md.push('Sinks:', '');
    for (const v of summary.sinks) md.push(`- (${v.x}, ${v.z}) y ${v.y} — ${v.name}`);
    md.push('');
  }
  md.push('## Stitched plates', '');
  md.push(`- \`stitch-top.jpg\` — 1920x1280 orthographic plan of the accepted union, ${top.calls} calls / ${top.triangles} tris.`);
  md.push(`- \`stitch-overview.jpg\` — 1600x1000 oblique of the same union, ${overview.calls} calls / ${overview.triangles} tris.`);
  md.push('');
  md.push(`**Stitch: ${summary.voids.length === 0 && summary.sinks.length === 0 ? 'PASS' : 'FAIL'}**`, '');
  fs.writeFileSync(OUT_MD, md.join('\n'));
  console.log(`\nwrote ${path.relative(process.cwd(), OUT_MD)}`);
  if (summary.voids.length || summary.sinks.length) process.exitCode = 1;
})()
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => {
    try { chrome.kill(); } catch {}
    try { server?.close(); } catch {}
  });
