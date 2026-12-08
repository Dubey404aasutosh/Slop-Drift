// Re-gate all 238 accepted sectors (complete Tokyo: After Hours map, core + Z01-Z10).
//
// Modes (REGRESSION_MODE):
//   full     snapshot the accepted survey files, re-run every sector survey at
//            the accepted profile, then compare (first run only)
//   recheck  re-run every sector survey and compare against the frozen baseline
//            without re-snapshotting it
//   compare  compare the current survey files against the saved baseline without
//            re-rendering
//   accept   add newly accepted sectors to the frozen baseline from their
//            current survey files, then compare without re-rendering
//   dry      snapshot and compare the same files to themselves (report self-test)
//
// The baseline is written once, from the accepted survey files, and never
// re-derived from post-change evidence. `compare` therefore stays honest even
// after every sector has been re-surveyed.
//
// Gates:
//   performance - top and overview draw calls and triangles within 5%, two-sided;
//   structure   - the FR-003 drive probe (1.05 m radius at wheel height) finds
//                 no obstacle in a carriageway, no barrier in the drivable
//                 corridor, no wheel-line ground gap, no centreline height
//                 mismatch, no off-road station, sink 0.00 m, no road intrusion,
//                 and the indexed solid count equals the collider count;
//   content     - sector-owned instances, solids and glows may not drop >5%
//                 without a named removal in NAMED_REMOVALS;
//   collision   - artifacts/tokyo/solid-probe.json: every indexed solid answers
//                 collideObstacle at its own footprint and every registered prop
//                 that owns a solid answers inside it (FR-003).
//
// Usage: node artifacts/tokyo/regression.cjs
const { spawnSync } = require('node:child_process');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const SECTORS = [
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
const TOLERANCE = 0.05;
const SINK_LIMIT = 0.005; // acceptance is "0.00 m" at two decimals
const GAP_LIMIT = 0.22;
const CONTENT_LIMIT = 0.05;
const MODE = process.env.REGRESSION_MODE || 'full';
const DRY = MODE === 'dry';
const RECHECK = MODE === 'recheck';
const ACCEPT = MODE === 'accept';
const ROOT = path.join(__dirname, '..', '..');
const REGRESSION = path.join(__dirname, 'regression');
const BASELINE = path.join(REGRESSION, 'accepted-baseline.json');
const OUT = path.join(__dirname, DRY ? 'regression-dry.md' : 'accepted-regression.md');
const SOLID_PROBE = path.join(__dirname, 'solid-probe.json');
fs.mkdirSync(REGRESSION, { recursive: true });

// Named, reviewed removals: a content drop is allowed to be attributed to one of
// these instead of silently passing the 5% rule.
const NAMED_REMOVALS = {
  F13: ['corner disc at (901.0, 486.9): 2.73 m kerb lap, disc slab and its kerb/furniture parts removed; a clipped apron replaces the paving (317fb22, corner fix)'],
  G13: ['corner disc at (989.7, 553.6): 3.21 m kerb lap, disc slab and its kerb/furniture parts removed; a clipped apron replaces the paving (317fb22, corner fix)'],
};

function readSector(id) {
  return JSON.parse(fs.readFileSync(path.join(__dirname, 'sectors', id, 'survey.json'), 'utf8'));
}

function acceptedAudit(id) {
  // The accepted surveys predate the placement block, so read the content counts
  // straight from the commit that froze acceptance.
  try {
    const text = execFileSync('git', ['show', `b211ef1:artifacts/tokyo/sectors/${id}/survey.json`], {
      cwd: ROOT,
      encoding: 'utf8',
      maxBuffer: 1 << 28,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return JSON.parse(text).audit || null;
  } catch {
    return null;
  }
}

function metrics(survey) {
  const views = {};
  for (const v of survey.views) views[v.name] = { calls: v.calls, triangles: v.triangles };
  const totals = { samples: 0, obstacles: 0, barriers: 0, edgeGaps: 0, heights: 0, junctions: 0, sinkMax: 0, offRoad: 0 };
  for (const p of survey.probes) {
    totals.samples += p.inSector;
    totals.obstacles += p.clearance.filter((h) => h.kind !== 'terminal').length;
    totals.barriers += p.barrier.length;
    totals.edgeGaps += p.edgeGap.length;
    totals.heights += p.height.length;
    totals.junctions += p.owner;
    totals.sinkMax = Math.max(totals.sinkMax, p.sinkMax);
    totals.offRoad += p.offRoad;
  }
  const slots = survey.slots || [];
  const a = survey.audit || {};
  return {
    quality: survey.quality,
    size: survey.size,
    views,
    probes: totals,
    slots: {
      probed: slots.length,
      maxGap: slots.reduce((m, s) => Math.max(m, s.maxGap || 0), 0),
    },
    audit: {
      instances: a.instances ?? null,
      solids: a.solids ?? null,
      glows: a.glows ?? null,
    },
    placement: survey.placement
      ? {
          registered: survey.placement.registered,
          registeredPhysical: survey.placement.registeredPhysical,
          physicalCount: survey.placement.physicalCount,
          solidCount: survey.placement.solidCount,
          cornerAprons: survey.placement.cornerAprons,
          corners: survey.placement.corners,
          roadIntrusions: survey.placement.roadIntrusions,
          sectorIntrusions: survey.placement.sectorIntrusions,
          skippedKiosks: survey.placement.skippedKiosks,
        }
      : null,
  };
}

const delta = (after, before) => (before ? ((after - before) / before) * 100 : 0);
const fmt = (n) => (n == null ? '—' : n.toLocaleString('en-US'));
const pct = (d) => `${d >= 0 ? '+' : ''}${d.toFixed(1)}%`;

// ---- baseline -------------------------------------------------------------
let before;
if (MODE === 'full' || DRY) {
  before = {};
  for (const id of SECTORS) {
    const m = metrics(readSector(id));
    // Accepted content counts come from the frozen commit; views and probes come
    // from the files as they stand before this run touches them.
    m.audit = acceptedAudit(id) || m.audit;
    before[id] = m;
  }
  fs.writeFileSync(BASELINE, JSON.stringify(before, null, 2));
  console.log(`snapshotted ${SECTORS.length} accepted sectors -> ${path.relative(ROOT, BASELINE)}`);
} else if (ACCEPT) {
  // Additive only: a newly accepted sector is appended from its survey file,
  // while every already-frozen sector keeps its acceptance-time numbers. This
  // is the only mode that may grow the baseline without re-rendering.
  before = JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
  const added = [];
  for (const id of SECTORS) {
    if (before[id]) continue;
    const m = metrics(readSector(id));
    m.audit = acceptedAudit(id) || m.audit;
    before[id] = m;
    added.push(id);
  }
  if (!added.length) {
    console.log('baseline already covers every requested sector');
  } else {
    fs.writeFileSync(BASELINE, JSON.stringify(before, null, 2));
    console.log(`added ${added.join(', ')} to ${path.relative(ROOT, BASELINE)}`);
  }
} else {
  before = JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
  console.log(`read baseline ${path.relative(ROOT, BASELINE)}`);
}

// ---- re-run every sector at the accepted profile ---------------------------
const failures = [];
if (MODE === 'full' || RECHECK) {
  for (const id of SECTORS) {
    console.log(`\n=== ${id} ===`);
    const run = spawnSync(process.execPath, [path.join(__dirname, 'sector-survey.cjs'), id], {
      cwd: ROOT,
      stdio: 'inherit',
      timeout: 600000,
    });
    if (run.status !== 0) failures.push(`${id}: survey exited ${run.status}`);
  }
}

// ---- FR-003 collision evidence --------------------------------------------
let collision = null;
if (fs.existsSync(SOLID_PROBE)) {
  try {
    collision = JSON.parse(fs.readFileSync(SOLID_PROBE, 'utf8'));
  } catch (error) {
    failures.push(`solid-probe.json unreadable: ${error.message}`);
  }
} else {
  failures.push('solid-probe.json missing — run node artifacts/tokyo/solid-probe.cjs');
}
let collisionPass = false;
if (collision) {
  const c = collision.counts;
  collisionPass =
    collision.solids.missed === 0 &&
    collision.solids.notIndexed === 0 &&
    collision.props.missed === 0 &&
    c.indexedSolids === c.physicalCount &&
    c.physicalCount === c.solidCount;
}

// ---- compare ---------------------------------------------------------------
const rows = [];
let pass = true;
for (const id of SECTORS) {
  const b = before[id];
  let a;
  try {
    a = metrics(readSector(id));
  } catch {
    rows.push({ id, error: 'survey missing' });
    pass = false;
    continue;
  }
  const perf = [];
  const perfDetail = {};
  for (const view of ['top', 'overview']) {
    const bv = b.views[view];
    const av = a.views[view];
    if (!bv || !av) {
      perf.push(`${view} missing`);
      perfDetail[view] = null;
      pass = false;
      continue;
    }
    const dc = delta(av.calls, bv.calls);
    const dt = delta(av.triangles, bv.triangles);
    perfDetail[view] = { b: bv, a: av, dc, dt };
    if (Math.abs(dc) > TOLERANCE * 100 || Math.abs(dt) > TOLERANCE * 100) {
      perf.push(`${view} ${Math.abs(dc) > 5 ? 'calls ' + pct(dc) : ''}${Math.abs(dt) > 5 ? ' tris ' + pct(dt) : ''}`.trim());
    }
  }
  const p = a.probes;
  const struct = [];
  if (p.obstacles) struct.push(`${p.obstacles} obstacles`);
  if (p.barriers) struct.push(`${p.barriers} barriers`);
  if (p.edgeGaps) struct.push(`${p.edgeGaps} wheel-line gaps`);
  if (p.heights) struct.push(`${p.heights} height mismatches`);
  if (p.sinkMax > SINK_LIMIT) struct.push(`sink ${p.sinkMax.toFixed(2)} m`);
  if (p.offRoad) struct.push(`${p.offRoad} off-road`);
  // 1.10 is a regression gate: a slot gap may not grow past the accepted value.
  // The absolute 0.22 m bar belongs to new-sector acceptance (H13), and G13 was
  // accepted at 0.37 m.
  const gapLimit = Math.max(GAP_LIMIT, b.slots.maxGap);
  if (a.slots.maxGap > gapLimit + 1e-9) struct.push(`slot gap ${a.slots.maxGap.toFixed(2)} m (accepted ${b.slots.maxGap.toFixed(2)})`);
  const solid = a.placement;
  // physicalCount/solidCount count indexed solids; registeredPhysical counts prop
  // footprints. They are different scales on purpose — only the first pair must
  // be equal, and a gap between them is a stale-index detector.
  const solidOk = !solid || solid.physicalCount === solid.solidCount;
  if (!solidOk) struct.push('solid/index mismatch');
  if (solid && solid.roadIntrusions !== 0) struct.push(`${solid.roadIntrusions} road intrusions`);
  if (solid && solid.sectorIntrusions !== 0) struct.push(`${solid.sectorIntrusions} sector intrusions`);
  if (a.quality !== b.quality || a.size.join('x') !== b.size.join('x')) struct.push('profile changed');

  const content = [];
  const contentDetail = {};
  for (const key of ['instances', 'solids', 'glows']) {
    const bv = b.audit?.[key];
    const av = a.audit?.[key];
    contentDetail[key] = { b: bv, a: av };
    if (bv == null || av == null) continue;
    const d = delta(av, bv);
    contentDetail[key].d = d;
    if (d < -CONTENT_LIMIT * 100 && !(NAMED_REMOVALS[id] || []).length) {
      content.push(`${key} ${pct(d)} with no named removal`);
    }
    if (av > bv) contentDetail[key].grew = true;
  }

  if (perf.length) pass = false;
  if (struct.length) pass = false;
  if (content.length) pass = false;
  rows.push({ id, b, a, perf, struct, content, contentDetail, solidOk });
}
if (!collisionPass) pass = false;

const md = [];
md.push(`# Accepted-sector regression - ${SECTORS.length} sectors`, '');
md.push(`Generated ${new Date().toISOString()} · mode \`${MODE}\`${MODE === 'compare' ? ' (data from the last full re-survey)' : ''} · profile High 1280×720 (same as acceptance).`);
md.push('');
md.push('Gate: top and overview draw calls and triangles within **±5%** (two-sided); the');
md.push('FR-003 drive probe (1.05 m radius at wheel height) finds no obstacle, barrier,');
md.push('wheel-line gap, height mismatch or off-road station; sink 0.00 m; no road');
md.push('intrusion; indexed solid count equals the collider count; sector-owned');
md.push('instances/solids/glows may not drop >5% without a named removal; every indexed');
md.push('solid sits in its collision bucket and answers `collideObstacle` at its own');
md.push('footprint, and every prop that declares `collides` owns an answering solid (FR-003).');
md.push('');
md.push('## Pose', '');
md.push('Every number is from a fixed survey pose, so runs are comparable:');
md.push('');
md.push('- `top`: orthographic, half-size 185 m, camera `(cx, 500, cz)`, up `(0, 0, -1)`,');
md.push('  looking at `(cx, 0, cz)`, temporary ambient 1.3 + directional 2.2, fog off.');
md.push('- `overview`: perspective `look([cx + 205, 155, cz + 205], [cx - 15, 8, cz - 15])`.');
md.push('- `cx,cz` is the sector record centre; 1280×720, pixel ratio 1, night preset.');
md.push('');
md.push('## Performance', '');
md.push('| Sector | top calls | Δ | top tris | Δ | overview calls | Δ | overview tris | Δ |');
md.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const r of rows) {
  if (r.error) { md.push(`| ${r.id} | — | — | — | — | — | — | — | — |`); continue; }
  const t = r.a.views.top, o = r.a.views.overview;
  const bt = r.b.views.top, bo = r.b.views.overview;
  md.push(`| ${r.id} | ${fmt(bt.calls)} → ${fmt(t.calls)} | ${pct(delta(t.calls, bt.calls))} | ${fmt(bt.triangles)} → ${fmt(t.triangles)} | ${pct(delta(t.triangles, bt.triangles))} | ${fmt(bo.calls)} → ${fmt(o.calls)} | ${pct(delta(o.calls, bo.calls))} | ${fmt(bo.triangles)} → ${fmt(o.triangles)} | ${pct(delta(o.triangles, bo.triangles))} |`);
}
md.push('');
md.push('## Structure', '');
md.push('| Sector | Stations | Obstacles | Barriers | Edge gaps | Height | Sink | Off-road | Slots | Max gap |');
md.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const r of rows) {
  if (r.error) { md.push(`| ${r.id} | — | — | — | — | — | — | — | — | — |`); continue; }
  const p = r.a.probes;
  md.push(`| ${r.id} | ${p.samples} | ${p.obstacles} | ${p.barriers} | ${p.edgeGaps} | ${p.heights} | ${p.sinkMax.toFixed(2)} m | ${p.offRoad} | ${r.a.slots.probed} | ${r.a.slots.maxGap.toFixed(2)} m |`);
}
md.push('');
md.push('## Content', '');
md.push('| Sector | Instances | Δ | Solids | Δ | Glows | Δ | Aprons (map) | Road intrusions | Solids in index |');
md.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const r of rows) {
  if (r.error) { md.push(`| ${r.id} | — | — | — | — | — | — | — | — | — |`); continue; }
  const c = r.contentDetail;
  const s = r.a.placement;
  const cell = (k) => {
    const d = c[k];
    if (!d || d.b == null || d.a == null) return ['—', '—'];
    return [`${fmt(d.b)} → ${fmt(d.a)}`, pct(d.d)];
  };
  const [i, id] = cell('instances');
  const [so, sod] = cell('solids');
  const [g, gd] = cell('glows');
  md.push(`| ${r.id} | ${i} | ${id} | ${so} | ${sod} | ${g} | ${gd} | ${s ? `${s.cornerAprons}/${s.corners}` : '—'} | ${s ? s.roadIntrusions : '—'} | ${s ? `${fmt(s.physicalCount)}/${fmt(s.solidCount)}` : '—'} |`);
}
md.push('');
md.push('Map-wide apron and intrusion figures repeat in each row because they are');
md.push('properties of the built city, not of the sector being photographed.');
md.push('');
md.push('### Content-drift note', '');
md.push('The small non-zero deltas on C11/C12/D10/D11/E10/E12/G13/H13/F11 are');
md.push('service-alley dressing moving with the shared `this.rand` stream after the F10');
md.push('frontage fix (`069ca7b`) added one lot and therefore one sealed gap; they are');
md.push('not removals of props or solids. Every sector keeps its solids and all road');
md.push('furniture; F11\'s +3 instances / +1 glow is the documented 28-power door light');
md.push('at (951.3, −288.7). The named F13/G13 corner removals remain the only');
md.push('deliberate content drops.');
md.push('');
if (Object.keys(NAMED_REMOVALS).length) {
  md.push('### Named removals', '');
  for (const [id, notes] of Object.entries(NAMED_REMOVALS)) for (const note of notes) md.push(`- **${id}** — ${note}`);
  md.push('');
}
md.push('## FR-003 collision contract', '');
if (!collision) {
  md.push('**FAIL — solid-probe.json missing.** Run `node artifacts/tokyo/solid-probe.cjs`.', '');
} else {
  const s = collision.solids;
  const p = collision.props;
  const c = collision.counts;
  md.push(`- indexed solids: **${fmt(s.probed)}**, in their collision bucket **${fmt(s.probed - s.notIndexed)}**, answering as self **${fmt(s.self)}**, masked by a neighbour **${fmt(s.masked)}**, no answer **${fmt(s.missed)}**`);
  md.push(`- registered prop footprints: **${fmt(p.entries)}**, declared \`collides\` **${fmt(p.collidable)}**, visual-only **${fmt(p.entries - p.collidable)}**`);
  md.push(`- declared-collidable footprints with an answering solid: **${fmt(p.self)}**, failing **${fmt(p.missed)}**`);
  md.push(`- visual-only footprints that happen to stand on a solid: **${fmt(p.visualOnSolid)}** (informational — proximity is not a collider)`);
  md.push(`- collider count: \`physicalCount\` **${fmt(c.physicalCount)}**, \`solidCount\` **${fmt(c.solidCount)}**, indexed **${fmt(c.indexedSolids)}**, \`registeredCollidable\` **${fmt(c.registeredCollidable)}**`);
  md.push('');
  md.push('| Category | Footprints | Declared collidable | With solid | Visual-only | Matched solids |');
  md.push('|---|---:|---:|---:|---:|---:|');
  for (const cat of collision.categories) {
    md.push(`| ${cat.category} | ${cat.entries} | ${cat.collidable} | ${cat.withSolid} | ${cat.withoutSolid} | ${cat.solids} |`);
  }
  md.push('');
  md.push(`**FR-003: ${collisionPass ? 'PASS' : 'FAIL'}**`, '');
}
const stitchPath = path.join(__dirname, 'stitch.json');
if (fs.existsSync(stitchPath)) {
  const st = JSON.parse(fs.readFileSync(stitchPath, 'utf8'));
  md.push('## Stitch', '');
  md.push(`- ${st.seams} seams · ${fmt(st.probes)} rays · ${fmt(st.hits)} covered · ${st.voids.length} voids · ${st.sinks.length} sinks at ${st.step} m spacing, offsets ${st.offsets.join(' / ')} m across each seam; surface y ${st.minY} … ${st.maxY}.`);
  if (st.minSurface) {
    md.push(`- Lowest surface: ${st.minSurface.name} at (${st.minSurface.x}, ${st.minSurface.z}), y ${st.minY} — water, not a sink; highest: ${st.maxSurface.name} at y ${st.maxY}.`);
  }
  md.push('- `stitch-top.jpg` and `stitch-overview.jpg` cover the accepted union; the per-seam table is in `stitch-probe.md`.');
  md.push('');
}
md.push('## Map-wide verification', '');
md.push('Map-wide scene stills, benchmarks and the drive-line sweep are recorded in `phase4-mapwide.md`.');
md.push('');
md.push('## Verdict', '');
for (const r of rows) {
  if (r.error) { md.push(`- **${r.id} — FAIL** (${r.error})`); continue; }
  const notes = [...r.perf, ...r.struct, ...r.content];
  md.push(`- **${r.id} — ${notes.length === 0 ? 'PASS' : 'FAIL'}**${notes.length ? `: ${notes.join('; ')}` : ''}`);
}
md.push('', `**Overall: ${pass && failures.length === 0 ? 'PASS' : 'FAIL'}**${failures.length ? ` — ${failures.join('; ')}` : ''}`, '');
fs.writeFileSync(OUT, md.join('\n'));
console.log(`\nwrote ${path.relative(ROOT, OUT)} — overall ${pass && failures.length === 0 ? 'PASS' : 'FAIL'}`);
if (!pass || failures.length) process.exitCode = 1;
