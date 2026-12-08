// Tokyo: After Hours - sector sightline probe.
//
// A sector can pass the downward void grid and still expose a bare interior
// block from a road hundreds of metres away. This boots the game, casts
// eye-height rays from every road station within 300 m to a 6x6 floor grid,
// and cross-checks each visual hit by marching the same line against the
// collision solids at wheel height. A point counts as seen only when both
// tests agree. It also renders the strongest station view plus one view from
// outside each sector edge.
//
// Usage:
//   node artifacts/tokyo/sector-sightline.cjs G10
// Writes artifacts/tokyo/sectors/<SECTOR>/views/sightline.json and sight-*.jpg
// / edge-*.jpg. Keep these in views/ because sector-survey deletes top-level
// .jpg files on rerun.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const SECTOR = (process.argv[2] || '').toUpperCase();
if (!/^[A-N](?:0[1-9]|1[0-7])$/.test(SECTOR)) {
  console.error('usage: node artifacts/tokyo/sector-sightline.cjs <SECTOR>');
  process.exit(2);
}
const QUALITY = process.env.TOKYO_SURVEY_QUALITY || 'High';
const WIDTH = Number(process.env.TOKYO_SURVEY_WIDTH || 1280);
const HEIGHT = Number(process.env.TOKYO_SURVEY_HEIGHT || 720);
const OUT = path.join(__dirname, 'sectors', SECTOR, 'views');
fs.mkdirSync(OUT, { recursive: true });
const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader',
  '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`, '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-sight-')), 'about:blank',
], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });

let server, buf = '', seq = 0, sessionId;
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
    const message = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    if (message.id) { const call = pending.get(message.id); pending.delete(message.id); message.error ? call.reject(message.error) : call.resolve(message.result); }
  }
});
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, userGesture: true, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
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
  for (let i = 0; i < 260; i++) {
    await wait(500);
    const state = await evaluate('document.querySelector(".fatal-error")?.innerText || globalThis.__SLOP_DRIFT__?.state');
    if (state === 'menu') break;
    if (i === 120) throw new Error('Boot timeout');
    if (state && state !== 'loading') throw new Error(state);
  }
  await evaluate(`(async()=>{
    window.T = await import('/node_modules/.vite/deps/three.js');
    window.p = await import('/tests/autopilot.js');
    window.g = await p.ready(); p.attach();
    g.hud.loadingActive = false;
    g.renderer.setPixelRatio(1); g.renderer.setSize(${WIDTH}, ${HEIGHT}, false);
    g.canvas.width = ${WIDTH}; g.canvas.height = ${HEIGHT};
    return true;
  })()`);

  const summary = await evaluate(`(()=>{
    const rec = g.scenery.sectorMap.sectors.find(s => s.id === '${SECTOR}');
    // Road stations within 300 m of the sector rectangle, every 8 m.
    const stations = [];
    for (const road of g.world.roads) {
      for (let s = 0; s <= road.length; s += 8) {
        const f = road.frameAt(s, {});
        const dx = Math.max(rec.bounds.minX - f.x, 0, f.x - rec.bounds.maxX);
        const dz = Math.max(rec.bounds.minZ - f.z, 0, f.z - rec.bounds.maxZ);
        const d = Math.hypot(dx, dz);
        if (d <= 300) stations.push({ road: road.id, s: +s.toFixed(0), x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), d: +d.toFixed(1) });
      }
    }
    // 6x6 target grid on the sector floor, 24 m inset.
    const targets = [];
    for (let ix = 0; ix < 6; ix++) for (let iz = 0; iz < 6; iz++) {
      const x = rec.bounds.minX + 24 + ix * (rec.bounds.maxX - rec.bounds.minX - 48) / 5;
      const z = rec.bounds.minZ + 24 + iz * (rec.bounds.maxZ - rec.bounds.minZ - 48) / 5;
      targets.push({ x: +x.toFixed(1), z: +z.toFixed(1) });
    }
    // Hide the sky/basic backdrops so only real geometry blocks.
    const hidden = [g.scenery.skyDome, g.scenery.skyGlow, g.scenery.horizon].filter(Boolean);
    const vis = hidden.map(o => o.visible); hidden.forEach(o => { o.visible = false; });
    g.scenery.update(new T.Vector3(rec.center.x, 0, rec.center.z), 0, false);
    const ray = new T.Raycaster();
    const dir = new T.Vector3();
    // Collect only opaque mesh blockers; sprites/lines/sky are not sightline
    // blockers and some need extra raycaster state.
    const blockers = [];
    g.scene.traverse(o => {
      if (!(o.isMesh || o.isInstancedMesh) || !o.visible) return;
      if (o === g.scenery.skyDome || o === g.scenery.horizon || o === g.scenery.skyGlow) return;
      if (o.material && o.material.basic) return;
      blockers.push(o);
    });
    const hits = [];
    let visiblePoints = 0, blockerKinds = {};
    for (const t of targets) {
      let seen = null;
      for (const st of stations) {
        const dx = t.x - st.x, dz = t.z - st.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 12) continue;
        const origin = new T.Vector3(st.x, st.y + 1.5, st.z);
        dir.set(dx, 0.1 - (st.y + 1.5), dz).normalize();
        ray.set(origin, dir); ray.far = dist - 0.25;
        const hit = ray.intersectObjects(blockers, false).find(h => h.object.visible);
        if (!hit) { seen = st; break; }
        const kind = hit.object.isInstancedMesh ? 'instanced' : (hit.object.name || hit.object.type);
        blockerKinds[kind] = (blockerKinds[kind] || 0) + 1;
      }
      if (seen) { visiblePoints++; hits.push({ target: t, from: seen }); }
    }
    hidden.forEach((o, i) => { o.visible = vis[i]; });
    // Cross-check: march the same ray against the collision solids at eye
    // height. A visual-only gap that the player cannot walk through is not a
    // real opening, so both tests must agree for a sightline to count.
    const out = { hit: false, depth: 0, nx: 0, nz: 0 };
    for (const h of hits) {
      let solidBlocked = false;
      const st = h.from, t = h.target;
      const len = Math.hypot(t.x - st.x, t.z - st.z);
      for (let u = 6; u < len - 2; u += 2) {
        const x = st.x + (t.x - st.x) * u / len;
        const z = st.z + (t.z - st.z) * u / len;
        g.world.collideObstacle(x, 1.2, z, 0.25, out);
        if (out.hit) { solidBlocked = true; break; }
      }
      h.solidBlocked = solidBlocked;
    }
    const clear = hits.filter(h => !h.solidBlocked).length;
    return { sector: '${SECTOR}', stations: stations.length, targets: targets.length, visiblePoints, clearPoints: clear, stationRange: stations.length ? [Math.min(...stations.map(s => s.d)), Math.max(...stations.map(s => s.d))] : [], hits, blockerKinds, blockers: blockers.length };
  })()`);
  console.log(JSON.stringify(summary, null, 1));
  fs.writeFileSync(path.join(OUT, 'sightline.json'), JSON.stringify(summary, null, 1));

  // Ground stills. One for each distinct station that claims a clear
  // sightline (looking at the floor point it saw), plus the nearest road point
  // outside each edge looking at the sector centre.
  const sources = new Map();
  for (const h of summary.hits.filter(h => !h.solidBlocked)) {
    const key = h.from.road + '@' + h.from.s;
    if (!sources.has(key)) sources.set(key, { from: h.from, to: h.target, n: 0 });
    sources.get(key).n += 1;
  }
  const poses = [...sources.values()].sort((a, b) => b.n - a.n).slice(0, 4)
    .map((s, i) => ({ name: 'sight-' + (i + 1), from: s.from, to: s.to, targets: s.n }));
  const edgeViews = await evaluate(`(()=>{
    const rec = g.scenery.sectorMap.sectors.find(s => s.id === '${SECTOR}');
    const out = [];
    const edges = [
      { name: 'edge-n', x: rec.center.x, z: rec.bounds.minZ },
      { name: 'edge-s', x: rec.center.x, z: rec.bounds.maxZ },
      { name: 'edge-w', x: rec.bounds.minX, z: rec.center.z },
      { name: 'edge-e', x: rec.bounds.maxX, z: rec.center.z },
    ];
    for (const e of edges) {
      let best = null;
      for (const road of g.world.roads) for (let s = 0; s <= road.length; s += 4) {
        const f = road.frameAt(s, {});
        const d = Math.hypot(f.x - e.x, f.z - e.z);
        if (!best || d < best.d) best = { d: +d.toFixed(1), x: f.x, y: f.y, z: f.z, road: road.id, s };
      }
      out.push({ name: e.name, from: best, to: { x: rec.center.x, z: rec.center.z } });
    }
    return out;
  })()`);
  poses.push(...edgeViews);

  for (const pose of poses) {
    const info = await evaluate(`(()=>{
      const from = ${JSON.stringify(pose.from)}, to = ${JSON.stringify(pose.to)};
      p.look([from.x, from.y + 1.6, from.z], [to.x, 0.6 + (from.y || 0), to.z]);
      const info = g.renderer.info.render;
      return { calls: info.calls, triangles: info.triangles, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);
    fs.writeFileSync(path.join(OUT, pose.name + '.jpg'), Buffer.from(info.data.split(',')[1], 'base64'));
    console.log(pose.name, 'from', pose.from.road ?? '-', pose.from.s ?? '-', pose.from.x, pose.from.z, 'to', pose.to.x, pose.to.z, info.calls, info.triangles);
  }

  server.close();
  chrome.kill();
  process.exit(0);
})().catch((error) => {
  console.error(error);
  try { server?.close(); } catch {}
  try { chrome.kill(); } catch {}
  process.exit(1);
});
