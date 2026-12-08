// Photograph the two corner aprons the placement pass dropped, next to a
// surviving control, to decide whether a bare quadrant reads as a defect.
//
// Usage: node artifacts/tokyo/corner-look.cjs
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = 'High';
const WIDTH = 1280, HEIGHT = 720;
const DROPPED = [
  { name: 'f13-dropped', x: 901.0, z: 486.9, lap: 2.73 },
  { name: 'g13-dropped', x: 989.7, z: 553.6, lap: 3.21 },
];

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader',
  '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`,
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-corner-')), 'about:blank',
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

  // A surviving apron near F13, for a like-for-like control.
  const all = await evaluate(`g.world.tokyoPavements.filter(p => p.hl === 2.7 && p.hw === 2.7).map(a=>({x:+a.x.toFixed(1),z:+a.z.toFixed(1),y:+a.y.toFixed(2)}))`);
  const isDropped = (a) => DROPPED.some((d) => Math.hypot(a.x - d.x, a.z - d.z) < 3);
  const control = all
    .filter((a) => !isDropped(a))
    .sort((a, b) => Math.hypot(a.x - 901, a.z - 486.9) - Math.hypot(b.x - 901, b.z - 486.9))[0];

  const shots = [
    ...DROPPED.map((d) => ({ ...d, y: 0.155 })),
    { name: 'control', x: control.x, z: control.z, y: control.y, lap: null },
  ];
  const report = [];
  for (const s of shots) {
    const out = await evaluate(`(()=>{
      const cx = ${s.x}, cy = ${s.y}, cz = ${s.z};
      // Stand on the carriageway side, not on a fixed diagonal: each corner's
      // building sits on a different quadrant, and a fixed +9/+9 offset put the
      // G13 camera inside its corner block. Use the nearest road's centreline as
      // the open direction.
      const q = {};
      let road = null, near = 0, best = 1e9;
      for (const r of g.world.roads) {
        if (!r.locate(cx, cz, q)) continue;
        if (q.distance < best) { best = q.distance; road = r; near = Math.max(0, Math.min(r.length - 0.01, q.s)); }
      }
      let dx = 1, dz = 0;
      if (road) {
        const f = road.frameAt(near, {});
        dx = f.x - cx; dz = f.z - cz;
        const len = Math.hypot(dx, dz);
        if (len > 0.05) { dx /= len; dz /= len; } else { dx = 1; dz = 0; }
      }
      const views = [
        { tag: 'close', from: [cx + dx * 9, 2.6, cz + dz * 9], to: [cx, cy + 0.1, cz] },
        { tag: 'wide', from: [cx + dx * 26, 22, cz + dz * 26], to: [cx, cy, cz] },
      ];
      const frames = {};
      for (const v of views) {
        p.look(v.from, v.to);
        frames[v.tag] = g.canvas.toDataURL('image/jpeg', 0.92);
      }
      return frames;
    })()`);
    for (const tag of ['close', 'wide']) {
      fs.writeFileSync(path.join(__dirname, `corner-${s.name}-${tag}.jpg`), Buffer.from(out[tag].split(',')[1], 'base64'));
    }
    report.push({ name: s.name, x: s.x, z: s.z, lap: s.lap, files: [`corner-${s.name}-close.jpg`, `corner-${s.name}-wide.jpg`] });
  }
  fs.writeFileSync(path.join(__dirname, 'corner-look.json'), JSON.stringify({ control, shots: report }, null, 2));
  console.log(JSON.stringify({ control, shots: report }, null, 2));
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { try { chrome.kill(); } catch {} try { server?.close(); } catch {} });
