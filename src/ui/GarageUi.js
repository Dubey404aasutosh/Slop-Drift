// Pure markup and data helpers for the Wreckfest-inspired Garage, Forza-style Map Chooser,
// and Title/Loading Start Gate. Kept DOM-free so tests can exercise sorting and formatting in Node.

import { CARS } from '../vehicle/cars.js';
import { MAPS } from '../world/maps.js';
import { ICON } from './icons.js';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escHtml = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

export const HUB_TABS = Object.freeze([
  Object.freeze({ id: 'home', label: 'HOME', crumb: 'WELCOME BACK', heading: 'HOME' }),
  Object.freeze({ id: 'map', label: 'DRIVE NOW', crumb: 'SELECT REGION', heading: 'DRIVE NOW' }),
  Object.freeze({ id: 'garage', label: 'MY GARAGE', crumb: 'VIEW CARS', heading: 'MY GARAGE' }),
  // Off the bar too: the daily / contracts / rivals board, opened from the challenge rows on Drive Now.
  Object.freeze({ id: 'events', label: 'EVENTS', crumb: 'EVENTS & DAILY', heading: 'EVENTS', bar: false }),
  Object.freeze({ id: 'achievements', label: 'CHALLENGES', crumb: 'DRIVER LOG', heading: 'CHALLENGES' }),
  Object.freeze({ id: 'party', label: 'DRIVER CLUB', crumb: 'CONVOY LOBBY', heading: 'DRIVER CLUB' }),
  // Off the tab bar (bar: false): Leaderboard opens from World Tour and results, Options from the gear.
  Object.freeze({ id: 'leaderboard', label: 'LEADERBOARD', crumb: 'TIME SHEETS', heading: 'LEADERBOARD', bar: false }),
  Object.freeze({ id: 'settings', label: 'OPTIONS', crumb: 'TUNING & SETUP', heading: 'OPTIONS', bar: false }),
]);

export const CAR_SORT_MODES = Object.freeze([
  Object.freeze({ id: 'default', label: 'DEFAULT' }),
  Object.freeze({ id: 'class', label: 'BY CLASS' }),
  Object.freeze({ id: 'favorites', label: 'FAVORITES' }),
  Object.freeze({ id: 'name', label: 'BY NAME' }),
]);

const HAS_URL = typeof import.meta.url === 'string';
export const TITLE_BACKDROP_URL = HAS_URL ? new URL('../assets/ui/title-backdrop.webp', import.meta.url).href : '';

export const MAP_SUBTITLES = {
  tokyo: '<span lang="ja">東京・深夜</span> · Tokyo After Hours',
  hollow: 'Hollow Creek · The Forgotten Town',
  mussoorie: '<span lang="hi">मसूरी</span> · Mussoorie · Landour',
  alpine: 'Alpine Peak · High Summit Hairpins',
  jungle: 'Monsoon Run · Emerald Valley Pass',
  apex: 'APEX Grand Prix · International Motorsport Park',
};

export function mapSubtitleMarkup(mapId, map = null) {
  if (MAP_SUBTITLES[mapId]) return MAP_SUBTITLES[mapId];
  return escHtml(map?.label || mapId || 'Mussoorie');
}

/** Sort vehicles cleanly according to the active Wreckfest-style garage sort mode. */
export function sortCars(cars = CARS, sortMode = 'default', favorites = []) {
  const favSet = new Set(Array.isArray(favorites) ? favorites : []);
  const list = cars.slice();
  if (sortMode === 'class') {
    return list.sort((a, b) => (b.classRank || 0) - (a.classRank || 0) || a.label.localeCompare(b.label));
  }
  if (sortMode === 'name') {
    return list.sort((a, b) => a.label.localeCompare(b.label));
  }
  if (sortMode === 'favorites') {
    return list.sort((a, b) => Number(favSet.has(b.id)) - Number(favSet.has(a.id)) || (b.classRank || 0) - (a.classRank || 0));
  }
  return list;
}

/** Format the 4 primary rating bars shown in the Wreckfest-style Garage inspector. */
export function carRatingRows(car) {
  const r = car?.ratings || { acceleration: 6.5, topSpeed: 6.5, handling: 7.0, control: 7.5 };
  const fourthLabel = car?.drivetrain === 'AWD' ? 'TRAIL & GRIP' : 'DRIFT CONTROL';
  return [
    { id: 'acceleration', label: 'ACCELERATION', value: r.acceleration, icon: ICON.gauge },
    { id: 'topSpeed', label: 'MAX. SPEED', value: r.topSpeed, icon: ICON.speed },
    { id: 'handling', label: 'HANDLING', value: r.handling, icon: ICON.wheel },
    { id: 'control', label: fourthLabel, value: r.control, icon: ICON.shield },
  ];
}

/** Compact top-down schematic SVG highlighting the driven wheels (RWD vs AWD). */
export function driveUnitSvg(drivetrain = 'RWD') {
  const awd = drivetrain === 'AWD' || drivetrain === '4WD';
  const frontFill = awd ? 'var(--marigold)' : 'rgba(244,241,232,0.22)';
  const rearFill = 'var(--marigold)';
  return `
    <svg class="sdh-du-svg" viewBox="0 0 64 40" aria-hidden="true">
      <rect x="10" y="3" width="12" height="7" rx="1.5" fill="${frontFill}" stroke="var(--ink)" stroke-width="1.5"/>
      <rect x="42" y="3" width="12" height="7" rx="1.5" fill="${rearFill}" stroke="var(--ink)" stroke-width="1.5"/>
      <rect x="10" y="30" width="12" height="7" rx="1.5" fill="${frontFill}" stroke="var(--ink)" stroke-width="1.5"/>
      <rect x="42" y="30" width="12" height="7" rx="1.5" fill="${rearFill}" stroke="var(--ink)" stroke-width="1.5"/>
      <path d="M16 10v20M48 10v20M16 20h32" stroke="var(--chalk)" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="48" cy="20" r="3" fill="var(--marigold)" stroke="var(--ink)" stroke-width="1.4"/>
      ${awd ? '<circle cx="16" cy="20" r="3" fill="var(--marigold)" stroke="var(--ink)" stroke-width="1.4"/>' : ''}
      <path d="M4 20h6M5 17l-3 3 3 3" stroke="var(--marigold)" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

/** Category pill metadata for Forza-style event selector cards. */
export function eventCategoryBadge(mode) {
  if (!mode) return { tag: 'EVENT', cls: 'is-road' };
  if (mode.id === 'roam') return { tag: 'FREE ROAM', cls: 'is-roam' };
  if (mode.id === 'drift') return { tag: 'DRIFT ZONE', cls: 'is-drift' };
  if (mode.id === 'climb' || mode.id === 'peak') return { tag: 'HILL CLIMB', cls: 'is-climb' };
  if (mode.id === 'descent' || mode.id === 'peakdown') return { tag: 'TOUGE', cls: 'is-touge' };
  return { tag: 'CIRCUIT', cls: 'is-road' };
}

/** Mechanical blueprint/part SVGs rendered inside the Garage // Tuning showcase carousel cards. */
export function tuningPartSvg(slotId, stage = 0) {
  const accent = stage >= 3 ? '#6dff8b' : stage > 0 ? 'var(--marigold)' : '#9aa3ad';
  if (slotId === 'tires') {
    return `
      <svg class="sdh-part-svg" viewBox="0 0 120 68" aria-hidden="true">
        <ellipse cx="64" cy="36" rx="31" ry="26" fill="#181b20" stroke="#7d8792" stroke-width="2"/>
        <ellipse cx="52" cy="36" rx="25" ry="25" fill="#232830" stroke="#c7d0da" stroke-width="2"/>
        <ellipse cx="52" cy="36" rx="16" ry="16" fill="#101216" stroke="#8f9aa6" stroke-width="1.8"/>
        <circle cx="52" cy="36" r="5" fill="${accent}" stroke="#0d0f12" stroke-width="1.4"/>
        <path d="M52 20v11M52 41v11M38 28l9 5M57 39l9 5M38 44l9-5M57 33l9-5" stroke="#d9e0e8" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M72 13l11 4M78 20l11 4M81 28l11 3M81 36l11 2M79 44l11 1M74 52l10-1" stroke="#4f5863" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M59 24a12 12 0 0 1 6 12" fill="none" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
      </svg>`;
  }
  if (slotId === 'nitro') {
    return `
      <svg class="sdh-part-svg" viewBox="0 0 120 68" aria-hidden="true">
        <path d="M22 48c-8 0-12-8-6-17 4-6 14-5 19-10" fill="none" stroke="#8592a0" stroke-width="2.6" stroke-dasharray="3 2"/>
        <rect x="34" y="21" width="54" height="24" rx="12" fill="#222a35" stroke="#b8c3cf" stroke-width="2"/>
        <rect x="44" y="25" width="32" height="16" rx="2" fill="#14181f" stroke="${accent}" stroke-width="1.3"/>
        <text x="60" y="36" text-anchor="middle" fill="${accent}" font-family="sans-serif" font-size="10" font-weight="800" font-style="italic">N2O</text>
        <path d="M88 28h10v10H88z" fill="#c9a24b" stroke="#0f1114" stroke-width="1.5"/>
        <circle cx="96" cy="18" r="7" fill="#111418" stroke="#d5dde6" stroke-width="1.8"/>
        <path d="M96 18l3.5-3.5" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
        <path d="M98 33h13l4-4" fill="none" stroke="#d9e0e8" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
  }
  if (slotId === 'chassis') {
    return `
      <svg class="sdh-part-svg" viewBox="0 0 120 68" aria-hidden="true">
        <circle cx="42" cy="36" r="21" fill="#20252d" stroke="#cdd6df" stroke-width="2"/>
        <circle cx="42" cy="36" r="14" fill="none" stroke="#6d7885" stroke-width="1.4" stroke-dasharray="2 3"/>
        <circle cx="42" cy="36" r="7" fill="#101216" stroke="#b2bcc7" stroke-width="1.8"/>
        <path d="M51 17c8 3 13 10 13 19s-4 14-10 17l-6-7c4-2 6-6 6-10 0-5-2-9-7-11z" fill="${accent}" stroke="#0f1114" stroke-width="1.5"/>
        <g transform="rotate(-18 90 34)">
          <rect x="85" y="7" width="10" height="54" rx="3" fill="#2a3038" stroke="#c8d1db" stroke-width="1.7"/>
          <path d="M80 19l20-3M80 25l20-3M80 31l20-3M80 37l20-3M80 43l20-3" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
          <rect x="82" y="12" width="16" height="5" rx="1" fill="#8b96a3"/>
          <rect x="82" y="47" width="16" height="5" rx="1" fill="#8b96a3"/>
        </g>
      </svg>`;
  }
  return `
    <svg class="sdh-part-svg" viewBox="0 0 120 68" aria-hidden="true">
      <path d="M18 46h28c7 0 12-5 14-12l4-10c2-6 7-10 15-10h22" fill="none" stroke="#a6b1bc" stroke-width="7" stroke-linecap="round"/>
      <path d="M18 46h28c7 0 12-5 14-12l4-10c2-6 7-10 15-10h22" fill="none" stroke="#262c34" stroke-width="3.2" stroke-linecap="round"/>
      <circle cx="46" cy="34" r="18" fill="#1b2027" stroke="#cfd8e2" stroke-width="2.2"/>
      <circle cx="46" cy="34" r="11" fill="#101317" stroke="${accent}" stroke-width="1.8"/>
      <path d="M46 24v20M36 34h20M39 27l14 14M53 27 39 41" stroke="#b9c3ce" stroke-width="1.5"/>
      <circle cx="46" cy="34" r="3" fill="${accent}"/>
      <rect x="94" y="10" width="14" height="9" rx="2" fill="#2a313a" stroke="${accent}" stroke-width="1.6"/>
    </svg>`;
}

function dynoSmoothPath(values, maxVal, x0 = 26, x1 = 216, y0 = 86, y1 = 10) {
  const n = Math.max(2, values.length);
  const pts = values.map((v, idx) => {
    const x = x0 + ((x1 - x0) * idx) / (n - 1);
    const y = y0 - ((y0 - y1) * Math.max(0, Math.min(1, v / maxVal)));
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i += 1) {
    const [px, py] = pts[i - 1];
    const [cx, cy] = pts[i];
    const mx = ((px + cx) / 2).toFixed(1);
    const my = ((py + cy) / 2).toFixed(1);
    d += ` Q ${px} ${py} ${mx} ${my}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  d += ` L ${lx} ${ly}`;
  return { line: d, area: `${d} L ${lx} ${y0} L ${pts[0][0]} ${y0} Z`, end: pts[pts.length - 1] };
}

/** Dual-curve SVG Torque / Horsepower dyno chart for the Garage Tuning inspector. */
export function dynoGraphSvg(telemetry) {
  const maxVal = telemetry?.maxDynoVal || 400;
  const now = telemetry?.curveNow || { torque: [220, 310, 360, 340], hp: [110, 190, 290, 330] };
  const next = telemetry?.curveNext || null;
  const tqNow = dynoSmoothPath(now.torque, maxVal);
  const hpNow = dynoSmoothPath(now.hp, maxVal);
  const tqNext = next ? dynoSmoothPath(next.torque, maxVal) : null;
  const hpNext = next ? dynoSmoothPath(next.hp, maxVal) : null;

  const ticks = [1, 0.75, 0.5, 0.25, 0].map((f) => {
    const y = (86 - (76 * f)).toFixed(1);
    const val = Math.round(maxVal * f);
    return `
      <line x1="26" y1="${y}" x2="216" y2="${y}" stroke="rgba(244,241,232,0.12)" stroke-width="0.9"/>
      <text x="22" y="${Number(y) + 2.5}" text-anchor="end" fill="rgba(244,241,232,0.52)" font-family="monospace" font-size="6.8">${val}</text>`;
  }).join('');

  return `
    <svg class="sdh-dyno-svg" viewBox="0 0 224 100" aria-hidden="true">
      <defs>
        <linearGradient id="sdhDynoTqFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2b01e" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#f2b01e" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="sdhDynoHpFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a8f028" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#a8f028" stop-opacity="0.03"/>
        </linearGradient>
      </defs>
      ${ticks}
      <line x1="73" y1="10" x2="73" y2="86" stroke="rgba(244,241,232,0.08)" stroke-width="0.9"/>
      <line x1="121" y1="10" x2="121" y2="86" stroke="rgba(244,241,232,0.08)" stroke-width="0.9"/>
      <line x1="168" y1="10" x2="168" y2="86" stroke="rgba(244,241,232,0.08)" stroke-width="0.9"/>
      <path d="${tqNow.area}" fill="url(#sdhDynoTqFill)"/>
      <path d="${hpNow.area}" fill="url(#sdhDynoHpFill)"/>
      <path d="${tqNow.line}" fill="none" stroke="#f2b01e" stroke-width="2" stroke-linecap="round"/>
      <path d="${hpNow.line}" fill="none" stroke="#b6f536" stroke-width="2.2" stroke-linecap="round"/>
      ${tqNext ? `<path d="${tqNext.line}" fill="none" stroke="#ffd86b" stroke-width="1.6" stroke-dasharray="4 3"/>` : ''}
      ${hpNext ? `<path d="${hpNext.line}" fill="none" stroke="#53ecff" stroke-width="1.8" stroke-dasharray="4 3"/>` : ''}
      <circle cx="${hpNow.end[0]}" cy="${hpNow.end[1]}" r="2.6" fill="#b6f536"/>
      ${hpNext ? `<circle cx="${hpNext.end[0]}" cy="${hpNext.end[1]}" r="2.8" fill="#53ecff"/>` : ''}
      <text x="28" y="96" fill="#f2b01e" font-family="monospace" font-size="6.6" letter-spacing="0.8">TORQUE NM</text><text x="80" y="96" fill="#b6f536" font-family="monospace" font-size="6.6" letter-spacing="0.8">POWER HP</text>
      <text x="216" y="96" text-anchor="end" fill="#b6f536" font-family="monospace" font-size="6.8">${Math.round((now.redlineRpm || 7000) / 100) / 10}K RPM</text>
    </svg>`;
}

/** Knurled rotary boost pressure dial SVG for the Dyno Rack switchplate. */
export function boostDialSvg(dialNorm = 0.25) {
  const angle = Math.round(-125 + Math.max(0, Math.min(1, dialNorm)) * 250);
  return `
    <svg class="sdh-dial-svg" viewBox="0 0 56 56" aria-hidden="true">
      <circle cx="28" cy="28" r="23" fill="none" stroke="rgba(244,241,232,0.22)" stroke-width="3" stroke-dasharray="2.5 3.5"/>
      <circle cx="28" cy="28" r="16" fill="#171a20" stroke="#7d8792" stroke-width="2"/>
      <g transform="rotate(${angle} 28 28)">
        <line x1="28" y1="28" x2="28" y2="14" stroke="var(--marigold)" stroke-width="2.6" stroke-linecap="round"/>
      </g>
      <circle cx="28" cy="28" r="3" fill="#c5cdd6"/>
    </svg>`;
}

/** Top bar shared by every hub screen: back, logo, section tabs, credits, XP and driver. */
export function hubHeaderMarkup(uid, chaiGlass) {
  const tabs = HUB_TABS.filter((t) => t.bar !== false).map((t) => `
    <button type="button" class="sdh-hub-tab" data-act="hub-tab" data-hub-tab="${escHtml(t.id)}" aria-selected="false">
      <span>${escHtml(t.label)}</span>
      <i class="sdh-tab-count sdh-num" data-tab-count="${escHtml(t.id)}" hidden></i>
    </button>`).join('');
  return `
    <header class="sdh-hub-top" aria-label="Starting navigation">
      <div class="sdh-hub-crumb">
        <span class="sdh-hub-eyebrow" data-hub="crumb">WELCOME BACK</span>
        <h1 class="sdh-hub-heading" data-hub="heading">HOME</h1>
      </div>
      <div class="sdh-hub-bar">
        <button type="button" class="sdh-hub-back" data-act="hub-tab" data-hub-tab="home" aria-label="Back to home" title="Home">${ICON.chevronLeft}</button>
        <div class="sdh-hub-brand">
          <div class="sdh-brand sdh-brand-hub"><span>SLOP <em>DRIFT</em></span><i class="sdh-slashes" aria-hidden="true"></i>${chaiGlass}</div>
          <span class="sdh-hub-tagline">ASPHALT CULTURE</span>
        </div>
        <nav class="sdh-hub-nav" aria-label="Main sections">
          <button type="button" class="sdh-hub-bumper" data-act="hub-prev" aria-label="Previous section" title="Previous tab (Q)"><kbd>Q</kbd></button>
          <div class="sdh-hub-tabs" role="tablist">${tabs}</div>
          <button type="button" class="sdh-hub-bumper" data-act="hub-next" aria-label="Next section" title="Next tab (E)"><kbd>E</kbd></button>
        </nav>
        <button type="button" class="sdh-hub-convoy" data-act="hub-tab" data-hub-tab="party" title="Online drivers & Party">
          <span class="sdh-hub-convoy-dots" data-hub="convoyDots"></span>
          <span class="sdh-hub-convoy-plus">+</span>
          <span class="sdh-hub-convoy-txt"><i class="sdh-dot"></i><span data-p="connText">Offline</span></span>
        </button>
        <div class="sdh-hub-pills">
          <button type="button" class="sdh-hub-stat sdh-hub-mapstat" data-act="hub-tab" data-hub-tab="map" title="Current region">
            ${ICON.map}<span class="sdh-num" data-hub="mapName">MUSSOORIE</span>
          </button>
          <button type="button" class="sdh-hub-stat" data-act="hub-tab" data-hub-tab="achievements" title="Medals earned">
            ${ICON.trophy}<span class="sdh-num" data-hub="medalCount">0</span>
          </button>
          <button type="button" class="sdh-hub-stat sdh-hub-credits" data-act="hub-tab" data-hub-tab="garage" title="Chai Credits — spend in Garage Upgrades">
            ${ICON.chai}<span class="sdh-hub-statcol"><small>CHAI CREDITS</small><span class="sdh-num" data-p="credits">150</span></span>
          </button>
          <button type="button" class="sdh-checkin-chip" data-act="open-checkin" title="7-Day Daily Check-In Rewards" hidden>
            <span data-checkin="chipText">DAY 1</span>
            <em class="sdh-checkin-dot" data-checkin="dot" hidden></em>
          </button>
          <span class="sdh-weekend-pill" data-p="weekend" title="Weekend Flash: +25% XP & CR (Fri-Sun UTC)" hidden>+25% WKND</span>
          <div class="sdh-hub-xpbox" title="Driver XP progress">
            <div class="sdh-hub-xprow">
              <b class="sdh-hub-xplv">XP LV <span class="sdh-num" data-p="level">1</span></b>
              <span class="sdh-num" data-hub="xpFraction">0 / 150 XP</span>
            </div>
            <div class="sdh-xp sdh-hub-xpbar"><i data-p="xp"></i></div>
          </div>
          <div class="sdh-hub-driver">
            <img class="sdh-driver-avatar" data-p="avatar" alt="" hidden>
            <div class="sdh-hub-driver-meta">
              <div class="sdh-hub-driver-row">
                <button type="button" class="sdh-pb-name" data-act="rename" title="Rename driver">
                  <span data-p="name">Driver</span>${ICON.pencil}
                </button>
                <button type="button" class="sdh-guest-save" data-act="cg-login" title="Log in to save progress across devices" hidden>Log in</button>
              </div>
              <input class="sdh-pb-input" type="text" maxlength="16" autocomplete="off" spellcheck="false" aria-label="Driver name" hidden>
              <span class="sdh-hub-level">LEVEL <b class="sdh-num" data-p="level">1</b></span>
            </div>
            <span class="sdh-lv-badge sdh-num" data-p="level">1</span>
          </div>
          <button type="button" class="sdh-hub-settings" data-act="hub-tab" data-hub-tab="settings" title="Settings">${ICON.sliders}<span>SETTINGS</span></button>
          <button type="button" class="sdh-icon sdh-icon-plain sdh-fs" data-act="fullscreen" aria-label="Fullscreen" title="Fullscreen (F)">${ICON.expand}${ICON.shrink}</button>
        </div>
      </div>
    </header>`;
}

/** Home: the big slanted menu on the left, your car turning in place on the right (Game.js spins it). */
export function homeHubMarkup() {
  const btn = (tab, icon, label, extra = '') => `
        <button type="button" class="sdh-home-btn${extra}" data-act="hub-tab" data-hub-tab="${tab}">
          <span class="sdh-home-ico">${icon}</span><span class="sdh-home-label">${label}</span>
        </button>`;
  return `
    <section class="sdh-hub-view sdh-home-view" data-hub-view="home" aria-label="Home">
      <div class="sdh-home-left">
        <p class="sdh-home-hello">WELCOME BACK, <b data-p="name">DRIVER</b></p>
        <h2 class="sdh-home-logo"><span>SLOP</span><em>DRIFT</em></h2>
        <p class="sdh-home-tag">DRIFT <i>/</i> RALLY <i>/</i> ASCEND <span class="sdh-slashes" aria-hidden="true"></span></p>
        <nav class="sdh-home-menu" aria-label="Main menu">
          <button type="button" class="sdh-home-btn is-primary" data-act="hub-tab" data-hub-tab="map">
            <span class="sdh-home-label">DRIVE NOW</span><span class="sdh-home-chev" aria-hidden="true">&raquo;</span><kbd>ENTER</kbd>
          </button>
          ${btn('garage', ICON.spanner, 'MY GARAGE')}
          ${btn('achievements', ICON.flag || ICON.trophy, 'CHALLENGES', ' is-veteran')}
          ${btn('party', ICON.party, 'DRIVER CLUB', ' is-veteran')}
          ${btn('settings', ICON.sliders, 'SETTINGS', ' is-minor')}
        </nav>
      </div>
      <div class="sdh-home-stage" data-home-stage aria-label="Your car: drag to spin it">
        <span class="sdh-stage-hint">DRAG TO SPIN 360°</span>
      </div>
      <footer class="sdh-home-foot">
        <button type="button" class="sdh-home-region" data-act="hub-tab" data-hub-tab="map">
          <span class="sdh-home-k">FEATURED REGION</span>
          <b data-home="region">MUSSOORIE</b>
          <svg class="sdh-home-peak" viewBox="0 0 64 28" aria-hidden="true"><path d="M2 26 22 6l8 9 7-6 25 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M18 10l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>
          <small data-home="regionSub">HIMALAYAN HILL DRIFT</small>
        </button>
        <button type="button" class="sdh-home-car" data-act="hub-tab" data-hub-tab="garage">
          <span class="sdh-home-k">CURRENT CAR</span>
          <b data-home="car">RALLY HATCH</b>
          <em class="sdh-num" data-home="carClass">B185</em>
        </button>
        <button type="button" class="sdh-home-next" data-act="title-roam" data-kind="roam">
          <span class="sdh-hn-top">
            <span class="sdh-hn-pulse" aria-hidden="true"></span>
            <span class="sdh-home-k" data-home="nextKind">QUICK DRIVE</span>
            <em class="sdh-hn-streak" data-home="streak" hidden></em>
          </span>
          <b class="sdh-hn-title" data-home="nextLabel">FREE ROAM</b>
          <span class="sdh-hn-goals" data-home="goals"></span>
          <span class="sdh-hn-reward sdh-num" data-home="reward" hidden></span>
          <span class="sdh-home-chev" aria-hidden="true">&raquo;</span>
        </button>
      </footer>
    </section>`;
}

/**
 * Garage: one car at a time (‹ › to change), its name, tier and four stat bars on the left, then
 * PAINT / RIMS / NEON / UPGRADES tabs over a tray. Locked cars show in grey-black (MetaLayer.applyLook).
 */
export function garageHubMarkup() {
  const tab = (id, icon, label) => `
          <button type="button" class="sdh-gtab" data-act="garage-mode" data-gmode="${id}" role="tab" aria-selected="false">
            <span class="sdh-gtab-ico">${icon}</span><span>${label}</span>
          </button>`;
  return `
    <section class="sdh-hub-view sdh-garage-view" data-hub-view="garage" aria-label="Garage">
      <div class="sdh-tune-banner" data-g="tuneBanner" hidden>
        <div class="sdh-tune-banner-row">
          <span class="sdh-tune-banner-title">GARAGE <em>//</em> TUNING</span>
          <span class="sdh-tune-banner-hazard" aria-hidden="true"></span>
        </div>
      </div>

      <div class="sdh-garage-main">
        <div class="sdh-garage-left">
          <div class="sdh-garage-inspect" data-gpanel="view">
            <div class="sdh-car-titlerow">
              <h2 class="sdh-car-hero" data-g="title">RALLY HATCH</h2>
              <span class="sdh-tier" title="Performance class"><span>TIER</span><b data-g="tier">B</b></span>
            </div>
            <p class="sdh-car-sub"><span data-g="category">DRIFT SPEC</span> · <span data-g="drivetrain">RWD</span> · <span data-g="gearbox">6-SPD</span></p>
            <div class="sdh-car-lock-note" data-g="lockNote" hidden></div>
            <div class="sdh-stat-list" data-g="stats"></div>
            <div class="sdh-garage-cta-stack">
              <button type="button" class="sdh-btn sdh-btn-primary sdh-garage-go" data-act="goto-map">
                <span>DRIVE THIS CAR</span><span class="sdh-home-chev" aria-hidden="true">&raquo;</span>
              </button>
              <button type="button" class="sdh-btn sdh-btn-primary sdh-garage-buy-car" data-act="car-buy-early" hidden>
                ${ICON.lock}<span>UNLOCK</span>
              </button>
              <button type="button" class="sdh-btn sdh-garage-trial" data-act="car-test-drive" hidden>
                ${ICON.play}<span>TEST DRIVE (1 RUN)</span>
              </button>
            </div>
          </div>
        </div>

        <div class="sdh-garage-stage" data-garage-stage aria-label="3D vehicle showcase — drag to rotate">
          <img class="sdh-garage-fallback-img" alt="" decoding="async">
          <button type="button" class="sdh-stage-arrow is-prev" data-act="car-prev" aria-label="Previous car" title="Previous car (←)">${ICON.chevronLeft}</button>
          <button type="button" class="sdh-stage-arrow is-next" data-act="car-next" aria-label="Next car" title="Next car (→)">${ICON.chevronRight}</button>
          <div class="sdh-garage-lockmark" data-g="lockMark" hidden>${ICON.lock}<b data-g="lockLevel">LEVEL 6</b></div>
          <div class="sdh-tune-pins" data-g="tunePins" hidden>
            <button type="button" class="sdh-tune-pin is-left" data-act="tune-focus" data-slot="tires" title="Tyres: grip and steering lock">
              <span class="sdh-tune-pin-box">
                <small>TYRE GRIP</small>
                <b class="sdh-num" data-tune="grip">1.12μ</b>
                <em class="sdh-tune-pin-sub" data-tune="lock">LOCK 34°</em>
              </span>
              <span class="sdh-tune-leader" aria-hidden="true"><i></i></span>
            </button>
            <button type="button" class="sdh-tune-pin is-right" data-act="tune-focus" data-slot="engine" title="Engine: peak power and torque">
              <span class="sdh-tune-leader" aria-hidden="true"><i></i></span>
              <span class="sdh-tune-pin-box">
                <small>PEAK POWER</small>
                <b class="sdh-num" data-tune="power">250 HP</b>
                <em class="sdh-tune-pin-sub" data-tune="torque">360 NM · 7.2K RPM</em>
              </span>
            </button>
          </div>
          <div class="sdh-garage-lighting" role="group" aria-label="Preview lighting">
            <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="dawn">DAWN</button>
            <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="day">DAY</button>
            <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="sunset">DUSK</button>
            <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="night">NIGHT</button>
            <button type="button" class="sdh-light-btn sdh-light-lamps" data-act="garage-lights" aria-pressed="false" title="Toggle headlights (H)">LAMPS</button>
          </div>
          <div class="sdh-garage-count sdh-num" data-g="carCount">1 / 8</div>
          <div class="sdh-stage-hint">DRAG TO ROTATE 360°</div>
        </div>

        <aside class="sdh-tune-dyno" data-g="tuneDyno" aria-label="Dyno Telemetry &amp; Tuning Inspector" hidden>
          <div class="sdh-dyno-hazard" aria-hidden="true"></div>
          <div class="sdh-dyno-body">
            <div class="sdh-dyno-head">
              <span class="sdh-dyno-slot" data-tune="slotLabel">ENGINE &amp; TURBO</span>
              <span class="sdh-dyno-stage sdh-num" data-tune="stageLabel">STOCK</span>
            </div>
            <div class="sdh-dyno-graph" data-tune="dynoGraph"></div>
            <div class="sdh-dyno-controls">
              <div class="sdh-dyno-switch is-info" title="Which wheels the engine drives">
                <small>DRIVE</small>
                <span class="sdh-rocker" data-tune="driveRocker"><i></i></span>
                <b class="sdh-num" data-tune="driveState">RWD</b>
              </div>
              <button type="button" class="sdh-dyno-switch" data-act="tune-focus" data-slot="nitro" title="Nitrous: tank and thrust">
                <small>N2O</small>
                <span class="sdh-rocker" data-tune="nitroRocker"><i></i></span>
                <b class="sdh-num" data-tune="nitroState">NOT FITTED</b>
              </button>
              <button type="button" class="sdh-dyno-dial" data-act="tune-focus" data-slot="engine" title="Power-to-weight: horsepower per tonne">
                <small>POWER / WEIGHT</small>
                <span class="sdh-dial-wrap" data-tune="dialWrap"></span>
                <b class="sdh-num" data-tune="dialValue">150 HP/T</b>
              </button>
            </div>
            <div class="sdh-dyno-bars" data-tune="dynoBars"></div>
            <p class="sdh-dyno-effect" data-tune="stageEffect"></p>
            <button type="button" class="sdh-dyno-equip" data-act="buy-upgrade" data-slot="engine" data-tune="equipBtn">
              <span class="sdh-dyno-equip-cap" aria-hidden="true"></span>
              <span class="sdh-dyno-equip-label"><span class="sdh-num" data-tune="equipLabel">EQUIP · 210 CR</span></span>
              <span class="sdh-dyno-equip-cap" aria-hidden="true"></span>
            </button>
            <button type="button" class="sdh-btn sdh-btn-bonus sdh-ad-cr-btn" data-act="garage-ad-credits" hidden>
              ${ICON.chai}<span>+150 CR (AD)</span>
            </button>
          </div>
        </aside>
      </div>

      <div class="sdh-garage-bottom">
        <div class="sdh-gtabs" role="tablist" aria-label="Customise">
          ${tab('paint', ICON.paint, 'PAINT')}
          ${tab('rim', ICON.wheel, 'RIMS')}
          ${tab('neon', ICON.flame, 'NEON')}
          ${tab('upgrades', ICON.spanner, 'TUNING')}
        </div>
        <div class="sdh-gtray">
          <div class="sdh-gtray-pane" data-gtray="paint">
            <div class="sdh-gtray-head">
              <span class="sdh-gtray-k">PAINT</span>
              <div class="sdh-wrap-filters" role="group" aria-label="Filter wraps">
                <button type="button" class="sdh-subpill is-on" data-act="wrap-filter" data-wrap-cat="all">ALL</button>
                <button type="button" class="sdh-subpill" data-act="wrap-filter" data-wrap-cat="GLOSS">GLOSS</button>
                <button type="button" class="sdh-subpill" data-act="wrap-filter" data-wrap-cat="SATIN">SATIN</button>
                <button type="button" class="sdh-subpill" data-act="wrap-filter" data-wrap-cat="FLIP">FLIP</button>
                <button type="button" class="sdh-subpill" data-act="wrap-filter" data-wrap-cat="CARBON">CARBON</button>
                <button type="button" class="sdh-subpill" data-act="wrap-filter" data-wrap-cat="METAL">METAL</button>
              </div>
              <button type="button" class="sdh-btn sdh-btn-bonus sdh-try-wrap-btn" data-act="paint-try-ad" hidden>
                ${ICON.paint}<span>Try Locked Wrap (Ad)</span>
              </button>
            </div>
            <div class="sdh-gtray-row">
              <div class="sdh-cos-grid" data-slot-grid="paint"></div>
            </div>
          </div>
          <div class="sdh-gtray-pane" data-gtray="rim" hidden>
            <div class="sdh-gtray-head"><span class="sdh-gtray-k">RIMS</span></div>
            <div class="sdh-gtray-row"><div class="sdh-cos-grid" data-slot-grid="rim"></div></div>
          </div>
          <div class="sdh-gtray-pane" data-gtray="neon" hidden>
            <div class="sdh-gtray-head"><span class="sdh-gtray-k">NEON UNDERGLOW</span><small class="sdh-group-hint">shines at night · G toggles</small></div>
            <div class="sdh-gtray-row"><div class="sdh-cos-grid" data-slot-grid="neon"></div></div>
          </div>
          <div class="sdh-gtray-pane sdh-garage-upgrades" data-gtray="upgrades" data-gpanel="upgrades" hidden>
            <div class="sdh-gtray-head">
              <span class="sdh-gtray-k" data-g="upgradesTitle">TUNING · RALLY HATCH</span>
              <span class="sdh-upgrades-cr"><b class="sdh-num" data-p="credits">150</b> CR</span>
            </div>
            <div class="sdh-upgrades-list" data-g="upgradesList"></div>
          </div>
        </div>
      </div>
      <p class="sdh-credit">Hill 4x4 model: "Mahindra - Thar Roxx" by ansari_studios, CC BY 4.0.</p>
    </section>`;
}

/** Forza Horizon-inspired Mountain Map & Event Route Chooser. */
export function forzaMapHubMarkup() {
  const regions = Object.values(MAPS).map((map) => `
    <button type="button" class="sdh-forza-region" data-act="map-preview" data-map="${escHtml(map.id)}" aria-pressed="false">
      ${map.preview ? `<img class="sdh-forza-region-img" src="${escHtml(map.preview)}" alt="" decoding="async">` : ''}
      <span class="sdh-forza-region-body">
        <span class="sdh-forza-region-top">
          <b>${escHtml(map.label)}</b>
          <span class="sdh-forza-region-badge" data-fmap-badge="${escHtml(map.id)}">PREVIEW</span>
        </span>
        <small>${escHtml(map.tagline)}</small>
      </span>
    </button>`).join('');

  const count = Object.keys(MAPS).length;
  return `
    <section class="sdh-hub-view sdh-forza-view" data-hub-view="map" aria-label="Choose region and stage" hidden>
      <div class="sdh-forza-backdrop" aria-hidden="true"><img class="sdh-forza-bgimg" alt="" decoding="async"></div>
      <aside class="sdh-forza-side">
        <header class="sdh-tour-head">
          <h2 class="sdh-tour-title">SELECT<br>REGION <span class="sdh-slashes" aria-hidden="true"></span></h2>
          <p class="sdh-tour-sub">A DRIFT JOURNEY ACROSS ${count} REGIONS</p>
        </header>
        <div class="sdh-forza-regions" role="group" aria-label="Regions">
          <div class="sdh-region-group" data-group="open">Unlocked</div>
          ${regions}
          <div class="sdh-region-group" data-group="locked">Locked · level up to open</div>
        </div>
      </aside>

      <div class="sdh-forza-grid">
        <div class="sdh-forza-info">
          <header class="sdh-forza-title">
            <span class="sdh-map-stage-status">Driving now</span>
            <h2 class="sdh-map-stage-name">Mussoorie</h2>
            <p class="sdh-map-stage-tag"></p>
          </header>
          <div class="sdh-stage-pick" role="group" aria-label="Choose stage">
            <button type="button" class="sdh-stage-step" data-act="forza-step" data-dir="-1" aria-label="Previous stage">${ICON.chevronLeft}</button>
            <div class="sdh-stage-plate" data-forza="plate" aria-live="polite"></div>
            <button type="button" class="sdh-stage-step" data-act="forza-step" data-dir="1" aria-label="Next stage">${ICON.chevronRight}</button>
          </div>
          <div class="sdh-stage-pips" data-forza="pips" role="group" aria-label="Stages"></div>
          <dl class="sdh-stage-rows" data-forza="rows"></dl>
          <div class="sdh-stage-medals" data-forza="medals"></div>
        </div>

        <div class="sdh-forza-stage">
          <div class="sdh-forza-stage-tools">
            <button type="button" class="sdh-subpill is-on" data-act="forza-view" data-fview="map">ROUTE</button>
            <button type="button" class="sdh-subpill" data-act="forza-view" data-fview="drone">DRONE PREVIEW</button>
          </div>
          <div class="sdh-forza-canvas-wrap">
            <div class="sdh-stage-route" data-forza="route"></div>
            <div class="sdh-map-frame sdh-forza-drone" hidden>
              <img class="sdh-map-shot" alt="" decoding="async">
              <video class="sdh-map-clip" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
            </div>
          </div>
          <div class="sdh-forza-row">
            <div class="sdh-forza-car-pill">
              <span>CAR</span>
              <b data-forza="activeCar">RALLY HATCH · B185</b>
              <button type="button" class="sdh-subpill" data-act="hub-tab" data-hub-tab="garage">CHANGE</button>
            </div>
            <div class="sdh-forza-tod" role="group" aria-label="Time of day">
              <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="dawn">DAWN</button>
              <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="day">DAY</button>
              <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="sunset">DUSK</button>
              <button type="button" class="sdh-light-btn" data-act="garage-time" data-time="night">NIGHT</button>
            </div>
          </div>
          ${typeof __CRAZYGAMES_BUILD__ !== 'undefined' && __CRAZYGAMES_BUILD__ ? '<div class="sdh-banner-slot sdh-banner-slot-wide" id="sd-banner-map" aria-label="Advertisement"></div>' : ''}
          <div class="sdh-forza-launch">
            <button type="button" class="sdh-btn sdh-forza-roam" data-act="forza-roam">
              ${ICON.compass || ICON.map}<span>FREE ROAM</span>
            </button>
            <button type="button" class="sdh-btn sdh-btn-primary sdh-forza-start" data-act="forza-start">
              <span data-forza="startLabel">DRIVE STAGE</span><span class="sdh-home-chev" aria-hidden="true">&raquo;</span>
            </button>
            <button type="button" class="sdh-btn sdh-btn-primary sdh-map-go" data-act="map-go" hidden></button>
          </div>
        </div>
      </div>
    </section>`;
}
