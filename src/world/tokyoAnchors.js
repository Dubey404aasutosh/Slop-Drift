// Canonical named points on the Tokyo road network. Pure data: no Three.js and
// no DOM. The renderer and the sector manifest both read these, so a moved
// stop or drift zone can never disagree with the coverage report.
import { FLOOR_NAMES, FLOOR_RISE } from './Tokyo.js';

export const STREET_STOP_ANCHORS = Object.freeze([
  Object.freeze({ road: 0, station: 62, name: 'Arcade', jp: '渋谷ゲーム館', color: 0x35cfff }),
  Object.freeze({ road: 0, station: 1720, name: 'Electric Town', jp: '秋葉原電機', color: 0xef4c95 }),
  Object.freeze({ road: 1, station: 1800, name: 'Lantern Alley', jp: '新宿屋台', color: 0xff9945 }),
  Object.freeze({ road: 0, station: 3760, name: 'Pit Lane', jp: '深夜走行会', color: 0xaaf568 }),
]);

// The drift zone itself is the curve with the strongest bend inside [from, to].
// buildDriftSectors() keeps that search; the range and name live here.
export const DRIFT_SECTOR_ANCHORS = Object.freeze([
  Object.freeze({ road: 1, from: 520, to: 1150, name: 'Neon Switchback' }),
  Object.freeze({ road: 3, from: 180, to: 620, name: 'Dockside Slide' }),
  Object.freeze({ road: 0, from: 3330, to: 3830, name: 'Meet Showcase' }),
]);

export const LANDMARK_ANCHORS = Object.freeze([
  Object.freeze({ kind: 'speed-camera', road: 2, station: 1520, name: 'Expressway speed camera' }),
  Object.freeze({ kind: 'photo-point', road: 2, station: 180, name: 'Minato overlook' }),
  Object.freeze({ kind: 'tunnel', road: 2, station: 7400, name: 'Underground Echo tunnel' }),
  Object.freeze({ kind: 'gateway', road: 0, station: 235, name: 'Shibuya Central gateway' }),
  Object.freeze({ kind: 'gateway', road: 0, station: 1590, name: 'Electric Town gateway' }),
  Object.freeze({ kind: 'gateway', road: 1, station: 1390, name: 'Shinjuku Yokocho gateway' }),
  Object.freeze({ kind: 'gymkhana', road: 11, station: 45, name: 'Dock sector 1' }),
  Object.freeze({ kind: 'gymkhana', road: 11, station: 120, name: 'Dock sector 2' }),
  Object.freeze({ kind: 'gymkhana', road: 11, station: 195, name: 'Dock sector 3' }),
]);

// The eight lower decks plus the roof, at the stations the game already uses.
export const PARKADE_FLOOR_ANCHORS = Object.freeze(
  FLOOR_NAMES.map((label, floor) => Object.freeze({
    kind: 'parkade-floor',
    road: 4,
    station: 28 + 268 * floor,
    floor,
    label,
    y: (floor - 2) * FLOOR_RISE,
    name: 'Midnight Parkade ' + label,
  })),
);
