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
      </div>

      <div class="sdh-garage-bottom">
        <div class="sdh-gtabs" role="tablist" aria-label="Customise">
          ${tab('paint', ICON.paint, 'PAINT')}
          ${tab('rim', ICON.wheel, 'RIMS')}
          ${tab('neon', ICON.flame, 'NEON')}
          ${tab('upgrades', ICON.spanner, 'UPGRADES')}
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
              <button type="button" class="sdh-btn sdh-btn-bonus sdh-ad-cr-btn" data-act="garage-ad-credits" hidden>
                ${ICON.chai}<span>+150 CR (AD)</span>
              </button>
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
          <div class="sdh-track-head">
            <span class="sdh-section-label" data-forza="eventsTitle">SELECT TRACK</span>
          </div>
          <div class="sdh-forza-events" data-forza="events" role="group" aria-label="Tracks"></div>
          <div class="sdh-track-detail" data-forza="info"></div>
          <div class="sdh-forza-meta" data-forza="meta" hidden></div>
        </div>

        <div class="sdh-forza-stage">
          <div class="sdh-forza-stage-tools">
            <button type="button" class="sdh-subpill is-on" data-act="forza-view" data-fview="map">ROUTE MAP</button>
            <button type="button" class="sdh-subpill" data-act="forza-view" data-fview="drone">DRONE PREVIEW</button>
          </div>
          <div class="sdh-forza-canvas-wrap">
            <canvas class="sdh-overview sdh-overview-forza" aria-label="Interactive route map"></canvas>
            <div class="sdh-forza-pins" data-forza="pins"></div>
            <div class="sdh-map-frame sdh-forza-drone" hidden>
              <img class="sdh-map-shot" alt="" decoding="async">
              <video class="sdh-map-clip" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
            </div>
          </div>
          <ul class="sdh-map-stage-chips"></ul>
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
