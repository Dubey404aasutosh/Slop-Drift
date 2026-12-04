// Tokyo: After Hours — ten-zone batch survey.
//
// One browser boot audits every member sector of an acceptance zone:
//   - the structural probe set (road stations, wheel lines, barriers, deck
//     edges, terminal ends, parking slots, surface mismatches, off-road)
//   - the 17x17 downward void grid (same geometry as void-probe.cjs)
//   - the FR-003 slice for solids owned by the sector
//   - placement counts and road intrusions from the live registry
//   - three stills: clay plan, oblique overview, eye-level street
//   - a per-sector contact sheet, a zone contact sheet, a verdict draft and a
//     zone rollup.
//
// This is batch triage evidence, not final acceptance. A sector still needs its
// own sector-survey.cjs, void-probe.cjs, sector-sightline.cjs and
// solid-probe.cjs run at the same HEAD before a verdict.md can be written.
//
// Usage:
//   node artifacts/tokyo/zone-survey.cjs Z01
//   node artifacts/tokyo/zone-survey.cjs Z01 --dry
//   TOKYO_ZONE_ONLY=K07,L07 node artifacts/tokyo/zone-survey.cjs Z01
//
// Writes artifacts/tokyo/zones/<ZONE>/ and refreshes the surveyed sectors'
// views/zone/ stills plus zone-survey/verdict-draft files. The batch stills
// stay out of the sector root so sector-survey.cjs can keep owning
// top/clay/plan/overview without either tool deleting the other's evidence.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const SECTORS = path.join(__dirname, 'sectors');
const ZONES = path.join(__dirname, 'zones');
const VOID = path.join(__dirname, 'void');

const ZONE_ID = (process.argv[2] || 'Z01').toUpperCase();
const DRY = process.argv.includes('--dry');
const ONLY = (process.env.TOKYO_ZONE_ONLY || '')
  .split(',')
  .map((s) => s.trim().toUpperCase())
  .filter(Boolean);
const QUALITY = process.env.TOKYO_SURVEY_QUALITY || 'High';
const WIDTH = Number(process.env.TOKYO_SURVEY_WIDTH || 1280);
const HEIGHT = Number(process.env.TOKYO_SURVEY_HEIGHT || 720);
const GRID = 17;
const INSET = 19;
const TOP = 300;
const SKY_RENDER_ORDER = -1000;
const SINK_Y = -1.5;
const SLOT_FAIL = 0.5;
const SLOT_REVIEW = 0.22;
const PERF = Object.freeze({ calls: 900, triangles: 750000 });

const cache = path.resolve('node_modules/.cache');
fs.mkdirSync(cache, { recursive: true });

let server;
let chrome;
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

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function evaluate(expression) {
  const result = await send('Runtime.evaluate', {
    expression,
    userGesture: true,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}

function writeImage(dir, name, data) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, name + '.jpg'), Buffer.from(data.split(',')[1], 'base64'));
}

function cleanSector(id) {
  const dir = path.join(SECTORS, id);
  if (!fs.existsSync(dir)) return;
  // Never touch the sector-root stills: sector-survey.cjs owns top/clay/plan/
  // overview there. Only the batch's own evidence is replaced.
  for (const name of ['zone-survey.json', 'verdict-draft.md']) {
    const file = path.join(dir, name);
    if (fs.existsSync(file)) fs.unlinkSync(file);
  }
  const batch = path.join(dir, 'views', 'zone');
  if (fs.existsSync(batch)) {
    for (const name of fs.readdirSync(batch)) {
      if (name.endsWith('.jpg')) fs.unlinkSync(path.join(batch, name));
    }
  }
}

function summariseVoid(id, record, data) {
  const voids = data.cells.filter((c) => c.hit === false);
  const sinks = data.cells.filter((c) => c.hit && c.y < SINK_Y);
  const heights = data.cells.filter((c) => c.hit).map((c) => c.y);
  const materials = {};
  for (const c of data.cells) {
    if (c.hit) materials[c.material || 'unnamed'] = (materials[c.material || 'unnamed'] || 0) + 1;
  }
  return {
    sector: id,
    bounds: record.bounds,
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

function gateSector(sector) {
  const structure = {
    samples: sector.probes.reduce((n, p) => n + p.samples, 0),
    obstacles: sector.probes.flatMap((p) => p.clearance.filter((h) => h.kind === 'obstacle').map((h) => ({ road: p.roadId, ...h }))),
    barrierHits: sector.probes.flatMap((p) => p.barrier.map((h) => ({ road: p.roadId, ...h }))),
    edgeGaps: sector.probes.flatMap((p) => p.edgeGap.map((h) => ({ road: p.roadId, ...h }))),
    heightMismatches: sector.probes.flatMap((p) => p.height.map((h) => ({ road: p.roadId, ...h }))),
    offRoad: sector.probes.reduce((n, p) => n + p.offRoad, 0),
    surfaceMismatches: sector.probes.reduce((n, p) => n + (p.surfaceMismatches || 0), 0),
    terminalGaps: sector.terminals.filter((t) => t.hits.some((h) => !h.hit)).map((t) => ({ road: t.roadId, end: t.label })),
    barrierMisses: sector.barriers.flatMap((b) => b.misses.map((m) => ({ road: b.roadId, ...m }))),
    slotFailures: sector.slots.filter((s) => s.maxGap > SLOT_FAIL).map((s) => ({ x: s.x, z: s.z, gap: s.maxGap })),
    slotReviews: sector.slots.filter((s) => s.maxGap > SLOT_REVIEW && s.maxGap <= SLOT_FAIL).map((s) => ({ x: s.x, z: s.z, gap: s.maxGap })),
  };
  structure.pass =
    structure.obstacles.length === 0 &&
    structure.barrierHits.length === 0 &&
    structure.edgeGaps.length === 0 &&
    structure.heightMismatches.length === 0 &&
    structure.offRoad === 0 &&
    structure.terminalGaps.length === 0 &&
    structure.barrierMisses.length === 0 &&
    structure.slotFailures.length === 0;

  const voidGate = {
    pass: sector.void.voids.length === 0 && sector.void.sinks.length === 0,
    probes: sector.void.probes,
    hits: sector.void.hits,
    voids: sector.void.voids.length,
    sinks: sector.void.sinks.length,
    minY: sector.void.minY,
    maxY: sector.void.maxY,
  };

  const placement = {
    pass: sector.map.physicalCount === sector.map.solidCount && sector.placement.sectorIntrusions === 0,
    physicalCount: sector.map.physicalCount,
    solidCount: sector.map.solidCount,
    registered: sector.placement.registered,
    registeredPhysical: sector.placement.registeredPhysical,
    registeredCollidable: sector.placement.registeredCollidable,
    sectorIntrusions: sector.placement.sectorIntrusions,
    roadIntrusions: sector.placement.roadIntrusions,
  };

  const fr003 = {
    pass: sector.fr003.missed === 0 && sector.fr003.notIndexed === 0,
    probed: sector.fr003.probed,
    self: sector.fr003.self,
    masked: sector.fr003.masked,
    missed: sector.fr003.missed,
    notIndexed: sector.fr003.notIndexed,
    details: sector.fr003.details,
  };

  const views = sector.views.map((v) => ({
    name: v.name,
    calls: v.calls,
    triangles: v.triangles,
    over: (v.calls ?? 0) > PERF.calls || (v.triangles ?? 0) > PERF.triangles,
  }));
  const perf = {
    pass: true,
    review: views.filter((v) => v.over).map((v) => v.name),
    ceiling: { calls: PERF.calls, triangles: PERF.triangles },
    views,
  };

  const gates = { structure, void: voidGate, placement, fr003, perf };
  const blocked = Object.entries({ structure, void: voidGate, placement, fr003 }).filter(([, g]) => !g.pass).map(([k]) => k);
  return {
    gates,
    blocked,
    status: blocked.length ? 'blocked' : 'candidate',
    review: structure.slotReviews.length > 0 || perf.review.length > 0,
  };
}

function verdictDraft(sector, gate, zone) {
  const rows = [];
  rows.push(`# ${sector.record.id} — verdict draft (${zone.id} batch)`);
  rows.push('');
  rows.push(`Generated ${new Date().toISOString()} · ${QUALITY} ${WIDTH}x${HEIGHT} · ${sector.record.role}${sector.record.active ? ', active' : ''}`);
  rows.push('');
  rows.push(`**${gate.status.toUpperCase()}**${gate.review ? ' (review flags)' : ''} — batch triage only; not an acceptance verdict.`);
  rows.push('');
  rows.push('| Gate | Result | Evidence |');
  rows.push('|---|---|---|');
  rows.push(`| Structure | ${gate.gates.structure.pass ? 'PASS' : 'FAIL'} | ${gate.gates.structure.samples} stations, ${gate.gates.structure.obstacles.length} obstacles, ${gate.gates.structure.barrierHits.length} in-corridor barriers, ${gate.gates.structure.edgeGaps.length} wheel gaps, ${gate.gates.structure.heightMismatches.length} height mismatches, ${gate.gates.structure.offRoad} off-road, ${gate.gates.structure.terminalGaps.length} open deck ends |`);
  rows.push(`| Void | ${gate.gates.void.pass ? 'PASS' : 'FAIL'} | ${gate.gates.void.hits}/${gate.gates.void.probes} covered, ${gate.gates.void.voids} voids, ${gate.gates.void.sinks} sinks, y ${gate.gates.void.minY} … ${gate.gates.void.maxY} |`);
  rows.push(`| Placement | ${gate.gates.placement.pass ? 'PASS' : 'FAIL'} | ${gate.gates.placement.physicalCount} physical = ${gate.gates.placement.solidCount} solids, ${gate.gates.placement.registered} registered, ${gate.gates.placement.sectorIntrusions} sector intrusions |`);
  rows.push(`| FR-003 | ${gate.gates.fr003.pass ? 'PASS' : 'FAIL'} | ${gate.gates.fr003.self} self, ${gate.gates.fr003.masked} masked, ${gate.gates.fr003.missed} no answer, ${gate.gates.fr003.notIndexed} not indexed of ${gate.gates.fr003.probed} |`);
  rows.push(`| Perf sanity | ${gate.gates.perf.review.length ? 'REVIEW' : 'OK'} | ${gate.gates.perf.views.map((v) => `${v.name} ${v.calls}/${v.triangles}`).join(' · ')} |`);
  rows.push('');
  if (gate.blocked.length) {
    rows.push('## Blocking findings');
    rows.push('');
    for (const name of gate.blocked) {
      rows.push(`### ${name}`);
      rows.push('');
      const g = gate.gates[name];
      if (name === 'structure') {
        const parts = [
          ...g.obstacles.slice(0, 8).map((h) => `- obstacle road ${h.road} s ${h.s} lateral ${h.lateral} depth ${h.depth} m`),
          ...g.barrierHits.slice(0, 8).map((h) => `- in-corridor barrier road ${h.road} s ${h.s} lateral ${h.lateral}`),
          ...g.edgeGaps.slice(0, 8).map((h) => `- wheel gap road ${h.road} s ${h.s} lateral ${h.lateral} want ${h.want} got ${h.got}`),
          ...g.heightMismatches.slice(0, 8).map((h) => `- height mismatch road ${h.road} s ${h.s} want ${h.want} got ${h.got}`),
          ...g.terminalGaps.map((t) => `- open deck end road ${t.road} ${t.end}`),
          ...g.barrierMisses.slice(0, 8).map((h) => `- missing deck rail road ${h.road} s ${h.s} side ${h.side}`),
          ...g.slotFailures.slice(0, 8).map((s) => `- parking slot at (${s.x}, ${s.z}) gap ${s.gap} m`),
        ];
        rows.push(...parts, '');
      } else if (name === 'void') {
        for (const v of sector.void.voids.slice(0, 20)) rows.push(`- void (${v.x}, ${v.z})`);
        for (const v of sector.void.sinks.slice(0, 20)) rows.push(`- sink (${v.x}, ${v.z}) y ${v.y} ${v.name}`);
        rows.push('');
      } else if (name === 'placement') {
        rows.push(`- physical ${g.physicalCount} vs solids ${g.solidCount}`, `- sector intrusions ${g.sectorIntrusions}`, '');
      } else if (name === 'fr003') {
        for (const d of (g.details || []).slice(0, 12)) rows.push(`- ${d.reason} at (${d.x}, ${d.z})`);
        rows.push('');
      }
    }
  }
  if (gate.gates.structure.slotReviews.length) {
    rows.push('## Review notes');
    rows.push('');
    for (const s of gate.gates.structure.slotReviews) rows.push(`- parking slot (${s.x}, ${s.z}) spans ${s.gap} m (above ${SLOT_REVIEW} m, below the ${SLOT_FAIL} m fail line)`);
    rows.push('');
  }
  if (gate.gates.perf.review.length) {
    rows.push('## Perf flags');
    rows.push('');
    for (const name of gate.gates.perf.review) rows.push(`- ${name} exceeds the ${PERF.calls} call / ${PERF.triangles} triangle triage ceiling`);
    rows.push('');
  }
  rows.push('## Stills');
  rows.push('');
  rows.push('- `views/zone/plan-clay.jpg` — clay orthographic plan with sector bounds');
  rows.push('- `views/zone/overview.jpg` — oblique night overview');
  rows.push('- `views/zone/street.jpg` — eye-level road view (or edge view for a road-less backdrop)');
  rows.push('- `views/zone/sheet.jpg` — three-panel contact sheet');
  if (sector.streetFrom) {
    const sf = sector.streetFrom;
    rows.push('');
    rows.push(`Street pose: ${sf.mode}${sf.road != null ? `, road ${sf.road} s ${sf.s} (${sf.d} m)` : ''}.`);
  }
  rows.push('');
  rows.push('## Acceptance note');
  rows.push('');
  rows.push('A candidate here is not accepted. Acceptance requires `sector-survey.cjs`, `void-probe.cjs`, `sector-sightline.cjs` and `solid-probe.cjs` at the same HEAD, visual review of the stills, a written `verdict.md`, then a regression `compare` and stitch. Z01 also anchors the accepted J07 baseline.');
  return rows.join('\n') + '\n';
}

(async () => {
  const { ZONE_BY_ID } = await import('../../src/world/tokyoZones.js');
  const zone = ZONE_BY_ID.get(ZONE_ID);
  if (!zone) {
    console.error(`Unknown zone ${ZONE_ID}. Known: ${[...ZONE_BY_ID.keys()].join(', ')}`);
    process.exit(2);
  }
  const members = ONLY.length ? zone.members.filter((id) => ONLY.includes(id)) : zone.members;
  const unknown = ONLY.filter((id) => !zone.members.includes(id));
  if (unknown.length) {
    console.error(`${ZONE_ID} has no member ${unknown.join(', ')}`);
    process.exit(2);
  }
  if (!members.length) {
    console.error('No members selected');
    process.exit(2);
  }

  const baselinePath = path.join(__dirname, 'regression', 'accepted-baseline.json');
  const accepted = fs.existsSync(baselinePath)
    ? new Set(Object.keys(JSON.parse(fs.readFileSync(baselinePath, 'utf8'))))
    : new Set();
  const anchors = zone.anchors.map((id) => ({ id, accepted: accepted.has(id) }));
  const partial = members.length !== zone.members.length;

  console.log(`${zone.id} ${zone.name}: ${members.length}/${zone.members.length} members${partial ? ' (partial)' : ''}`);
  console.log('  ' + members.map((id) => id + (accepted.has(id) ? '*' : '')).join(' ') + (accepted.size ? '   (* = already accepted)' : ''));
  if (DRY) return;

  const out = path.join(ZONES, zone.id);
  fs.mkdirSync(out, { recursive: true });
  fs.mkdirSync(VOID, { recursive: true });
  for (const id of members) cleanSector(id);

  chrome = spawn(process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
    '--headless=new',
    '--autoplay-policy=no-user-gesture-required',
    '--enable-unsafe-swiftshader',
    '--no-first-run',
    '--disable-background-networking',
    '--remote-debugging-pipe',
    `--window-size=${WIDTH},${HEIGHT}`,
    '--user-data-dir=' + fs.mkdtempSync(path.join(cache, 'tokyo-zone-' + zone.id.toLowerCase() + '-')),
    'about:blank',
  ], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });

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
    if (i === 120) throw new Error('Boot timeout ' + (await evaluate('JSON.stringify([location.href,document.readyState,document.body.innerText.slice(0,500)])')));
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

  // One map-wide read: placement contract and every road-intrusion record. The
  // per-sector slice is bounds-filtered in Node, so the registry is queried once.
  const mapInfo = await evaluate(`(()=>{
    const report = g.scenery.sectorReport();
    const intrusions = g.scenery.auditRoadIntrusions(0);
    return {
      physicalCount: report.physicalCount,
      solidCount: report.solidCount,
      registered: report.registeredCount,
      registeredPhysical: report.registeredPhysicalCount,
      registeredCollidable: report.registeredCollidableCount,
      skippedKiosks: report.skippedKiosks,
      cornerAprons: report.cornerAprons,
      corners: report.corners,
      roadIntrusions: report.roadIntrusions.count,
      intrusions,
    };
  })()`);
  fs.writeFileSync(path.join(out, 'placement-intrusions.json'), JSON.stringify(mapInfo.intrusions, null, 2));

  // Zone contact sheet canvas, filled one sector row at a time so the stills
  // never have to make a second round trip through Node.
  const zoneRows = members.length;
  await evaluate(`(()=>{
    const canvas = document.createElement('canvas');
    canvas.width = 1220;
    canvas.height = 46 + ${zoneRows} * 251;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#070a0f'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#e8edf5';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(${JSON.stringify(zone.id + '  ' + zone.name + '  ·  ' + QUALITY + ' ' + WIDTH + 'x' + HEIGHT)}, 18, 30);
    window.__zoneSheet = { canvas, ctx, rows: ${zoneRows} };
    return true;
  })()`);

  const results = [];
  let index = 0;
  for (const id of members) {
    const started = Date.now();
    console.log(`\n[${index + 1}/${members.length}] ${id}`);

    const sector = await evaluate(`(()=>{
      const id = '${id}';
      const map = g.scenery.sectorMap;
      const record = map.sectors.find(s => s.id === id);
      if (!record) throw new Error('Unknown sector ' + id);
      const audit = g.scenery.sectorAudit.sectors.find(s => s.sector === id) || null;
      const anchors = [
        ...map.anchors.streetStops.map(a => ({ ...a, kind: 'street stop' })),
        ...map.anchors.driftZones.map(a => ({ ...a, kind: 'drift zone' })),
        ...map.anchors.landmarks.map(a => ({ ...a, kind: 'landmark' })),
        ...map.anchors.parkadeFloors.map(a => ({ ...a, kind: 'parkade floor' })),
      ].filter(a => a.sector === id);
      const landmarks = record.landmarks.map(l => {
        if (l.road === undefined || l.station === undefined) return l;
        const f = g.world.roads[l.road].frameAt(l.station, {});
        return { ...l, x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), at: S.sectorIdAt(f.x, f.z) };
      });
      const placement = {
        registered: ${mapInfo.registered},
        registeredPhysical: ${mapInfo.registeredPhysical},
        registeredCollidable: ${mapInfo.registeredCollidable},
        physicalCount: ${mapInfo.physicalCount},
        solidCount: ${mapInfo.solidCount},
        roadIntrusions: ${mapInfo.roadIntrusions},
      };
      return { record, audit, anchors, landmarks, placement };
    })()`);
    const b = sector.record.bounds;
    sector.placement.sectorIntrusions = mapInfo.intrusions.filter((r) => r.x >= b.minX && r.x < b.maxX && r.z >= b.minZ && r.z < b.maxZ).length;
    sector.map = {
      physicalCount: mapInfo.physicalCount,
      solidCount: mapInfo.solidCount,
      registered: mapInfo.registered,
      roadIntrusions: mapInfo.roadIntrusions,
    };

    // Structural probes: identical station spacing and thresholds to
    // sector-survey.cjs, so a clean batch row means the same thing.
    const probes = await evaluate(`(()=>{
      const id = '${id}';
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
            if (gap > 0.22) {
              entry.height.push({ s: Math.round(s), want: +f.y.toFixed(2), got: +(ground.y ?? -999).toFixed(2), road: ground.roadId });
              entry.sinkMax = Math.max(entry.sinkMax, gap);
            } else if (ground.roadId !== sectorRoad.id) {
              entry.owner += 1;
              if (entry.ownerSamples.length < 8) entry.ownerSamples.push({ s: Math.round(s), road: ground.roadId });
            }
            if (ground.surface !== 0 && ground.surface !== undefined) entry.surface.push({ s: Math.round(s), surface: ground.surface });
            const edge = road.halfWidth[0] - 1.1;
            for (const lateral of [-edge, edge]) {
              const x = f.x + f.rx * lateral, z = f.z + f.rz * lateral, e = {};
              g.world.sampleGround(x, z, e, f.y);
              const want = f.y + lateral * (f.bank ?? 0);
              const wheelGap = Math.abs((e.y ?? -999) - want);
              if (wheelGap > 0.22 && entry.edgeGap.length < 20) {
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
                const terminal = (s <= 4 || s >= road.length - 4) && solid?.box && solid.box.width >= 10;
                if (entry.clearance.length < 20) {
                  entry.clearance.push({ s: Math.round(s), lateral, depth: +hit.depth.toFixed(2), kind: terminal ? 'terminal' : 'obstacle', solid });
                }
              }
            }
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
        entry.surfaceMismatches = entry.surface.length;
        out.push(entry);
      }
      return out;
    })()`);

    const slots = await evaluate(`(()=>{
      const id = '${id}';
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

    const barriers = await evaluate(`(()=>{
      const id = '${id}';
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

    const terminals = await evaluate(`(()=>{
      const id = '${id}';
      const record = g.scenery.sectorMap.sectors.find(s => s.id === id);
      const out = [];
      for (const sectorRoad of record.roads) {
        const road = g.world.roads[sectorRoad.id];
        if (road.closed) continue;
        for (const [label, s] of [['start', 1], ['end', road.length - 1]]) {
          const f = road.frameAt(s, {});
          if (S.sectorIdAt(f.x, f.z) !== id) continue;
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
          out.push({ roadId: road.id, name: road.name, label, s: +s.toFixed(1), x: +f.x.toFixed(2), y: +f.y.toFixed(2), z: +f.z.toFixed(2), hits });
        }
      }
      return out;
    })()`);

    // Void grid: 17x17 rays from y 300, 19 m inset, topmost visible surface.
    const voidData = await evaluate(`(()=>{
      const sector = '${id}';
      const record = g.scenery.sectorMap.sectors.find(s => s.id === sector);
      const b = record.bounds;
      const inset = ${INSET}, n = ${GRID};
      const minX = b.minX + inset, maxX = b.maxX - inset;
      const minZ = b.minZ + inset, maxZ = b.maxZ - inset;
      const stepX = (maxX - minX) / (n - 1), stepZ = (maxZ - minZ) / (n - 1);
      const scene = g.scene;
      const centre = record.center;
      g.scenery.update(new T.Vector3(centre.x, 0, centre.z), 0, false);
      const sky = new Set([g.scenery.skyDome, g.scenery.skyGlow, g.scenery.horizon].filter(Boolean));
      const ray = new T.Raycaster();
      const down = new T.Vector3(0, -1, 0);
      const origin = new T.Vector3();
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
            break;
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
    const voidSummary = summariseVoid(id, sector.record, voidData);
    fs.writeFileSync(path.join(VOID, id + '.json'), JSON.stringify(voidSummary, null, 2));

    // FR-003 slice: every solid owned by this sector must be in its collision
    // bucket and answer the query inside its own footprint.
    const fr003 = await evaluate(`(()=>{
      const id = '${id}';
      const solids = g.world.tokyoSolids;
      const WHEEL = 0.65;
      const q = {};
      const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
      const out = { probed: 0, self: 0, masked: 0, missed: 0, notIndexed: 0, details: [] };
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
      for (const s of solids) {
        if (S.sectorIdAt(s.p.x, s.p.z) !== id) continue;
        out.probed += 1;
        const key = (Math.floor(s.p.x / 32) + 512) * 2048 + Math.floor(s.p.z / 32) + 512;
        const bucket = g.world.tokyoObstacleHash?.get(key);
        if (!bucket || !bucket.includes(s)) {
          out.notIndexed += 1;
          if (out.details.length < 20) out.details.push({ x: +s.p.x.toFixed(1), z: +s.p.z.toFixed(1), reason: 'absent from its collision bucket' });
        }
        const y = s.box
          ? clamp(s.p.y + Math.min(WHEEL, s.h * 0.5), s.p.y, s.p.y + s.h)
          : clamp(s.p.y + Math.min(WHEEL, s.h * 0.5), s.p.y - 1.8, s.p.y + s.h);
        let hit = null, self = false;
        for (const pt of probePoints(s)) {
          g.world.collideObstacle(pt.x, y, pt.z, 0.5, q);
          if (q.hit) {
            hit = q.solid || hit;
            if (q.solid === s) { self = true; break; }
          }
        }
        if (self) out.self += 1;
        else if (hit) out.masked += 1;
        else {
          out.missed += 1;
          if (out.details.length < 20) out.details.push({ x: +s.p.x.toFixed(1), z: +s.p.z.toFixed(1), reason: 'no collision answer' });
        }
      }
      return out;
    })()`);

    // Three stills: clay topology, night overview, eye-level street.
    const cx = sector.record.center.x;
    const cz = sector.record.center.z;
    const aspect = WIDTH / HEIGHT;
    const views = [];
    const capture = async (name, expression) => {
      const result = await evaluate(expression);
      const data = typeof result === 'string' ? result : result?.data;
      if (!data?.startsWith?.('data:image/jpeg')) throw new Error('No image for ' + id + ' ' + name);
      writeImage(path.join(SECTORS, id, 'views', 'zone'), name, data);
      views.push({
        name,
        calls: result?.info?.calls ?? null,
        triangles: result?.info?.triangles ?? null,
      });
      return data;
    };

    const planClay = await capture('plan-clay', `(()=>{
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
        new T.Vector3(${sector.record.bounds.minX}, 120, ${sector.record.bounds.minZ}),
        new T.Vector3(${sector.record.bounds.maxX}, 120, ${sector.record.bounds.minZ}),
        new T.Vector3(${sector.record.bounds.maxX}, 120, ${sector.record.bounds.maxZ}),
        new T.Vector3(${sector.record.bounds.minX}, 120, ${sector.record.bounds.maxZ}),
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

    const overview = await capture('overview', `(()=>{
      const info = p.look([${cx + 205}, 155, ${cz + 205}], [${cx - 15}, 8, ${cz - 15}]);
      return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
    })()`);

    const vantage = await evaluate(`(()=>{
      const record = g.scenery.sectorMap.sectors.find(s => s.id === '${id}');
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
    let street;
    let streetFrom;
    if (vantage) {
      const f = await evaluate(`(()=>{const f=g.world.roads[${vantage.roadId}].frameAt(${vantage.s},{});return {x:f.x,y:f.y,z:f.z,tx:f.tx,tz:f.tz}})()`);
      street = await capture('street', `(()=>{
        const info = p.look([${f.x}, ${f.y + 1.9}, ${f.z}], [${f.x + f.tx * 60}, ${f.y + 2.4}, ${f.z + f.tz * 60}]);
        return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
      })()`);
      streetFrom = { mode: 'in-sector', road: vantage.roadId, s: Math.round(vantage.s), d: +vantage.d.toFixed(1) };
    } else {
      // Road-less backdrop: the player can only see it from a neighbouring
      // road. Shoot from the nearest real carriageway looking at the sector
      // centre, not from an unreachable camera inside the empty plate.
      const nearest = await evaluate(`(()=>{
        let best = null;
        for (const road of g.world.roads) {
          if (road.id === 4 || road.id === 5) continue;
          for (let s = 0; s < road.length; s += 16) {
            const f = road.frameAt(s, {});
            // A street still is only evidence of what a player can see from a
            // surface carriageway. Road 2 runs at y -9 through the north belt;
            // shooting from inside that tunnel produced a wall-and-ceiling
            // frame that says nothing about the backdrop plate above it. Skip
            // only true sub-surface stations (the same y < -2 cut the street
            // builder uses for tunnel lining) and keep surface roads at y 0.
            if (f.y < -2) continue;
            const d = Math.hypot(f.x - (${cx}), f.z - (${cz}));
            if (d < 45 || d > 700) continue;
            if (!best || d < best.d) best = { roadId: road.id, s, d, y: f.y };
          }
        }
        return best;
      })()`);
      if (nearest) {
        const f = await evaluate(`(()=>{const f=g.world.roads[${nearest.roadId}].frameAt(${nearest.s},{});return {x:f.x,y:f.y,z:f.z,tx:f.tx,tz:f.tz}})()`);
        street = await capture('street', `(()=>{
          const info = p.look([${f.x}, ${f.y + 1.9}, ${f.z}], [${cx}, 2, ${cz}]);
          return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
        })()`);
        streetFrom = { mode: 'nearest-road', road: nearest.roadId, s: Math.round(nearest.s), d: +nearest.d.toFixed(1), y: +nearest.y.toFixed(1) };
      } else {
        street = await capture('street', `(()=>{
          const info = p.look([${cx}, 9, ${cz + 150}], [${cx}, 2, ${cz}]);
          return { info, data: g.canvas.toDataURL('image/jpeg', 0.9) };
        })()`);
        streetFrom = { mode: 'sector-interior', road: null, s: null, d: null };
      }
    }

    const gate = gateSector({ ...sector, probes, slots, barriers, terminals, void: voidSummary, fr003, views });
    const verdict = verdictDraft({ ...sector, probes, slots, barriers, terminals, void: voidSummary, fr003, views, streetFrom }, gate, zone);
    fs.writeFileSync(path.join(SECTORS, id, 'verdict-draft.md'), verdict);

    const sheet = await evaluate(`(async()=>{
      const load = (src) => new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
      const stills = ${JSON.stringify([planClay, overview, street])};
      const imgs = await Promise.all(stills.map(load));
      const sheet = document.createElement('canvas');
      sheet.width = 1920; sheet.height = 420;
      const ctx = sheet.getContext('2d');
      ctx.fillStyle = '#070a0f'; ctx.fillRect(0, 0, 1920, 420);
      ctx.fillStyle = '#e8edf5'; ctx.font = 'bold 22px ui-monospace, monospace';
      ctx.fillText(${JSON.stringify(id + '  ·  ' + sector.record.role + (sector.record.active ? ' · active' : ' · backdrop') + '  ·  ' + gate.status)}, 20, 30);
      ctx.fillStyle = '#8a94a6'; ctx.font = '13px ui-monospace, monospace';
      ctx.fillText('plan (clay)  ·  overview  ·  street', 20, 48);
      const labels = ['plan (clay)', 'overview', 'street'];
      const pw = 620, ph = 349;
      imgs.forEach((img, i) => {
        const x = 15 + i * (pw + 15), y = 60;
        ctx.drawImage(img, x, y, pw, ph);
        ctx.strokeStyle = '#2a3342'; ctx.lineWidth = 2; ctx.strokeRect(x, y, pw, ph);
        ctx.fillStyle = '#e8edf5'; ctx.font = 'bold 13px ui-monospace, monospace';
        ctx.fillText(labels[i], x + 8, y + 18);
      });
      // Fill this sector's row on the zone canvas.
      const zs = window.__zoneSheet;
      const row = Number.isFinite(window.__zoneRow) ? window.__zoneRow : 0;
      const rowY = 46 + row * 251;
      ctx.fillStyle = '#070a0f';
      zs.ctx.fillStyle = '#070a0f'; zs.ctx.fillRect(0, rowY, 1220, 251);
      zs.ctx.fillStyle = '#9aa6b8'; zs.ctx.font = 'bold 12px ui-monospace, monospace';
      zs.ctx.fillText(${JSON.stringify(id + '  ' + sector.record.role + '  ' + gate.status)}, 10, rowY + 14);
      imgs.forEach((img, i) => {
        const x = 10 + i * 404, y = rowY + 20;
        zs.ctx.drawImage(img, x, y, 396, 223);
        zs.ctx.strokeStyle = '#2a3342'; zs.ctx.lineWidth = 1; zs.ctx.strokeRect(x, y, 396, 223);
        zs.ctx.fillStyle = '#e8edf5'; zs.ctx.font = '11px ui-monospace, monospace';
        zs.ctx.fillText(labels[i], x + 6, y + 14);
      });
      return sheet.toDataURL('image/jpeg', 0.86);
    })()`);
    writeImage(path.join(SECTORS, id, 'views', 'zone'), 'sheet', sheet);
    await evaluate(`window.__zoneRow = ${index + 1}`);

    const result = {
      id,
      role: sector.record.role,
      active: sector.record.active,
      district: sector.record.district,
      bounds: sector.record.bounds,
      roads: sector.record.roads,
      audit: sector.audit,
      placement: sector.placement,
      probes,
      slots,
      barriers,
      terminals,
      void: voidSummary,
      fr003,
      streetFrom,
      views,
      gates: gate.gates,
      status: gate.status,
      blocked: gate.blocked,
      review: gate.review,
      elapsedMs: Date.now() - started,
    };
    fs.writeFileSync(path.join(SECTORS, id, 'zone-survey.json'), JSON.stringify(result, null, 2));
    results.push(result);

    const line = [
      id.padEnd(3),
      gate.status.toUpperCase().padEnd(9),
      `struct ${gate.gates.structure.pass ? 'ok' : 'FAIL'}`,
      `void ${gate.gates.void.voids}/${gate.gates.void.sinks}`,
      `fr003 ${gate.gates.fr003.missed}/${gate.gates.fr003.notIndexed}`,
      `${gate.gates.void.hits}/${gate.gates.void.probes}`,
    ].join('  ');
    console.log('  ' + line + `  (${((Date.now() - started) / 1000).toFixed(1)}s)`);
    index += 1;
  }

  const contact = await evaluate(`window.__zoneSheet.canvas.toDataURL('image/jpeg', 0.85)`);
  writeImage(out, 'contact', contact);

  const summary = {
    members: members.length,
    expected: zone.members.length,
    partial,
    candidate: results.filter((r) => r.status === 'candidate').length,
    blocked: results.filter((r) => r.status === 'blocked').length,
    review: results.filter((r) => r.review).length,
    gates: {
      structure: results.filter((r) => r.gates.structure.pass).length,
      void: results.filter((r) => r.gates.void.pass).length,
      placement: results.filter((r) => r.gates.placement.pass).length,
      fr003: results.filter((r) => r.gates.fr003.pass).length,
    },
    voids: results.reduce((n, r) => n + r.void.voids.length, 0),
    sinks: results.reduce((n, r) => n + r.void.sinks.length, 0),
    stationSamples: results.reduce((n, r) => n + r.probes.reduce((m, p) => m + p.samples, 0), 0),
    fr003Solids: results.reduce((n, r) => n + r.fr003.probed, 0),
    elapsedMs: results.reduce((n, r) => n + r.elapsedMs, 0),
  };
  const survey = {
    zone: { id: zone.id, name: zone.name, rects: zone.rects, anchors: zone.anchors },
    generated: new Date().toISOString(),
    quality: QUALITY,
    size: [WIDTH, HEIGHT],
    partial,
    members,
    anchors,
    map: mapInfo,
    summary,
    sectors: results,
  };
  fs.writeFileSync(path.join(out, 'survey.json'), JSON.stringify(survey, null, 2));

  const md = [];
  md.push(`# ${zone.id} — ${zone.name}`);
  md.push('');
  md.push(`Batch survey ${new Date().toISOString()} · ${QUALITY} ${WIDTH}x${HEIGHT} · ${members.length}/${zone.members.length} members${partial ? ' (partial run)' : ''}`);
  md.push('');
  md.push('One browser boot. This is triage evidence: a candidate still needs its own sector survey, void probe, sightline, solid probe, visual review and verdict before acceptance.');
  md.push('');
  md.push('| Sector | Role | Structure | Void | Placement | FR-003 | Perf | Status |');
  md.push('|---|---|---|---|---|---|---|---|');
  for (const r of results) {
    const perf = r.gates.perf.review.length ? 'REVIEW' : 'OK';
    md.push(`| ${r.id} | ${r.role} | ${r.gates.structure.pass ? 'PASS' : 'FAIL'} | ${r.gates.void.pass ? 'PASS' : 'FAIL'} (${r.void.hits}/${r.void.probes}) | ${r.gates.placement.pass ? 'PASS' : 'FAIL'} | ${r.gates.fr003.pass ? 'PASS' : 'FAIL'} (${r.fr003.self}/${r.fr003.masked}/${r.fr003.missed}) | ${perf} | **${r.status.toUpperCase()}** |`);
  }
  md.push('');
  md.push('## Summary');
  md.push('');
  md.push(`- candidate: **${summary.candidate}** / ${summary.members}`);
  md.push(`- blocked: **${summary.blocked}**`);
  md.push(`- structure pass: **${summary.gates.structure}** / ${summary.members}`);
  md.push(`- void pass: **${summary.gates.void}** / ${summary.members} (${summary.voids} voids, ${summary.sinks} sinks across the zone)`);
  md.push(`- placement pass: **${summary.gates.placement}** / ${summary.members}`);
  md.push(`- FR-003 slice pass: **${summary.gates.fr003}** / ${summary.members} (${summary.fr003Solids} solids)`);
  md.push(`- station samples: **${summary.stationSamples}**`);
  md.push(`- wall time in sectors: **${summary.elapsedMs < 60000 ? (summary.elapsedMs / 1000).toFixed(1) + ' s' : (summary.elapsedMs / 60000).toFixed(1) + ' min'}**`);
  md.push('');
  md.push(`Anchors: ${anchors.length ? anchors.map((a) => `${a.id} (${a.accepted ? 'accepted baseline' : 'not accepted'})`).join(', ') : 'none'}.`);
  md.push('');
  if (summary.blocked) {
    md.push('## Blocked');
    md.push('');
    for (const r of results.filter((x) => x.status === 'blocked')) {
      md.push(`### ${r.id}`);
      md.push('');
      for (const name of r.blocked) {
        const g = r.gates[name];
        const evidence = name === 'structure'
          ? `${g.obstacles.length} obstacles, ${g.barrierHits.length} barriers, ${g.edgeGaps.length} wheel gaps, ${g.heightMismatches.length} height mismatches, ${g.terminalGaps.length} open ends, ${g.barrierMisses.length} missing rails, ${g.slotFailures.length} bad slots`
          : name === 'void'
            ? `${g.voids} voids, ${g.sinks} sinks`
            : name === 'placement'
              ? `physical ${g.physicalCount} vs solids ${g.solidCount}, ${g.sectorIntrusions} intrusions`
              : `${g.missed} no answer, ${g.notIndexed} not indexed`;
        md.push(`- **${name}**: ${evidence}`);
      }
      md.push('');
    }
  }
  md.push('## Next');
  md.push('');
  md.push('1. Review `contact.jpg` and each sector `views/zone/sheet.jpg`; fix every blocked row at source.');
  md.push('2. For each candidate, run `sector-survey.cjs <ID>`, `void-probe.cjs <ID>`, `sector-sightline.cjs <ID>` and `solid-probe.cjs` at this HEAD.');
  md.push('3. Write `verdict.md` only after the stills and all four probes pass; then run regression `compare` and the stitch probe.');
  md.push('');
  fs.writeFileSync(path.join(out, 'rollup.md'), md.join('\n'));

  console.log(`\n${zone.id}: ${summary.candidate}/${summary.members} candidates, ${summary.blocked} blocked, ${summary.voids} voids, ${summary.sinks} sinks`);
  console.log(`wrote ${path.relative(ROOT, out)}`);
  if (summary.blocked) process.exitCode = 1;
})()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    try { chrome?.kill(); } catch {}
    try { server?.close(); } catch {}
  });
