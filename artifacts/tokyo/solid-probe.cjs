// Tokyo: After Hours — FR-003 collision contract probe.
//
// FR-003: every physical prop must be a collision solid, indexed before the
// world is playable, so it is neither drive-through geometry nor an invisible
// blocker.
//
// This boots the real game once and checks the contract in both directions:
//
//   1. Indexed -> answers. Every solid in world.tokyoSolids must answer
//      collideObstacle() at its own footprint and return *itself*. A solid that
//      cannot be found by the query is collidable in name only.
//   2. Prop -> solid. Every registered prop footprint is matched against the
//      indexed solids. Those that own a solid must answer the query inside that
//      footprint. Those that own none are reported per category: a visual-only
//      prop is a deliberate choice, but it must be visible in the record rather
//      than implied physical by the registry.
//
// The probe uses wheel height (base + 0.65 m) because that is where a car meets
// a prop, and a solid that exists only above the roofline is still drive-through.
//
// Usage: node artifacts/tokyo/solid-probe.cjs
// Writes artifacts/tokyo/solid-probe.json and .md
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const QUALITY = process.env.TOKYO_SURVEY_QUALITY || 'High';
const WIDTH = Number(process.env.TOKYO_SURVEY_WIDTH || 1280);
const HEIGHT = Number(process.env.TOKYO_SURVEY_HEIGHT || 720);
const OUT_JSON = path.join(__dirname, 'solid-probe.json');
const OUT_MD = path.join(__dirname, 'solid-probe.md');
const WHEEL = 0.65;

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
  '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-solid-probe-')),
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
    window.p = await import('/tests/autopilot.js');
    window.g = await p.ready();
    p.attach();
    g.hud.loadingActive = false;
    return true;
  })()`);

  const result = await evaluate(`(()=>{
    const WHEEL = ${WHEEL};
    const city = g.scenery;
    const world = g.world;
    const entries = city.placement.entries;
    const solids = world.tokyoSolids;
    const q = {};
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const finite = (v) => typeof v === 'number' && Number.isFinite(v);

    // Closest point on a solid's horizontal footprint to (x, z).
    function distanceToSolid(s, x, z) {
      const dx = x - s.p.x, dz = z - s.p.z;
      if (s.box) {
        const u = dx * s.box.tx + dz * s.box.tz;
        const v = -dx * s.box.tz + dz * s.box.tx;
        const cu = clamp(u, -s.box.length, s.box.length);
        const cv = clamp(v, -s.box.width, s.box.width);
        return Math.hypot(u - cu, v - cv);
      }
      return Math.max(0, Math.hypot(dx, dz) - s.r);
    }

    // Does the solid physically exist at wheel height for this prop base?
    function reachesWheelHeight(s, baseY) {
      const y = baseY + WHEEL;
      if (s.box) return y >= s.p.y - 1e-6 && y <= s.p.y + s.h + 1e-6;
      return y >= s.p.y - 1.8 && y <= s.p.y + s.h + 1e-6;
    }

    // Probe points inside a solid's own footprint. A cylinder's exact centre is
    // skipped by collideObstacle (d > 0.001), so sample inside it instead.
    function probePoints(s) {
      const pts = [];
      if (s.box) {
        const tl = Math.max(0.02, s.box.length * 0.5), tw = Math.max(0.02, s.box.width * 0.5);
        for (const [a, b] of [[0, 0], [tl, 0], [-tl, 0], [0, tw], [0, -tw]]) {
          pts.push({ x: s.p.x + a * s.box.tx - b * s.box.tz, z: s.p.z + a * s.box.tz + b * s.box.tx });
        }
      } else {
        const r = Math.max(0.02, s.r * 0.5);
        pts.push({ x: s.p.x + r, z: s.p.z }, { x: s.p.x - r, z: s.p.z },
          { x: s.p.x, z: s.p.z + r }, { x: s.p.x, z: s.p.z - r });
      }
      return pts;
    }

    // ---- 1. every indexed solid answers at its own footprint --------------
    const indexed = { probed: solids.length, self: 0, masked: 0, missed: 0, notIndexed: 0, details: [] };
    for (const s of solids) {
      // Exact index membership: the bucket the solid hashes to must contain it.
      // Identity through collideObstacle() is not enough on its own, because a
      // larger neighbouring box can win the depth contest at the same point.
      const key = (Math.floor(s.p.x / 32) + 512) * 2048 + Math.floor(s.p.z / 32) + 512;
      const bucket = world.tokyoObstacleHash?.get(key);
      if (!bucket || !bucket.includes(s)) {
        indexed.notIndexed += 1;
        if (indexed.details.length < 40) indexed.details.push({ x: +s.p.x.toFixed(1), z: +s.p.z.toFixed(1), y: +s.p.y.toFixed(1), h: +s.h.toFixed(1), reason: 'absent from its collision bucket' });
      }
      const y = s.box
        ? clamp(s.p.y + Math.min(WHEEL, s.h * 0.5), s.p.y, s.p.y + s.h)
        : clamp(s.p.y + Math.min(WHEEL, s.h * 0.5), s.p.y - 1.8, s.p.y + s.h);
      let hit = null, self = false;
      for (const pt of probePoints(s)) {
        world.collideObstacle(pt.x, y, pt.z, 0.5, q);
        if (q.hit) {
          hit = q.solid || hit;
          if (q.solid === s) { self = true; break; }
        }
      }
      if (self) indexed.self += 1;
      else if (hit) {
        indexed.masked += 1;
        if (indexed.details.length < 40) indexed.details.push({ x: +s.p.x.toFixed(1), z: +s.p.z.toFixed(1), y: +s.p.y.toFixed(1), h: +s.h.toFixed(1), reason: 'another solid answers here' });
      } else {
        indexed.missed += 1;
        if (indexed.details.length < 40) indexed.details.push({ x: +s.p.x.toFixed(1), z: +s.p.z.toFixed(1), y: +s.p.y.toFixed(1), h: +s.h.toFixed(1), reason: 'no collision answer' });
      }
    }

    // ---- 2. every registered collidable prop owns an answering solid ------
    const byCategory = new Map();
    const unowned = [];
    const propChecks = { entries: 0, collidable: 0, withSolid: 0, withoutSolid: 0, solidsMatched: 0, self: 0, missed: 0, visualOnSolid: 0, details: [] };
    for (const e of entries) {
      const baseY = finite(e.baseY) ? e.baseY : 0;
      // A prop's own collider is built at its registration point. Requiring the
      // solid to contain that point rejects a frontage that merely stands 0.3 m
      // away, which is how a 2.2 m meet-car disc used to look collidable.
      const matched = [];
      for (const s of solids) {
        if (distanceToSolid(s, e.x, e.z) > 0.05) continue;
        if (!reachesWheelHeight(s, baseY)) continue;
        matched.push(s);
      }
      const cat = byCategory.get(e.category) ||
        { category: e.category, entries: 0, collidable: 0, withSolid: 0, withoutSolid: 0, solids: 0 };
      cat.entries += 1;
      propChecks.entries += 1;
      const gated = e.collides === true;
      if (gated) { cat.collidable += 1; propChecks.collidable += 1; }
      if (!matched.length) {
        cat.withoutSolid += 1;
        propChecks.withoutSolid += 1;
        if (gated) {
          propChecks.missed += 1;
          if (propChecks.details.length < 40) propChecks.details.push({ category: e.category, x: +e.x.toFixed(1), z: +e.z.toFixed(1), solids: 0, reason: 'declared collidable but no solid contains its footprint' });
        } else if (unowned.length < 60) {
          unowned.push({ category: e.category, x: +e.x.toFixed(1), z: +e.z.toFixed(1), baseY: +baseY.toFixed(1), height: +e.height.toFixed(1), radius: +e.radius.toFixed(2) });
        }
      } else {
        cat.withSolid += 1;
        propChecks.withSolid += 1;
        cat.solids += matched.length;
        propChecks.solidsMatched += matched.length;
        // At least one matched solid must be findable by the query inside this
        // prop's footprint, otherwise the prop is still drive-through.
        let ok = false;
        for (const s of matched) {
          const y = s.box
            ? clamp(baseY + WHEEL, s.p.y, s.p.y + s.h)
            : clamp(baseY + WHEEL, s.p.y - 1.8, s.p.y + s.h);
          for (const pt of probePoints(s)) {
            world.collideObstacle(pt.x, y, pt.z, 0.5, q);
            if (q.hit && q.solid === s) { ok = true; break; }
          }
          if (ok) break;
        }
        if (gated) {
          if (ok) propChecks.self += 1;
          else {
            propChecks.missed += 1;
            if (propChecks.details.length < 40) propChecks.details.push({ category: e.category, x: +e.x.toFixed(1), z: +e.z.toFixed(1), solids: matched.length, reason: 'solid exists but does not answer inside the footprint' });
          }
        } else if (ok) propChecks.visualOnSolid += 1;
      }
      byCategory.set(e.category, cat);
    }

    const report = city.sectorReport();
    return {
      quality: g.settings?.quality || '${QUALITY}',
      wheel: WHEEL,
      solids: indexed,
      props: propChecks,
      categories: [...byCategory.values()].sort((a, b) => b.entries - a.entries),
      unowned,
      counts: {
        indexedSolids: solids.length,
        physicalCount: report.physicalCount,
        solidCount: report.solidCount,
        registered: report.registeredCount,
        registeredPhysical: report.registeredPhysicalCount,
        registeredCollidable: report.registeredCollidableCount,
      },
    };
  })()`);

  fs.writeFileSync(OUT_JSON, JSON.stringify(result, null, 2));

  const md = [];
  const c = result.counts;
  const s = result.solids;
  const p = result.props;
  const pass = s.missed === 0 && s.notIndexed === 0 && p.missed === 0 && c.indexedSolids === c.physicalCount && c.physicalCount === c.solidCount;
  md.push('# FR-003 collision contract probe', '');
  md.push(`Profile ${result.quality} ${WIDTH}x${HEIGHT} · wheel height +${WHEEL} m · ${new Date().toISOString()}`, '');
  md.push('**Gate:** every indexed solid is present in its collision bucket and answers ');
  md.push('`collideObstacle` at its own footprint; every prop declared `collides` owns an');
  md.push('answering solid inside its footprint; indexed solid count equals the collider count.', '');
  md.push('## Indexed solids', '');
  md.push('| Solids | In its bucket | Answer as self | Masked by a neighbour | No answer |');
  md.push('|---:|---:|---:|---:|---:|');
  md.push(`| ${s.probed} | ${s.probed - s.notIndexed} | ${s.self} | ${s.masked} | ${s.missed} |`, '');
  md.push('## Registered props', '');
  md.push(`- footprints: **${p.entries}**, declared collidable: **${p.collidable}**, visual-only: **${p.entries - p.collidable}**`);
  md.push(`- collidable footprints with an answering solid: **${p.self}**, failing: **${p.missed}**`);
  md.push(`- visual-only footprints that happen to sit on a solid: **${p.visualOnSolid}** (informational)`);
  md.push(`- indexed solids: **${c.indexedSolids}**, ` + '`physicalCount` ' + `**${c.physicalCount}**, ` + '`solidCount` ' + `**${c.solidCount}**, ` + '`registeredCollidable` ' + `**${c.registeredCollidable}**`, '');
  md.push('## By category', '');
  md.push('| Category | Footprints | Declared collidable | With solid | Visual-only | Matched solids |');
  md.push('|---|---:|---:|---:|---:|---:|');
  for (const cat of result.categories) {
    md.push(`| ${cat.category} | ${cat.entries} | ${cat.collidable} | ${cat.withSolid} | ${cat.withoutSolid} | ${cat.solids} |`);
  }
  md.push('');
  if (s.details.length) {
    md.push('## Solids that did not answer', '');
    for (const d of s.details) md.push(`- (${d.x}, ${d.z}) y ${d.y} h ${d.h}: ${d.reason}`);
    md.push('');
  }
  if (p.details.length) {
    md.push('## Props whose solid did not answer', '');
    for (const d of p.details) md.push(`- ${d.category} (${d.x}, ${d.z}), ${d.solids} matched: ${d.reason}`);
    md.push('');
  }
  md.push(`**Verdict: ${pass ? 'PASS' : 'FAIL'}**`, '');
  fs.writeFileSync(OUT_MD, md.join('\n'));
  console.log(md.join('\n'));
  if (!pass) process.exitCode = 1;
})()
  .catch((error) => { console.error(error); process.exitCode = 1; })
  .finally(() => {
    try { chrome.kill(); } catch {}
    try { server?.close(); } catch {}
  });
