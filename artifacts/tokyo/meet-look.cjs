// One-off inspection of the Midnight Auto Meet bay: a close still plus the exact
// solids whose footprint contains a registered meet-car centre.
//
// Usage: node artifacts/tokyo/meet-look.cjs
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = 'High';
const WIDTH = 1280, HEIGHT = 720;
const OUT = path.join(__dirname, 'meet-look.jpg');
const OUT_JSON = path.join(__dirname, 'meet-look.json');

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });
const chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new', '--autoplay-policy=no-user-gesture-required', '--enable-unsafe-swiftshader',
  '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe',
  `--window-size=${WIDTH},${HEIGHT}`,
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-meet-')), 'about:blank',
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

  const data = await evaluate(`(()=>{
    const road = g.world.roads[0];
    const solids = g.world.tokyoSolids;
    const entries = g.scenery.placement.entries.filter(e => e.category === 'meet-car');
    const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
    const dist = (s,x,z) => {
      const dx=x-s.p.x, dz=z-s.p.z;
      if(s.box){ const u=dx*s.box.tx+dz*s.box.tz, v=-dx*s.box.tz+dz*s.box.tx;
        return Math.hypot(u-clamp(u,-s.box.length,s.box.length), v-clamp(v,-s.box.width,s.box.width)); }
      return Math.max(0, Math.hypot(dx,dz)-s.r);
    };
    const cars = entries.map(e => ({
      x:+e.x.toFixed(2), z:+e.z.toFixed(2), baseY:+e.baseY.toFixed(2),
      nearby: solids.map(s => ({ s, d: dist(s, e.x, e.z) })).filter(o => o.d <= 0.05).map(({s}) => ({
        x:+s.p.x.toFixed(2), z:+s.p.z.toFixed(2), y:+s.p.y.toFixed(2), h:+s.h.toFixed(2),
        box: s.box ? { length:+(s.box.length*2).toFixed(1), width:+(s.box.width*2).toFixed(1), yaw:+(Math.atan2(s.box.tz,s.box.tx)*180/Math.PI).toFixed(0) } : null,
        r: s.r ?? null,
      })),
    }));
    // Stand on the racing line before the bay and look into it.
    const a = road.frameAt(3640, {});
    const b = road.frameAt(3742, {});
    const tx = b.x - 13 * b.rx, tz = b.z - 13 * b.rz;
    const info = p.look([a.x, a.y + 2.2, a.z], [tx, b.y + 1.1, tz]);
    return { cars, info, data: g.canvas.toDataURL('image/jpeg', 0.92) };
  })()`);

  fs.writeFileSync(OUT, Buffer.from(data.data.split(',')[1], 'base64'));
  fs.writeFileSync(OUT_JSON, JSON.stringify({ cars: data.cars, info: data.info }, null, 2));
  console.log(JSON.stringify(data.cars, null, 2));
  console.log('wrote', path.relative(process.cwd(), OUT));
})()
  .catch((e) => { console.error(e); process.exitCode = 1; })
  .finally(() => { try { chrome.kill(); } catch {} try { server?.close(); } catch {} });
