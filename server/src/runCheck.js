// Does a submitted ghost look like a car actually drove it? Not a full replay (a 2-minute physics re-run would
// blow the Workers free tier's CPU budget), but the things a forged ghost gets wrong: speed, acceleration,
// respawn teleports, the run's length, and, for drift scores, whether the car was ever sideways.
// Shared by the Worker (validateSubmission), scripts/admin.mjs audit and the tests.
//
// shortcut: kinematic checks only; a forger who simulates believable physics still passes. Upgrade to a queued
// deterministic replay (Durable Object or Queue consumer) if the boards are ever seriously contested.
import { decodeGhost, STEER_TELEPORT } from '../../src/ghost/ghostCodec.js';
import { getMode } from '../../src/config.js';
import { parseTrackKey } from '../../src/meta/trackKey.js';

/** Horizontal speed no car reaches, even the GT on nitro downhill (m/s; 110 m/s = 396 km/h). */
export const MAX_SPEED = 110;
/** Speed gained over half a second, ceiling (m/s): 25 m/s in 0.5 s is 5 g. Crashes only slow you down. */
export const MAX_SPEED_GAIN = 25;
/** Vertical movement per sample, ceiling (m): free fall for 6 s is still under 6 m per 0.1 s. */
export const MAX_VERTICAL_STEP = 8;
/** A respawn puts you back on the road near where you were. */
export const MAX_TELEPORT_JUMP = 600;
/**
 * Respawn jumps may add up to this share of the distance actually driven (with a floor), so respawns cannot
 * shortcut the track. Monsoon Run's jump and bridge make honest runs respawn 15-20 times in four minutes.
 */
export const TELEPORT_DISTANCE_SHARE = 0.25;
export const TELEPORT_DISTANCE_FLOOR = 800;
/** Speeds are measured over a few samples: one recorder hitch (a single sample jumping) must not count as speed. */
const SPEED_SPAN = 3;
export const DRIFT_SLIP_DEG = 6;
export const DRIFT_MIN_SPEED = 8;
/**
 * Drift points per second of sliding, ceiling. DriftScorer tops out near 400/s (16 x 2.2 speed x 1.72 time
 * x 5 multiplier x 1.2 grip x 1.1 handbrake); wall taps and style bonuses can roughly double that.
 */
export const MAX_POINTS_PER_DRIFT_SECOND = 900;
export const DRIFT_SCORE_SLACK = 1000;
const DURATION_TOLERANCE = 5;

const Q = 1 / 32767;

/**
 * @param {string} ghostText  base64 ghost from the client
 * @param {{modeId: string, kind: 'time'|'score', time?: number, score?: number}} claim
 * @returns {{ok: true, stats: object} | {ok: false, reason: string, stats?: object}}
 */
export function checkRun(ghostText, claim) {
  const ghost = decodeGhost(ghostText);
  if (!ghost) return { ok: false, reason: 'bad-ghost' };
  if (ghost.modeId !== claim.modeId) return { ok: false, reason: 'ghost-mode-mismatch' };
  const { rate, count, positions, rotations, steer } = ghost;
  if (count < rate * 5) return { ok: false, reason: 'ghost-too-short' };
  const duration = (count - 1) / rate;
  const dt = 1 / rate;

  if (claim.kind === 'score') {
    const limit = getMode(parseTrackKey(claim.modeId).modeId)?.timeLimit;
    if (limit && Math.abs(duration - limit) > DURATION_TOLERANCE) return { ok: false, reason: 'ghost-duration-mismatch' };
  }

  // cum[i]: distance driven up to sample i; hops[i]: respawns up to sample i (a respawn's jump is not driving).
  const cum = new Float64Array(count);
  const hops = new Int32Array(count);
  let teleportDistance = 0;
  let driftSamples = 0;
  for (let i = 1; i < count; i += 1) {
    const dx = positions[i * 3] - positions[i * 3 - 3];
    const dy = positions[i * 3 + 1] - positions[i * 3 - 2];
    const dz = positions[i * 3 + 2] - positions[i * 3 - 1];
    const step = Math.hypot(dx, dz);
    hops[i] = hops[i - 1];
    cum[i] = cum[i - 1];
    if (steer[i] === STEER_TELEPORT) {
      hops[i] += 1;
      teleportDistance += step;
      if (step > MAX_TELEPORT_JUMP) return { ok: false, reason: 'ghost-teleport', stats: { at: i / rate } };
      continue;
    }
    if (Math.abs(dy) > MAX_VERTICAL_STEP) return { ok: false, reason: 'ghost-vertical', stats: { at: i / rate } };
    cum[i] += step;

    // Slip: angle between where the car points (-Z rotated by its quaternion) and where it is going.
    if (step / dt >= DRIFT_MIN_SPEED) {
      const x = rotations[i * 4] * Q;
      const y = rotations[i * 4 + 1] * Q;
      const z = rotations[i * 4 + 2] * Q;
      const w = rotations[i * 4 + 3] * Q;
      const fx = -2 * (x * z + w * y);
      const fz = -(1 - 2 * (x * x + y * y));
      const cos = (fx * dx + fz * dz) / (Math.hypot(fx, fz) * step || 1);
      const slip = Math.acos(Math.max(-1, Math.min(1, cos))) * (180 / Math.PI);
      if (slip >= DRIFT_SLIP_DEG && slip <= 120) driftSamples += 1;
    }
  }
  const clean = (from, to) => hops[to] === hops[from]; // no respawn inside (from, to]
  const speedOver = (from, to) => (cum[to] - cum[from]) / ((to - from) * dt);

  let maxSpeed = 0;
  for (let i = SPEED_SPAN; i < count; i += 1) {
    if (!clean(i - SPEED_SPAN, i)) continue;
    const speed = speedOver(i - SPEED_SPAN, i);
    if (speed > MAX_SPEED) return { ok: false, reason: 'ghost-too-fast', stats: { at: i / rate, speed } };
    if (speed > maxSpeed) maxSpeed = speed;
  }

  // Acceleration: average speed over one half second against the half second before it.
  const window = Math.max(1, Math.round(rate / 2));
  for (let i = 2 * window; i < count; i += 1) {
    if (!clean(i - 2 * window, i)) continue;
    if (speedOver(i - window, i) - speedOver(i - 2 * window, i - window) > MAX_SPEED_GAIN) {
      return { ok: false, reason: 'ghost-acceleration', stats: { at: i / rate } };
    }
  }

  const teleports = hops[count - 1];
  const distance = cum[count - 1];
  const maxTeleports = 10 + Math.floor(duration / 6);
  const teleportBudget = Math.max(TELEPORT_DISTANCE_FLOOR, distance * TELEPORT_DISTANCE_SHARE);
  if (teleports > maxTeleports || teleportDistance > teleportBudget) {
    return { ok: false, reason: 'ghost-teleports', stats: { teleports, teleportDistance: Math.round(teleportDistance) } };
  }

  const driftSeconds = driftSamples / rate;
  const stats = { duration, distance: Math.round(distance), maxSpeed: Math.round(maxSpeed * 10) / 10, teleports, teleportDistance: Math.round(teleportDistance), driftSeconds };
  if (claim.kind === 'score' && Number.isFinite(claim.score)) {
    const ceiling = DRIFT_SCORE_SLACK + driftSeconds * MAX_POINTS_PER_DRIFT_SECOND;
    if (claim.score > ceiling) return { ok: false, reason: 'ghost-drift-mismatch', stats: { ...stats, ceiling } };
  }
  return { ok: true, stats };
}
