// Tests for the first-five-minutes pieces: challenge links (src/game/challenge.js) and the drift lesson
// (src/game/driftLesson.js). Run: node tests/onboarding.test.mjs   (exit code 1 on failure)

function memoryStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
}
globalThis.localStorage = memoryStorage();
globalThis.sessionStorage = memoryStorage();

const { parseChallenge, challengeParams, challengeUrl, compareChallenge, storeChallenge, storedChallenge, takeChallenge } = await import('../src/game/challenge.js');
const { DriftLesson, LESSON_STEPS, LESSON_MAX_RUNS } = await import('../src/game/driftLesson.js');

let passes = 0;
let failures = 0;
function check(name, condition, detail = '') {
  if (condition) { passes += 1; console.log(`  ok   ${name}`); }
  else { failures += 1; console.log(` FAIL  ${name}${detail ? `  (${detail})` : ''}`); }
}
const from = (query) => { const p = new URLSearchParams(query); return (key) => p.get(key); };

// --- challenge links
const sprint = parseChallenge(from('map=mussoorie&mode=sprint&t=149.754&by=Asha'));
check('time challenge parses', sprint && sprint.map === 'mussoorie' && sprint.mode === 'sprint' && sprint.time === 149.75 && sprint.score === null && sprint.by === 'Asha', JSON.stringify(sprint));
const drift = parseChallenge(from('map=alpine&mode=drift&s=2753.4'));
check('score challenge parses, no name is null', drift && drift.score === 2753 && drift.time === null && drift.by === null, JSON.stringify(drift));
check('unknown map is refused', parseChallenge(from('map=narnia&mode=sprint&t=10')) === null);
check('prototype keys are not maps', parseChallenge(from('map=__proto__&mode=sprint')) === null && parseChallenge(from('map=constructor&mode=sprint')) === null);
check('junk mode is refused', parseChallenge(from('map=mussoorie&mode=<script>')) === null && parseChallenge(from('map=mussoorie')) === null);
check('silly targets are dropped, the event still stands', (() => {
  const c = parseChallenge(from('map=mussoorie&mode=sprint&t=-5&s=1e12'));
  return c && c.time === null && c.score === null;
})());
check('a hostile name is cleaned', (() => {
  const c = parseChallenge(from(`map=mussoorie&mode=sprint&t=90&by=${encodeURIComponent('<img src=x onerror=1>')}`));
  return c && (c.by === null || /^[\w -]+$/.test(c.by));
})());
check('link round-trips a time', (() => {
  const url = challengeUrl('https://www.slopdrift.xyz/', { mapId: 'tokyo', modeId: 'circuit', time: 61.2, name: 'Ravi K' });
  const back = parseChallenge(from(new URL(url).search));
  return url.startsWith('https://www.slopdrift.xyz/?') && back.map === 'tokyo' && back.mode === 'circuit' && back.time === 61.2 && back.by === 'Ravi K';
})());
check('score link carries s, not t, and no name when none', (() => {
  const params = challengeParams({ mapId: 'mussoorie', modeId: 'drift', time: null, score: 2753 });
  return params.s === '2753' && !('t' in params) && !('by' in params);
})());
check('beat a time challenge', compareChallenge(sprint, { mapId: 'mussoorie', modeId: 'sprint', time: 149.2 })?.beat === true);
check('miss a time challenge, with the gap', (() => { const v = compareChallenge(sprint, { mapId: 'mussoorie', modeId: 'sprint', time: 151 }); return v && !v.beat && Math.abs(v.gap - 1.25) < 1e-9; })());
check('beat a score challenge', compareChallenge(drift, { mapId: 'alpine', modeId: 'drift', score: 3000 })?.beat === true);
check('another event is not compared', compareChallenge(sprint, { mapId: 'mussoorie', modeId: 'drift', time: 1 }) === null && compareChallenge(sprint, { mapId: 'alpine', modeId: 'sprint', time: 1 }) === null);
check('stored challenge survives a reload and clears', (() => {
  storeChallenge(sprint);
  const kept = storedChallenge();
  storeChallenge(null);
  return kept && kept.time === 149.75 && kept.by === 'Asha' && storedChallenge() === null;
})());
check('takeChallenge reads the address bar, stores it and cleans the URL', (() => {
  let replaced = null;
  globalThis.location = { href: 'https://www.slopdrift.xyz/?map=mussoorie&mode=sprint&t=88&by=Mo&party=ABCDE#x' };
  globalThis.history = { state: null, replaceState: (_s, _t, url) => { replaced = url; } };
  const taken = takeChallenge();
  const ok = taken?.time === 88 && storedChallenge()?.by === 'Mo' && replaced === '/?party=ABCDE#x';
  delete globalThis.location;
  delete globalThis.history;
  storeChallenge(null);
  return ok;
})());
check('takeChallenge prefers CrazyGames invite params', (() => {
  const platform = { getInviteParam: (key) => ({ map: 'fujimi', mode: 'drift', s: '900' })[key] ?? null };
  const taken = takeChallenge(platform);
  storeChallenge(null);
  return taken?.map === 'fujimi' && taken.score === 900;
})());

// --- drift lesson
{
  const store = memoryStorage();
  const lesson = new DriftLesson(store);
  check('a new player gets the lesson', lesson.startRun() === true && lesson.step === 0);
  check('nothing ticks while standing still', lesson.update({ speedKmh: 10 }, { active: false }) === null);
  check('step 1: build speed', lesson.update({ speedKmh: 60 }, {})?.step === 0 && lesson.step === 1);
  check('step 2: kick the back out', lesson.update({ speedKmh: 60 }, { active: true })?.step === 1 && lesson.step === 2);
  check('a wipeout does not count as banking', lesson.update({}, { event: 'wipeout', lastDriftScore: 0 }) === null);
  const last = lesson.update({}, { event: 'drift_end', lastDriftScore: 340 });
  check('step 3: bank it, and the lesson is done', last?.step === 2 && last.done === true && lesson.done);
  const again = new DriftLesson(store);
  check('done is remembered across sessions', again.done && again.startRun() === false);
}
{
  const store = memoryStorage();
  const lesson = new DriftLesson(store);
  lesson.startRun();
  lesson.update({ speedKmh: 80 }, {});
  const resumed = new DriftLesson(store);
  check('progress resumes on the next run', resumed.step === 1 && resumed.startRun() === true);
  for (let i = 0; i < LESSON_MAX_RUNS; i += 1) resumed.startRun();
  check(`it stops nagging after ${LESSON_MAX_RUNS} runs`, resumed.done && resumed.startRun() === false);
}
check('players with finished races before the lesson skip it', new DriftLesson(memoryStorage(), { experienced: true }).startRun() === false);
check('three steps, each with keyboard and touch copy', LESSON_STEPS.length === 3 && LESSON_STEPS.every((s) => s.keys && s.touch));
check('storage blocked: the lesson still works for the session', (() => {
  const broken = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('blocked'); } };
  const lesson = new DriftLesson(broken);
  return lesson.startRun() && lesson.update({ speedKmh: 99 }, {})?.step === 0;
})());

console.log(`\n${passes} passed, ${failures} failed`);
process.exit(failures ? 1 : 0);
