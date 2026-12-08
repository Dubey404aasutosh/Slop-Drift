// Controller haptic feedback and input device tracking tests: `node tests/haptics.test.mjs`
import assert from 'node:assert/strict';
import { ControllerHaptics } from '../src/input/ControllerHaptics.js';
import { Input } from '../src/input/Input.js';
import { Vehicle } from '../src/vehicle/Vehicle.js';
import { CONFIG, DEFAULT_SETTINGS, SURFACE, normalizeSettings } from '../src/config.js';
import { Game } from '../src/core/Game.js';

let passed = 0;
const test = (name, fn) => { fn(); passed += 1; console.log(`ok - ${name}`); };

function makeState(overrides = {}) {
  const wheel = (surface = SURFACE.ASPHALT, overridesW = {}) => ({
    contact: true,
    compression: 0,
    steerAngle: 0,
    spinAngle: 0,
    spinSpeed: 40,
    slip: 0.2,
    load: 3200,
    absActive: false,
    tcActive: false,
    locked: false,
    surface,
    contactPoint: { x: 0, y: 0, z: 0 },
    contactNormal: { x: 0, y: 1, z: 0 },
    ...overridesW,
  });
  return {
    speed: 20,
    speedKmh: 72,
    slipAngle: 0,
    throttle: 0.4,
    brake: 0,
    handbrake: false,
    boosting: false,
    rpm: 3600,
    rpmMax: 7200,
    gear: 3,
    shifted: false,
    wheelsOnGround: 4,
    airborne: false,
    surface: SURFACE.ASPHALT,
    impact: 0,
    landing: 0,
    scrape: 0,
    wheels: [wheel(), wheel(), wheel(), wheel()],
    ...overrides,
  };
}

function makeDualPad(index = 0, { triggerRumble = false, legacyPulse = false, effects = null } = {}) {
  const calls = [];
  const resets = [];
  const pad = {
    index,
    id: `Pad ${index}`,
    connected: true,
    mapping: 'standard',
    axes: [0, 0, 0, 0],
    buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
  };
  if (legacyPulse) {
    pad.hapticActuators = [{
      pulse: (value, duration) => {
        calls.push({ type: 'pulse', value, duration });
        return Promise.resolve(true);
      },
    }];
  } else {
    pad.vibrationActuator = {
      type: triggerRumble ? 'trigger-rumble' : 'dual-rumble',
      effects: effects ?? (triggerRumble ? ['dual-rumble', 'trigger-rumble'] : ['dual-rumble']),
      playEffect: (type, params) => {
        calls.push({ type, ...params });
        return Promise.resolve('complete');
      },
      reset: () => {
        resets.push(true);
        return Promise.resolve('complete');
      },
    };
  }
  return { pad, calls, resets };
}

test('smooth asphalt cruising stays quiet while off-road and kerbs rumble', () => {
  let now = 0;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls } = makeDualPad();

  // Normal speed on dry asphalt: zero rumble, no HID spam.
  now += 50;
  const asphaltOut = h.update(0.016, pad, true, makeState({ speed: 20 }));
  assert.equal(asphaltOut.strong, 0);
  assert.equal(asphaltOut.weak, 0);
  assert.equal(calls.length, 0);

  // Driving over painted kerbs triggers rhythmic dual-rumble.
  now += 50;
  const kerbState = makeState({
    speed: 25,
    wheels: [
      { contact: true, slip: 0.2, surface: SURFACE.KERB },
      { contact: true, slip: 0.2, surface: SURFACE.ASPHALT },
      { contact: true, slip: 0.2, surface: SURFACE.KERB },
      { contact: true, slip: 0.2, surface: SURFACE.ASPHALT },
    ],
  });
  const kerbOut = h.update(0.016, pad, true, kerbState);
  assert.ok(kerbOut.strong > 0.1 && kerbOut.weak > 0.08, `expected kerb rumble, got ${JSON.stringify(kerbOut)}`);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].type, 'dual-rumble');

  // Off-road rock/gravel produces stronger low-end rumble than kerb half-side.
  now += 50;
  const rockState = makeState({
    speed: 25,
    wheels: Array.from({ length: 4 }, () => ({ contact: true, slip: 0.3, surface: SURFACE.ROCK })),
  });
  const rockOut = h.update(0.016, pad, true, rockState);
  assert.ok(rockOut.strong > 0.2, `expected strong off-road rumble, got ${rockOut.strong}`);
});

test('trigger-rumble reports ABS leftTrigger and nitrous/rev-limiter rightTrigger', () => {
  let now = 0;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls } = makeDualPad(0, { triggerRumble: true });

  // ABS active under braking drives leftTrigger.
  now += 50;
  const absState = makeState({
    speed: 24,
    throttle: 0,
    brake: 0.9,
    wheels: Array.from({ length: 4 }, (_, i) => ({
      contact: true, slip: 0.95, surface: SURFACE.ASPHALT, absActive: i < 2, tcActive: false, locked: false,
    })),
  });
  const absOut = h.update(0.016, pad, true, absState);
  assert.ok(absOut.lt > 0.05, `expected leftTrigger ABS rumble, got ${absOut.lt}`);
  assert.equal(calls.at(-1).type, 'trigger-rumble');
  assert.equal(calls.at(-1).leftTrigger, absOut.lt);

  // Nitrous + redline limiter drives rightTrigger.
  now += 50;
  const boostState = makeState({
    speed: 45,
    throttle: 1,
    boosting: true,
    rpm: 7300,
    rpmMax: 7200,
  });
  const boostOut = h.update(0.016, pad, true, boostState, { boosting: true });
  assert.ok(boostOut.rt > 0.3, `expected rightTrigger boost/limiter feedback, got ${boostOut.rt}`);
  assert.ok(boostOut.strong >= 0.3, `expected ignition strong kick on first boost frame, got ${boostOut.strong}`);
});

test('drifting and wall scrapes drive high-frequency weak motor', () => {
  let now = 0;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad } = makeDualPad();

  now += 50;
  const driftOut = h.update(
    0.016,
    pad,
    true,
    makeState({ speed: 24, slipAngle: 0.55, throttle: 0.8 }),
    { drift: { active: true } },
  );
  assert.ok(driftOut.weak > 0.2, `expected drift tyre scrub, got ${driftOut.weak}`);

  now += 50;
  const scrapeOut = h.update(0.016, pad, true, makeState({ speed: 20, scrape: 14 }));
  assert.ok(scrapeOut.weak > 0.25 && scrapeOut.strong > 0.18, `expected wall scrape grind, got ${JSON.stringify(scrapeOut)}`);
});

test('discrete impacts preempt steady throttle immediately and decay cleanly to zero', () => {
  let now = 0;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls, resets } = makeDualPad();

  // First steady kerb send sets _lastSentAt = 50.
  now = 50;
  h.update(0.016, pad, true, makeState({
    speed: 20,
    wheels: Array.from({ length: 4 }, () => ({ contact: true, slip: 0.1, surface: SURFACE.KERB })),
  }));
  assert.equal(calls.length, 1);

  // 10 ms later (< REFRESH_MS), a hard impact must fire immediately without waiting for throttle window.
  now = 60;
  h.impact(16);
  const out = h.update(0.01, pad, true, makeState({ speed: 12 }));
  assert.equal(calls.length, 2, 'impact bypassed refresh throttle for zero-latency hit');
  assert.ok(out.strong > 0.85 && out.weak > 0.8, `expected heavy crash punch, got ${JSON.stringify(out)}`);

  // Advance enough time on smooth asphalt at low speed -> pulse decays to 0 and actuator resets once.
  for (let i = 0; i < 30; i += 1) {
    now += 40;
    h.update(0.04, pad, true, makeState({ speed: 2 }));
  }
  assert.equal(resets.length, 1, 'actuator reset called once after impact decays to zero');
});

test('padActive=false prevents vibration when playing on keyboard/touch, and silence() stops immediately', () => {
  let now = 0;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls, resets } = makeDualPad();

  // Controller plugged in, but player is using keyboard (padActive = false).
  now = 50;
  h.impact(15);
  const res = h.update(0.016, pad, false, makeState({ speed: 30, scrape: 12 }));
  assert.equal(res, null);
  assert.equal(calls.length, 0, 'keyboard play must not vibrate an idle controller');

  // Switch to controller active -> vibrates.
  now = 100;
  h.impact(12);
  h.update(0.016, pad, true, makeState({ speed: 30 }));
  assert.equal(calls.length, 1);

  // Switch back to keyboard / pause -> silence() immediately resets actuator once.
  h.silence();
  assert.equal(resets.length, 1);
  h.silence();
  assert.equal(resets.length, 1, 'redundant silence() does not spam reset()');
});

test('legacy hapticActuators.pulse fallback, empty effects guard, and intensity scaling', () => {
  let now = 50;
  const h = new ControllerHaptics({ clock: () => now, intensity: 0.5 });
  const { pad: legacyPad, calls: legacyCalls } = makeDualPad(0, { legacyPulse: true });

  h.landing(9);
  const out = h.update(0.016, legacyPad, true, makeState({ speed: 15 }));
  assert.equal(legacyCalls.length, 1);
  assert.equal(legacyCalls[0].type, 'pulse');
  assert.ok(out.strong <= 0.51 && out.strong > 0.25, `intensity 0.5 scales output, got ${out.strong}`);

  // Controller with empty effects: [] never calls playEffect and never throws.
  now += 50;
  const { pad: emptyPad, calls: emptyCalls } = makeDualPad(1, { effects: [] });
  h.impact(14);
  h.update(0.016, emptyPad, true, makeState());
  assert.equal(emptyCalls.length, 0);

  // Intensity 0 or enabled=false keeps motors silent.
  h.setIntensity(0);
  now += 50;
  h.impact(18);
  assert.equal(h.update(0.016, legacyPad, true, makeState({ scrape: 15 })), null);
});

test('delayed thunder ticks down only while running and clears on silence()', () => {
  let now = 50;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls } = makeDualPad();

  h.thunder(0.3, 0.9, false);
  now += 150;
  h.update(0.15, pad, true, makeState({ speed: 5 }));
  assert.equal(calls.length, 0, 'thunder waits for propagation delay');

  now += 200;
  const out = h.update(0.2, pad, true, makeState({ speed: 5 }));
  assert.equal(calls.length, 1, 'thunder rumbles once delay expires');
  assert.ok(out.strong > 0.25);

  // Silence clears pending thunder.
  h.thunder(0.2, 1.0, false);
  h.silence();
  now += 300;
  h.update(0.3, pad, true, makeState({ speed: 5 }));
  assert.equal(calls.length, 1, 'cleared thunder did not fire after silence()');
});

test('preview() works in Settings even before driving controller input', () => {
  let now = 50;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls, resets } = makeDualPad(0, { triggerRumble: true });

  assert.equal(h.preview(pad), pad.vibrationActuator && calls.length === 1 ? h._out : null);
  assert.equal(calls.length, 1);
  assert.ok(calls[0].strongMagnitude > 0 && calls[0].leftTrigger > 0);

  // Preview window expires cleanly in menu update(dt, pad, false, null).
  now += 250;
  h.update(0.25, pad, false, null);
  assert.equal(resets.length, 1);
});

test('Vehicle exposes wheel absActive, tcActive and locked flags on WheelState', () => {
  const flatWorld = {
    waterLevel: -Infinity,
    sampleGround: (x, z, o) => {
      o.y = 0; o.nx = 0; o.ny = 1; o.nz = 0;
      o.surface = SURFACE.ASPHALT; o.grip = 1; o.rolling = 0.012; o.roughness = 0.02; o.roadId = 0;
      return o;
    },
  };
  const v = new Vehicle({ world: flatWorld, assists: { handling: 'balanced', abs: true } });
  v.teleport({ position: { x: 0, y: 0, z: 0 }, quaternion: { x: 0, y: 0, z: 0, w: 1 } });
  v.velocity.set(0, 0, -25);
  let sawAbs = false;
  for (let i = 0; i < 30; i += 1) {
    const s = v.step(CONFIG.physics.fixedDt, { throttle: 0, brake: 1, steer: 0, handbrake: false, boost: false, shift: 0 });
    if (s.wheels.some((w) => w.absActive)) sawAbs = true;
  }
  assert.equal(sawAbs, true, 'heavy braking with ABS sets wheel.absActive');

  v.setAssists({ abs: false });
  v.velocity.set(0, 0, -25);
  let sawLocked = false;
  for (let i = 0; i < 30; i += 1) {
    const s = v.step(CONFIG.physics.fixedDt, { throttle: 0, brake: 1, steer: 0, handbrake: false, boost: false, shift: 0 });
    if (s.wheels.some((w) => w.locked)) sawLocked = true;
  }
  assert.equal(sawLocked, true, 'heavy braking without ABS sets wheel.locked');
});

test('Input tracks padActive across gamepad, keyboard and disconnect events', () => {
  const prevWin = globalThis.window;
  const prevDoc = globalThis.document;
  const prevNavDesc = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const listeners = new Map();
  const makeTarget = () => ({
    addEventListener: (type, fn) => {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener: (type, fn) => listeners.get(type)?.delete(fn),
  });
  const win = makeTarget();
  const doc = { ...makeTarget(), visibilityState: 'visible', pointerLockElement: null };
  let pads = [];
  const fakeNav = { getGamepads: () => pads };
  const dummyEl = {
    className: '',
    classList: { toggle() {}, contains: () => false },
    setAttribute() {},
    appendChild() {},
    remove() {},
    querySelector: () => null,
    querySelectorAll: () => [],
    insertAdjacentHTML() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {},
    contains: () => false,
    replaceChildren() {},
  };

  try {
    globalThis.window = win;
    globalThis.document = doc;
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: fakeNav });

    const input = new Input({ root: dummyEl, touchRoot: dummyEl });
    const deviceEvents = [];
    const disconnects = [];
    input.onInputDeviceChange = (d) => deviceEvents.push(d);
    input.onGamepadDisconnect = (p) => disconnects.push(p.index);

    const { pad } = makeDualPad(0);
    pads = [pad];

    // Pad connected at rest does not mark controller active yet.
    let snap = input.update();
    assert.equal(snap.gamepad, true);
    assert.equal(snap.gamepadActive, false);

    // Pulling RT activates controller mode.
    pad.buttons[7] = { pressed: true, value: 0.8 };
    snap = input.update();
    assert.equal(snap.gamepadActive, true);
    assert.equal(input.getActiveGamepad(), pad);
    assert.deepEqual(deviceEvents, ['gamepad']);

    // Pressing W on keyboard switches back to keyboard and fires device change.
    pad.buttons[7] = { pressed: false, value: 0 };
    for (const fn of listeners.get('keydown') || []) {
      fn({ code: 'KeyW', target: null, metaKey: false, ctrlKey: false, repeat: false, preventDefault() {} });
    }
    snap = input.update();
    assert.equal(snap.gamepadActive, false);
    assert.deepEqual(deviceEvents, ['gamepad', 'keyboard']);

    // Disconnect event clears activePad and invokes onGamepadDisconnect.
    for (const fn of listeners.get('gamepaddisconnected') || []) fn({ gamepad: pad });
    assert.deepEqual(disconnects, [0]);
    assert.equal(input.padConnected, false);
    assert.equal(input.getActiveGamepad(), null);

    input.destroy();
  } finally {
    globalThis.window = prevWin;
    globalThis.document = prevDoc;
    if (prevNavDesc) Object.defineProperty(globalThis, 'navigator', prevNavDesc);
  }
});

test('steady rumble throttles motor updates while keeping duration alive', () => {
  let now = 0;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls } = makeDualPad();
  const roughState = makeState({
    speed: 25,
    wheels: Array.from({ length: 4 }, () => ({ contact: true, slip: 0.2, surface: SURFACE.WATER })),
  });

  // 10 frames at 10 ms intervals (100 Hz) over 100 ms: should NOT send 10 HID commands.
  for (let i = 0; i < 10; i += 1) {
    now += 10;
    h.update(0.01, pad, true, roughState);
  }
  assert.equal(calls.length, 1, `expected throttled single steady send over 100ms, got ${calls.length}`);

  // Crossing KEEP_ALIVE_MS (95 ms) refreshes before 140 ms duration expires.
  now += 95;
  h.update(0.01, pad, true, roughState);
  assert.equal(calls.length, 2, 'keep-alive refreshes steady rumble before duration expires');
});

test('shift, drift milestones, and race cues trigger distinct transient pulses', () => {
  let now = 100;
  const h = new ControllerHaptics({ clock: () => now });
  const { pad, calls } = makeDualPad(0, { triggerRumble: true });

  h.shift(1, true);
  let out = h.update(0.016, pad, true, makeState({ speed: 20 }));
  assert.ok(out.strong >= 0.2 && out.weak >= 0.25 && out.rt >= 0.2);

  h.silence();
  now += 250;
  h.driftEvent('transition', { kind: 'wallTap' });
  out = h.update(0.016, pad, true, makeState({ speed: 20 }));
  assert.ok(out.weak >= 0.5 && out.strong >= 0.3);

  h.silence();
  now += 250;
  h.cue('go');
  out = h.update(0.016, pad, true, null);
  assert.ok(out.strong >= 0.38 && out.weak >= 0.44 && out.rt >= 0.3);
  assert.ok(calls.length >= 3);
});

test('Game lifecycle pauses and respawns silence controller haptics', () => {
  const calls = [];
  const fake = {
    state: 'running',
    mode: { id: 'sprint' },
    platform: { gameplayStop() {}, gameplayStart() {}, clearAllBanners() {} },
    input: { setTouchStaged() {}, setDrivingEnabled() {} },
    audio: { silence() {} },
    haptics: { silence: () => calls.push('silence') },
    hud: { showPause() {}, setAdBlocking() {} },
  };
  Game.prototype.pause.call(fake);
  assert.deepEqual(calls, ['silence']);
  assert.equal(DEFAULT_SETTINGS.vibration, true);
  assert.equal(DEFAULT_SETTINGS.vibrationStrength, 1);
  assert.equal(normalizeSettings({ vibration: false, vibrationStrength: 2 }).vibration, false);
  assert.equal(normalizeSettings({ vibration: false, vibrationStrength: 2 }).vibrationStrength, 1);
});

console.log(`\n${passed} passed`);
