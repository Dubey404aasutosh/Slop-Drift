// Decide the two dropped corner aprons objectively.
//
// For each corner: a 13x13 downward ray grid over the 5.6 m disc plus one
// top-down plate. Reports the topmost visible surface at every cell, so bare
// base floor (-0.38 m) is distinguishable from pavement (~0.05 m) and from a
// missing surface.
//
// Usage: node artifacts/tokyo/corner-probe.cjs
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = 'High';
const WIDTH = 1280, HEIGHT = 720;
const GRID = 13;
const RADIUS = 3.4;
const TOP = 60;
const CORNERS = [
  { name: 'f13-dropped', x: 901.0, z: 486.9, lap: 2.73 },
  { name: 'g13-dropped', x: 989.7, z: 553.6, lap: 3.21 },
  { name: 'control', x: 921.4, z: 517.0, lap: null },
];

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader',
  '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`,
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-corner-probe-')), 'about:blank',
], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });

let server, sessionId, seq = 0, buf = '';
const pending = new Map();
function send(method, params = {}, session = sessionId) {
  return new Promise((resolve, reject) => {
    pending.set(++seq, { resolve, reject });
    chrome.stdio[3].write(JSON.stringify({ id: seq, method, params, sessionId: session }) + '\0');
  });
}
chrome.stdio[4].on('data', (chunk) => {
  buf += chunk; let i;
  while ((i = buf.indexOf('\0')) >= 0) {
    const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    if (m.id) { const c = pending.get(m.id); pending.delete(m.id); m.error ? c.reject(m.error) : c.resolve(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') console.error(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  }
});
async function evaluate(expression) {
  const r = await send('Runtime.evaluate', { expression, userGesture: true, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  server = await (await import('vite')).createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } });
  await server.listen();
  const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
  const { targetInfos } = await send('Target.getTargets');
  sessionId = (await send('Target.attachToTarget', { targetId: targetInfos.find((t) => t.type === 'page').targetId, flatten: true })).sessionId;
  await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
  await send('Network.setBlockedURLs', { urls: ['https://*', 'wss://*'] });
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `localStorage.setItem('slop-drift-settings-v2', JSON.stringify({map:'tokyo',quality:'${QUALITY}',startGate:false,timeOfDay:'night'}))`,
  });
  await send('Page.navigate', { url: origin });
  for (let i = 0; i < 260; i += 1) {
    await wait(500);
    const s = await evaluate('document.querySelector(".fatal-error")?.innerText || globalThis.__SLOP_DRIFT__?.state');
    if (s === 'menu') break;
    if (s && s !== 'loading') throw new Error(s);
  }
  await evaluate(`(async()=>{ window.T=await import('/node_modules/.vite/deps/three.js'); window.p=await import('/tests/autopilot.js'); window.g=await p.ready(); p.attach(); g.hud.loadingActive=false; return true; })()`);

  const results = [];
  for (const c of CORNERS) {
    const data = await evaluate(`(()=>{
      const cx = ${c.x}, cz = ${c.z};
      // The city batch culls 180 m tiles 650 m from the camera (Game.js:1228).
      // Move the camera onto the corner and refresh the cull before any ray, or
      // this corner's tile group is invisible and reads as a hole.
      p.look([cx, 34, cz + 0.01], [cx, 0, cz]);
      g.scenery.update(g.cameraRig.camera.position, 0);
      const n = ${GRID}, radius = ${RADIUS}, top = ${TOP};
      const sky = new Set([g.scenery.skyDome, g.scenery.skyGlow, g.scenery.horizon].filter(Boolean));
      const targets = [];
      g.scene.traverse((o) => { if (o.isMesh || o.isInstancedMesh) targets.push(o); });
      const visible = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false) return false; return true; };
      const ray = new T.Raycaster();
      const down = new T.Vector3(0, -1, 0);
      const origin = new T.Vector3();
      const cells = [];
      for (let iz = 0; iz < n; iz += 1) {
        for (let ix = 0; ix < n; ix += 1) {
          const x = cx - radius + (2 * radius * ix) / (n - 1);
          const z = cz - radius + (2 * radius * iz) / (n - 1);
          if (Math.hypot(x - cx, z - cz) > radius + 0.2) { cells.push({ x: +x.toFixed(2), z: +z.toFixed(2), off: true }); continue; }
          origin.set(x, top, z);
          ray.set(origin, down);
          ray.far = top + 100;
          const hits = ray.intersectObjects(targets, false);
          let hit = null;
          for (const h of hits) {
            if (sky.has(h.object) || (h.object.renderOrder ?? 0) <= -1000 || !visible(h.object)) continue;
            hit = h; break;
          }
          if (!hit) { cells.push({ x: +x.toFixed(2), z: +z.toFixed(2), hit: false }); continue; }
          const m = hit.object.material;
          cells.push({
            x: +x.toFixed(2), z: +z.toFixed(2), hit: true,
            y: +hit.point.y.toFixed(2),
            name: hit.object.name || hit.object.parent?.name || hit.object.type,
            material: (m && (m.name || m.type)) || hit.object.type,
            colour: m && m.color && m.color.getHexString ? '#' + m.color.getHexString() : null,
          });
        }
      }
      const plate = g.canvas.toDataURL('image/jpeg', 0.94);
      const tiles = g.scenery.kit.tiles.filter((t) => t.visible).length;
      return { cells, plate, tiles };
    })()`);
    fs.writeFileSync(path.join(__dirname, `corner-${c.name}-top.jpg`), Buffer.from(data.plate.split(',')[1], 'base64'));
    const cells = data.cells;
    const inside = cells.filter((v) => !v.off);
    const missed = inside.filter((v) => v.hit === false);
    const hist = {};
    for (const v of inside) {
      if (!v.hit) continue;
      const k = v.y.toFixed(2);
      hist[k] = (hist[k] || 0) + 1;
    }
    const low = inside.filter((v) => v.hit && v.y < -0.15);
    results.push({ ...c, cells: inside.length, missed: missed.length, low: low.length, hist, tiles: data.tiles, plate: `corner-${c.name}-top.jpg`, details: inside });
    console.log(`${c.name}: ${inside.length} cells, ${missed.length} no-hit, ${low.length} below -0.15 m, ${data.tiles} tiles visible`);
    console.log('  heights: ' + Object.entries(hist).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k, v]) => `${k} m x${v}`).join(', '));
    const gridRows = [];
    for (let iz = GRID - 1; iz >= 0; iz -= 1) {
      let row = '';
      for (let ix = 0; ix < GRID; ix += 1) {
        const v = cells[iz * GRID + ix];
        row += v.off ? ' ' : !v.hit ? '?' : v.y < -0.15 ? 'X' : v.y < -0.02 ? 'o' : v.y < 0.12 ? '.' : v.y < 1 ? '+' : '#';
      }
      gridRows.push(row);
    }
    console.log(gridRows.map((r) => '  ' + r).join('\n'));
  }
  fs.writeFileSync(path.join(__dirname, 'corner-probe.json'), JSON.stringify({ corners: results, radius: RADIUS, grid: GRID }, null, 2));
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { try { chrome.kill(); } catch {} try { server?.close(); } catch {} });
