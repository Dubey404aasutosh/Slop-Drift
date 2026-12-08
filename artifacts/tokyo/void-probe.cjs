// Tokyo: After Hours — void probe.
//
// A sector can look sealed from above and still have a hole a wheel can drop
// into. This fires a 17x17 grid of downward rays at the sector interior (19 m
// inset so a neighbour's legitimate content cannot answer for us) from y = 300
// and records the topmost *visible* surface.
//
// A cell with no hit is a void. A cell whose top surface is far below the city
// plane is a sink. Sky dome, sky glow and horizon are ignored by renderOrder
// (they live at or below -1000), and so is anything invisible.
//
// Usage:
//   node artifacts/tokyo/void-probe.cjs H13
//   node artifacts/tokyo/void-probe.cjs C10 D11 H13
//   node artifacts/tokyo/void-probe.cjs --all-active
// Writes artifacts/tokyo/void/<SECTOR>.json and artifacts/tokyo/void-probe.md
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = process.env.TOKYO_SURVEY_QUALITY || 'High';
const WIDTH = Number(process.env.TOKYO_SURVEY_WIDTH || 1280);
const HEIGHT = Number(process.env.TOKYO_SURVEY_HEIGHT || 720);
const INSET = 19;
const GRID = 17;
const TOP = 300;
const SKY_RENDER_ORDER = -1000;
const SINK_Y = -1.5;
const OUT_DIR = path.join(__dirname, 'void');
const OUT_MD = path.join(__dirname, 'void-probe.md');
fs.mkdirSync(OUT_DIR, { recursive: true });

let requested = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const allActive = process.argv.includes('--all-active');
if (!requested.length && !allActive) requested = ['H13'];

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
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-void-probe-')),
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

function summarise(sector, data) {
  const voids = data.cells.filter((c) => c.hit === false);
  const sinks = data.cells.filter((c) => c.hit && c.y < SINK_Y);
  const heights = data.cells.filter((c) => c.hit).map((c) => c.y);
  const materials = {};
  for (const c of data.cells) if (c.hit) materials[c.material || 'unnamed'] = (materials[c.material || 'unnamed'] || 0) + 1;
  return {
    sector,
    bounds: data.bounds,
    inset: INSET,
    grid: GRID,
    probes: data.cells.length,
    hits: data.cells.length - voids.length,
    voids: voids.map((c) => ({ x: c.x, z: c.z })),
    sinks: sinks.map((c) => ({ x: c.x, z: c.z, y: c.y, name: c.name })),
    minY: heights.length ? Math.min(...heights) : null,
    maxY: heights.length ? Math.max(...heights) : null,
    materials,
    cells: data.cells,
  };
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

  if (allActive) {
    requested = await evaluate(`g.scenery.sectorMap.sectors.filter(s => s.kind === 'active' || s.kind === 'water').map(s => s.id)`);
    console.log(`all-active: ${requested.length} sectors`);
  }

  const sections = [];
  for (const sector of requested) {
    const data = await evaluate(`(()=>{
      const sector = '${sector}';
      const record = g.scenery.sectorMap.sectors.find(s => s.id === sector);
      if (!record) throw new Error('Unknown sector ' + sector);
      const b = record.bounds;
      const inset = ${INSET}, n = ${GRID};
      const minX = b.minX + inset, maxX = b.maxX - inset;
      const minZ = b.minZ + inset, maxZ = b.maxZ - inset;
      const stepX = (maxX - minX) / (n - 1), stepZ = (maxZ - minZ) / (n - 1);
      const scene = g.scene;
      // The city batch culls tiles 650 m from the camera. A survey camera can be
      // parked at the menu spawn, which hides this sector's whole tile group and
      // makes every ray answer with the base floor. Refresh the cull around the
      // sector centre first (Game.js:1228 does the same with the live camera).
      const centre = record.center;
      g.scenery.update(new T.Vector3(centre.x, 0, centre.z), 0, false);
      const sky = new Set([g.scenery.skyDome, g.scenery.skyGlow, g.scenery.horizon].filter(Boolean));
      const ray = new T.Raycaster();
      const down = new T.Vector3(0, -1, 0);
      const origin = new T.Vector3();
      // Only meshes are ground truth. Sprites and points are billboards: they
      // need a camera to raycast at all and would answer for empty space.
      const targets = [];
      scene.traverse((o) => { if (o.isMesh || o.isInstancedMesh) targets.push(o); });
      const visible = (o) => {
        for (let p = o; p; p = p.parent) if (p.visible === false) return false;
        return true;
      };
      const cells = [];
      for (let iz = 0; iz < n; iz += 1) {
        for (let ix = 0; ix < n; ix += 1) {
          const x = minX + stepX * ix, z = minZ + stepZ * iz;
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
            break; // intersectObjects is sorted near-to-far
          }
          if (!top) { cells.push({ x: +x.toFixed(1), z: +z.toFixed(1), hit: false }); continue; }
          const m = top.object.material;
          const colour = m && m.color && m.color.getHexString ? '#' + m.color.getHexString() : null;
          cells.push({
            x: +x.toFixed(1), z: +z.toFixed(1), hit: true,
            y: +top.point.y.toFixed(2),
            name: top.object.name || top.object.parent?.name || top.object.type,
            material: (m && (m.name || m.type)) || top.object.type,
            colour,
            distance: +top.distance.toFixed(1),
          });
        }
      }
      return { sector, bounds: { minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ }, cells };
    })()`);
    const summary = summarise(sector, data);
    fs.writeFileSync(path.join(OUT_DIR, `${sector}.json`), JSON.stringify(summary, null, 2));
    console.log(`${sector}: ${summary.hits}/${summary.probes} covered, ${summary.voids.length} voids, ${summary.sinks.length} below ${SINK_Y} m, y ${summary.minY}..${summary.maxY}`);
    if (summary.voids.length) console.log('  voids: ' + summary.voids.slice(0, 12).map((v) => `(${v.x},${v.z})`).join(' '));
    sections.push(summary);
  }

  const md = [];
  md.push('# Void probe', '');
  md.push(`Profile ${QUALITY} ${WIDTH}x${HEIGHT} · ${GRID}x${GRID} rays, ${INSET} m inset, from y ${TOP} · ${new Date().toISOString()}`, '');
  md.push('A cell is a void when no visible surface answers a downward ray; a cell is a');
  md.push(`sink when the top surface is below ${SINK_Y} m. Sky meshes (renderOrder <= ${SKY_RENDER_ORDER}) are ignored.`, '');
  md.push('| Sector | Probes | Covered | Voids | Below ' + SINK_Y + ' m | Surface y |');
  md.push('|---|---:|---:|---:|---:|---:|');
  for (const s of sections) {
    md.push(`| ${s.sector} | ${s.probes} | ${s.hits} | ${s.voids.length} | ${s.sinks.length} | ${s.minY} … ${s.maxY} |`);
  }
  md.push('');
  for (const s of sections) {
    md.push(`## ${s.sector}`, '');
    md.push('Materials: ' + Object.entries(s.materials).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => `${k} ×${v}`).join(', '), '');
    if (s.voids.length) {
      md.push('Voids:', '');
      for (const v of s.voids) md.push(`- (${v.x}, ${v.z})`);
      md.push('');
    }
    if (s.sinks.length) {
      md.push('Below the city plane:', '');
      for (const v of s.sinks) md.push(`- (${v.x}, ${v.z}) y ${v.y} — ${v.name}`);
      md.push('');
    }
    md.push(`**${s.sector}: ${s.voids.length === 0 && s.sinks.length === 0 ? 'PASS' : 'FAIL'}**`, '');
  }
  fs.writeFileSync(OUT_MD, md.join('\n'));
  console.log(`\nwrote ${path.relative(process.cwd(), OUT_MD)}`);
  if (sections.some((s) => s.voids.length || s.sinks.length)) process.exitCode = 1;
})()
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => {
    try { chrome.kill(); } catch {}
    try { server?.close(); } catch {}
  });
