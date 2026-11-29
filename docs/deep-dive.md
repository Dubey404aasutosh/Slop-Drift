# Slop-Drift: Deep-Dive Report

Status: analysis only. No code was modified.

Scope: every subsystem in the repository — boot and distribution, netcode and parties,
progression, the Apex / Hollow / Tokyo / Traffic content layers, plus UI, tooling and tests.
The report ends with per-subsystem risks, concrete recommendations, and a sequencing plan.

---

## 1. Executive summary

Slop-Drift is a browser-based procedural mountain drift-racer built on Three.js and Vite.
Almost everything the player sees — the 2.5 km mountain, the 5.7 km loop, the 3 km summit
spur, the car, the scenery, the audio — is generated at load from seeds. The only media
assets shipped are two homepage map previews.

The codebase is unusually deep for a browser game of this size. It has:

- A hibernating Cloudflare Durable Object netcode stack with a pure, Node-testable party
  state machine, a binary wire protocol, interpolation with bounded dead-reckoning, and a
  graceful BroadcastChannel / localStorage fallback when no backend is configured.
- A full career layer: XP, levels, credits, contracts, rivals, daily challenges, streaks,
  mastery stars, achievements, unlocks, cosmetics and staged upgrades, all persisted behind
  a mirrored cloud/local store.
- Three large optional content layers that are not mentioned in the README: Apex (race
  weekends with pit stops, fuel, tyres, flags, replay, photo mode and a day cycle), Hollow
  Creek (atmospheric adventure with missions, a radio, encounters and photography), and
  Tokyo (night-city jobs, a passport, weather and tandem drift).
- A deterministic traffic system, 23 headless tests, and a scripted autopilot used to
  calibrate medal targets.

The biggest gaps are not architectural:

1. **Trust.** Race results are client-authoritative. The server validates plausibility but
   never re-simulates a run, so a modified client can post impossible times and ghosts.
2. **Calibration.** Alpine medal targets were driven and calibrated; Mussoorie's are
   provisional, derived from track length rather than from real runs.
3. **Discoverability.** Apex, Hollow Creek, Tokyo and Traffic are effectively hidden. The
   README and most docs do not mention them.
4. **Distribution instrumentation.** The CrazyGames build deliberately excludes the Vercel
   analytics script and adds no replacement, so there is no funnel data on the channel that
   matters most.
5. **Reach.** No mobile touch controls, no gamepad support, no localization, and only two
   maps.

All five are addressable without reworking the architecture.

---

## 2. How the project is put together

### 2.1 Runtime and build

- Browser-only. Three.js `^0.186.1`, Vite `^8.3.5`.
- `index.html` plus an import map means the repository root can be served statically with
  no build step at all.
- `vite.config.js` sets `base: './'`, defines `__CRAZYGAMES_BUILD__`, adds a plugin that
  strips the import map and a comment block for the CrazyGames build, disables sourcemaps,
  and splits Three.js into a `vendor-three` manual chunk. Dev server runs on port 5173.

### 2.2 Boot sequence

`src/main.js` is 29 lines and deliberately boring:

- Analytics are injected only when all three conditions hold: not a CrazyGames build, no
  `window.CrazyGames`, and the hostname matches `slopdrift.xyz` or a `*.vercel.app` domain.
  The import is dynamic: `import('@vercel/analytics').then(({ inject }) => inject())`.
- `new Game(document.querySelector('#app'))` constructs the game.
- `globalThis.__SLOP_DRIFT__ = game` exposes it for debugging and tooling.
- `game.init().catch(...)` renders a `.fatal-error` panel titled "Slop-Drift could not
  start", showing the error message and a WebGL 2 hint.

### 2.3 Distribution paths

- **Web demo:** https://slop-drift.vercel.app/
- **CrazyGames:** `CRAZYGAMES=1 vite build`, then a zip script, producing
  `../slop-drift-crazygames-v2.zip` (about 16 MB at the repository root).
- **Backend (optional):** a Cloudflare Worker with Hono REST endpoints under `/api/*`, one
  hibernating Durable Object per event room at `/parties/room/<modeId>`, and D1 for
  persistence. If `VITE_API_HOST` is unset, the client silently falls back to
  BroadcastChannel tab multiplayer and localStorage leaderboards.

### 2.4 Server topology and cost model

- Free-tier aware. Workers plus Durable Objects share 100k requests/day.
- Cache TTLs: `TOP_TTL=30`, `ONLINE_TTL=60`, `GHOST_TTL=60`; `MAX_BODY=100_000`.
- Hibernating Durable Objects are billed at 20:1, which is why rooms hibernate between
  requests and the party state lives in DO storage with alarm-driven deadlines.
- Submission throttle: one submission per 10 seconds per player, tracked by
  `players.last_submit_at`.
- `scores` has primary key `(mode, player_id)`, so only each player's best run per event is
  stored. The ghost is kept only for that best run, capped at 64 KiB and encoded by
  `src/ghost/ghostCodec.js`.
- Schema (`server/schema.sql`):
  - `players (id, name, created_at, last_submit_at)`
  - `scores (mode, player_id, name, level, time, score, ghost, at)`, primary key
    `(mode, player_id)`
  - Indexes `scores_by_time (mode, time)` and `scores_by_score (mode, score DESC)`
- `server/wrangler.jsonc`: worker `slop-drift-api`, compatibility date `2026-10-01`,
  `ALLOWED_ORIGINS` covering localhost 5173/4173, `slop-drift.vercel.app`, `slopdrift.xyz`
  and the CrazyGames domains; DO binding `Room`; D1 binding `DB` (database `slop-drift`);
  `TOKEN_SECRET` set via `wrangler secret put`.

### 2.5 A deliberate coupling worth knowing about

`server/src/validate.js` imports client constants directly: `MODES` from `src/config.js`,
`TRACK_MEDAL_TARGETS` and `medalTargets` from `src/meta/catalog.js`, `MAPS` from
`src/world/maps.js`, and `trackKey` from `src/meta/trackKey.js`. This guarantees the server
and client agree on mode IDs, map IDs and medal thresholds, but it creates a deploy-order
skew risk: a client deployed with new constants against an old worker (or vice versa) can
produce validation mismatches.

---

## 3. Netcode and parties

### 3.1 Layering

- `src/net/party.js` — a pure state machine with no I/O.
- `src/net/protocol.js` — the binary wire format.
- `src/net/NetClient.js` — transports, reconnection, send policy, interpolation.
- `src/net/Leaderboard.js` — online boards with localStorage fallback.
- `src/net/identity.js` — host normalization, socket base, token storage, fetch timeout.
- Server: `server/src/Room.js` (Durable Object), `server/src/partyHost.js` (persistence and
  alarms), `server/src/validate.js` (pure validation).

### 3.2 The party state machine

`party.js` is the strongest piece of the netcode. It is pure: `step()` takes state and an
event and returns `{ state, error }`, with typed errors (`full`, `not-member`, `not-host`,
`phase`, `bad-mode`, `bad-input`, `empty`). Constants:

- `PARTY_MAX_MEMBERS=8`
- `PARTY_CODE_LENGTH=5`, alphabet `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (no ambiguous glyphs)
- Phases: `lobby -> countdown -> racing -> results -> (rematch | select) -> lobby`
- Host migrates to the lowest `seq` member when the host leaves.
- Late joiners get `inRace=false` rather than being dropped or teleported.
- `PARTY_COUNTDOWN_MS`, `PARTY_FINISH_GRACE_MS`, `MAP_SWITCH_GRACE_MS=25_000`.

Close codes are specific and documented: 4003 full, 4008 too fast, 1009 frame too large,
4400 bad join parameters, 4404 no such party, 4409 party conflict.

Because the machine is pure, `tests/net.test.mjs` drives it directly under Node with no
browser or network.

### 3.3 The Durable Object room

`Room.js`:

- Assigns each connection a sender index 0–255 and stores the player profile in the
  connection attachment, so the roster survives hibernation.
- Relays binary state packets with a one-byte sender index prefix; text frames carry JSON.
- Server-to-client messages: `{t:'roster', you, peers}` on join, `{t:'join'|'update', peer}`
  and `{t:'leave', i}` as the roster changes. A peer is
  `{i, id, name, level, paint, rim, number}`.
- Party rooms add `{t:'party', state, now, you}` and `{t:'party', error, now}`.
- Party state is persisted in DO storage, with deadlines enforced by the DO alarm.

`partyHost.js` keeps the Workers-API-free core of this: `STORAGE_KEY='party'`,
`GRACE_KEY='party-grace'`, `MAP_SWITCH_GRACE_MS=25_000`, a serialized `enqueue` queue, and
alarm scheduling. That separation is why the party logic is testable in Node.

### 3.4 Wire protocol

`protocol.js`:

- `PROTOCOL_VERSION=1`, `MSG_STATE=1`
- `PACKET_SIZE=35`, `RELAY_SIZE=36` (one sender-index byte plus the packet)
- `MAX_BINARY=64`, `MAX_TEXT=512`
- Flags: braking 1, boosting 2, drifting 4, reversing 8, airborne 16
- Quantization: quaternion components ×32767, velocity and speed ×100 into int16,
  `STEER_RANGE=0.6`

At 35 bytes per state packet the protocol is cheap enough for the free tier and for mobile
connections.

### 3.5 Client transport and smoothing

`NetClient.js`:

- Transport modes: `online`, `local`, `offline`. Online uses a WebSocket to
  `/parties/room/<modeId>` with reconnect and exponential backoff. Local uses
  BroadcastChannel. Offline is a quiet no-op.
- Send policy: about 6 Hz while moving, 1 Hz while stationary, an extra packet on state
  change, and never more than 15 Hz. The server also rejects clients that send too fast
  (close code 4008).
- Remote rendering: peers are rendered 150–250 ms in the past using Hermite interpolation
  and slerp, then dead-reckoned for at most 300 ms (`EXTRAPOLATE_MAX`) before holding.
  `PEER_STALE` handles peers that stop reporting.
- Party helpers: `join('party.' + code, { party: { intent, mapId, modeId } })`,
  `sendParty(op, payload)`, `onParty(cb)`.
- It never throws. Problems surface only through `status`, which keeps the UI resilient.

### 3.6 Party race flow

`src/game/PartyRace.js`:

- A private room named `party.<CODE>`.
- The host picks the event. A 5-second countdown converges on a shared `startAt`; clients
  call `Game.beginRun(modeId, { startAt })`.
- Live standings update every 250 ms (`STANDINGS_INTERVAL=250`): finishers ranked by time,
  then by distance along the route, then DNFs. Drift sessions rank by score instead.
- One map per party. Switching maps reloads the page; rejoin state lives in
  `sessionStorage['slop-drift-party-rejoin']`. `?party=CODE` joins on load.

### 3.7 Remote player rendering

`src/render/RemotePlayers.js`:

- One `ProceduralCar` per peer, driven by `samplePeer()` and a `NameTag`.
- Wheel animation: `WHEEL_KEYS`, `WHEEL_RADIUS=0.34`.
- Distance fade: `FADE_FAR=7`, `FADE_NEAR=2.5`, `FADE_MIN=0.18`.
- Repaint guard: `lookKey(peer, carId)` combines `paint|rim|number|neon|carId` so cars are
  only rebuilt when their look actually changes.
- Group named `RemotePlayers`.

---

## 4. Progression

### 4.1 Career profile

`src/meta/Career.js`:

- `STORAGE_KEY='slop-drift-profile-v1'`, `PROFILE_VERSION=2`. Version 1 saves keep their
  opened cars and maps.
- `AUTOSAVE_SECONDS=15`.
- `NAME_PATTERN=/^[\p{L}\p{N} _-]{2,16}$/u` — Unicode letters and digits, spaces,
  underscores and hyphens, 2–16 characters.
- Systems: XP and levels, credits, contracts, rivals, daily challenge templates, streak
  boosts, mastery stars, achievements, car/map/feature unlocks, paint and rim cosmetics,
  and staged upgrades.

### 4.2 Catalog and calibration

`src/meta/catalog.js` is pure data: `MEDAL_TIERS=['bronze','silver','gold','author']`,
labels, XP curve, unlocks, contracts, rivals, dailies and cosmetics.

Medal targets:

- **Alpine (calibrated):** sprint 215/188/168/157, circuit 430/375/336/316, climb
  140/122/110/103, descent 128/112/101/93, drift 1500/4000/8000/14000.
- **Mussoorie (provisional):** `MUSSOORIE_MEDAL_TARGETS` is derived from track length and
  has not been driven.

The methodology is documented in comments: a scripted centreline run should land near Gold,
and an at-the-limit run should land between Gold and Author. `tests/autopilot.js` is the
tool used to do this calibration.

`src/meta/trackKey.js` defines `<map>.<mode>` keys (for example `mussoorie.climb`) with
`LEGACY_MAP='alpine'`, and is shared with the server.

### 4.3 Persistence

`src/platform/progressStorage.js` mirrors the profile between cloud and local storage.
Conflicts are resolved by comparing profile XP only, and the winner's whole profile
overwrites the loser. That is simple and predictable, but coarse: unlocking a car on one
device can be lost if the other device has slightly more XP.

### 4.4 Tests

`tests/career.test.mjs` uses a `memoryStorage()` shim and a fixed clock
(`2026-11-17T09:00:00Z`) with a `check(name, ok, detail)` harness, so progression tests are
deterministic and headless.

---

## 5. Apex, Hollow, Tokyo and Traffic

These three content layers plus the traffic system are large, polished, and almost entirely
undocumented outside the code. The README does not mention them.

### 5.1 Apex — race weekends

- **`src/world/Apex.js`:** a 47-station closed centripetal Catmull-Rom circuit scaled to
  8200 m, split into nine named sections: The Serpent (7–12), Summit Ascension (12–17),
  Skyline Ridge (17–20), The Carousel (20–23), The Vortex (24–28), Heritage Sector (29–35),
  Velocity Straight (38–41), Thunder Bowl (41–45), Victory Bend (45–46). Exports
  `APEX_LAYOUTS` with `loop`, `gp`, `ridge` and `international`.
- **Measured layouts (`artifacts/apex/survey.json`):**
  - `loop` / Endurance Circuit: 8192.306 m physical, 8182.387 m plan, 11 checkpoints,
    start station 0.
  - `gp` / Grand Prix Circuit: 5879.222 m, start station 3003.119.
  - `ridge` / Mountain Circuit: 4075.042 m.
  - `international` / International Sprint: 3650.302 m.
  - Note: `docs/apex/acceptance.md` claims six layouts; the survey shows four.
- **`src/game/ApexMeeting.js`:** the race-weekend setup panel. `.apx-setup` is prepended to
  `.sdh-events-right`; layout and format selects (`weekend` = practice, qualifying, race;
  `race` = grid race). Wires `ApexSound`, `ApexSpray`, ghost load/save, `ApexAcademy`,
  `ApexReplay`, `controlFlag`/`capUnderFlag`, `ApexGrid` and `apex.css`.
- **`src/game/ApexSport.js`:** `ApexService(pit, box, limit=60)`. Fuel 64, tyres and brakes
  start at 1, `tyreTemp=52`. Phases `track/lane/service/released`. The pit window is
  `s > 77 && s < pit.length - 74`; the limiter engages at `speedKmh >= limit - 1`. Fuel burn
  is `metres * (.00025 + .00035 * throttle)`. Exports `boxFor`.
- **`src/game/ApexPractice.js`:** 40 pit boxes; a 5-second stationary tyre change within
  2.7 m resets wheel temperatures and sets `world.apex.tyreGrip = 1 - .15 * wear`.
- **`src/game/ApexGrid.js`:** an eight-car GT3-style field with eight paints and seven
  teams. Door plates are canvas-drawn at 192×104 with race numbers `index + 11` and a GT
  badge.
- **`src/game/ApexAcademy.js`:** cone slalom gates at stations 35, 53, 71, 89, 107,
  alternating sides; a pass requires `lane * side > .95` and `speedKmh < 62`. A stop box
  spans stations 132–142 and requires `|lane| < 2.2` and one second below 0.35 speed.
- **`src/game/ApexReplay.js`:** an 8 Hz replay buffer of `Float32Array` chunks,
  `framesPerChunk=256`, `valuesPerCar=8`, `interval=.125`.
- **`src/game/apexControl.js`** (22 lines, read in full): `controlFlag()` returns
  `CHEQUERED` when the session is finished; `RED` after 1.7 s of incident; `FULL COURSE
  YELLOW` after 0.8 s; `YELLOW` for wrong way, off-road or upside down; `BLUE` when a bot
  is lapping (`gap > lap * .8`, `untilPass < 45`, `!bot.done && !bot.inPit`,
  `bot.speed > state.speed + 1`); otherwise `GREEN`. `capUnderFlag()` caps speed at 0 under
  red, 80 km/h under full-course yellow, and leaves it unlimited otherwise.
- **`src/game/apexDaylight.js`:** a four-stage cycle (`day`, `sunset`, `night`, `dawn`) at
  150 s per stage. Light intensities `{day: 1.2, sunset: .46, night: .09, dawn: .70}`, with
  smoothstep blending of sky uniforms and `meeting.setLight(key)` on each stage change.
- **`src/game/apexOptics.js`** (26 lines, read in full): `photoOptics` builds an
  `EffectComposer` with `RenderPass`, `BokehPass({focus: 20, aperture: .00006,
  maxblur: .008})` and `OutputPass`.
- **`src/game/apex.css`:** `.apx-clean .sdh { visibility: hidden }`, `.apx-seek` `#e8ab73`,
  flag colours (BLUE `#8ab8ff`, RED `#ff8d85`, FCY `#f7cc68`), panels in Saira Condensed
  14px on `#172027f5` with a `#617078` border, `.apx-button` `#a9402e`, `.apx-race`
  `max-width: 65vw`, `.apx-photo` z-120 at max-width 320px.

### 5.2 Hollow Creek — atmospheric adventure

- **`src/game/HollowAdventure.js`:** orchestrates sites from `game.world.sites`, the
  `HollowJournal`, missions, `HollowSound` and `HollowRadio`. Scenery hooks map `onThunder`
  to `sound.thunder` and `onCaveEnter` to bats and cave audio. `takePhoto()` downloads
  `Hollow Creek - <ISO>.png`.
- **`src/game/HollowEncounters.js`:** a watcher apparition with a cone plus sphere
  (`0x0b171c`) and a phantom `GhostCar` (`0x9abbb9`). `trigger` is cooldown-gated; `guide`
  follows a path; `clear()` resets outage and town-blackout state.
- **`src/game/hollowMissions.js`:** five signal receivers over
  `['fuel', 'rail', 'hospital', 'mine', 'wharf']`; a pursuit path through roads 0 → 4 → 2;
  `freight()` depot goals. The first mission is `deadletter` / "Dead Letter Run".
- **`src/ui/HollowRadio.js`:** a garage-radio toggle, a dispatch select built from missions,
  `.hc-start` to dispatch, `.hc-photo` to capture, and field settings for wind, drone,
  environmental sounds, jump scares, and mist and drizzle.

### 5.3 Tokyo — night-city jobs

- **`src/game/TokyoNight.js`:** twelve jobs — `stamps`, `explorer`, `photographer`, `tower`,
  `hunter`, `parkade`, `basement`, `parkTandem`, `rooftop`, `gymkhana`, `rival`, `tandem`.
  Passport persisted at `'slop-tokyo-passport-v1'`. Weather options: `Clear`, `Rain`,
  `After rain`, `Passing showers`.

### 5.4 Traffic

- **`src/game/Traffic.js`:** deterministic, clock-based positions, so traffic is consistent
  for everyone without state sync.
- `NO_TRAFFIC_MODES = new Set(['drift', 'apex-meeting'])`.
- Constants: `SPACING=130`, `MAX_CARS=16`, `MIN_SPEED=15`, `MAX_SPEED=26`,
  `ONCOMING_SHARE=0.6`, `LANE=1.9`, `DRAW_DISTANCE=320`, `NEAR_MISS_GAP=1.6`,
  `NEAR_MISS_SPEED=22`, `NEAR_MISS_BONUS=250`.
- Models: `['hatch', 'thar', 'tokyo']`.

---

## 6. UI, tooling and tests

### 6.1 UI inventory

- `src/ui/`: `Minimap.js`, `Hud.js`, `GarageUi.js`, `driftScene.js`, `driftBackground.js`,
  `icons.js`, `HollowRadio.js`, `driftWorker.js`, `TitleFx.js`.
- `src/game/`: `Traffic.js`, `HollowEncounters.js`, `ApexMeeting.js`, `ApexPractice.js`,
  `TokyoNight.js`, `RaceSession.js`, `ApexGrid.js`, `apexSport.js`, `HollowAdventure.js`,
  `hollowMissions.js`, `apexOptics.js`, `ApexReplay.js`, `PartyRace.js`, `MetaLayer.js`,
  `apexDaylight.js`, `ApexAcademy.js`, `apexControl.js`.
- `TitleFx.js`: a Preetham sky with PMREM, a wet-asphalt shader, guardrails, pines and
  ridges, smoke/sparks/skid effects, headlight beams and UnrealBloom. It caps
  `MAX_DPR=1.5`, uses `TRACK_RADIUS=18.2`, `TRACK_HALF_WIDTH=5.6`, and ships
  `MAP_PALETTES` for `tokyo` and `hollow`.

### 6.2 Tests

23 test files run under `npm test`, all headless and deterministic. Two are worth calling
out:

- `tests/perf.test.mjs` guards `src/core/renderScale.js` and fails if
  `THREE.PCFSoftShadowMap` appears in `src/core/Game.js` or `src/ui/TitleFx.js` — a
  regression guard for a known performance cliff.
- `tests/autopilot.js` is the scripted driver used to calibrate medal targets.

### 6.3 Tooling

`tools/apex/capture.mjs` captures the Apex circuit with headless Chrome over CDP. It
defaults to a Windows Chrome path (`C:/Program Files/Google/Chrome/Application/chrome.exe`)
and supports a `CHROME_PATH` override, which means macOS contributors must set it.

---

## 7. Flaws and risks by subsystem

### 7.1 Netcode and parties

- **Client-authoritative results.** The server validates plausibility (mode exists, time
  within bounds, medal thresholds) but never re-simulates a run. A modified client can post
  impossible times and ghost data. This is the single largest integrity gap in the project.
- **Host-tab authority in local mode.** BroadcastChannel multiplayer depends on one tab;
  closing it ends the session.
- **One map per party.** Switching maps reloads the page, which is disruptive mid-session.
- **No lobby browser, spectator mode, ping display or chat.** Parties require an out-of-band
  code.
- **Deploy skew.** Server imports client constants, so client and worker must be deployed in
  lockstep.

### 7.2 Progression

- **Provisional Mussoorie medals.** `MUSSOORIE_MEDAL_TARGETS` is derived from track length,
  not driven. Players can earn medals that do not match actual difficulty.
- **Coarse mirror conflicts.** Whole-profile overwrite based on XP alone can discard
  legitimate unlocks earned on another device.
- **No seasons or resets.** Progression is monotonic, which limits long-term retention.

### 7.3 Apex, Hollow, Tokyo and Traffic

- **Unadvertised.** None of these layers appear in the README or top-level docs. Most
  players will never find them.
- **Docs drift.** `docs/apex/acceptance.md` claims six layouts; the survey and
  `APEX_LAYOUTS` show four.
- **Capture tooling is Windows-biased.** The default Chrome path breaks on macOS and Linux
  unless `CHROME_PATH` is set.
- **Test coverage gap.** Hollow and Tokyo have no dedicated tests.
- **Mobile unverified.** The Apex pit UI, Hollow radio and Tokyo job flow have not been
  validated on touch devices.

### 7.4 Distribution

- **No CrazyGames funnel analytics.** `@vercel/analytics` is excluded from the CrazyGames
  build and nothing replaces it, so there is no data on load-to-play conversion on that
  channel.
- **No dual-build smoke test.** Nothing verifies that both the web build and the CrazyGames
  build boot correctly in CI.
- **Registration rate limiting not observed.** `/api/register` appears unthrottled.
- **No i18n, touch controls or gamepad support.** This caps reach.
- **Only two maps.** Content breadth is thin relative to the systems depth.

---

## 8. Recommendations

Ordered by impact per unit of effort.

### 8.1 Trust and correctness

1. **Server-side replay validation.** Have the client submit a compact input or position
   trace with each run and re-simulate it in the worker (or a DO) before accepting a score
   or ghost. The existing deterministic simulation and `ghostCodec.js` make this feasible.
2. **Calibrate Mussoorie medals.** Run `tests/autopilot.js` against Mussoorie, replace
   `MUSSOORIE_MEDAL_TARGETS`, and add a CI regression snapshot so future physics or track
   changes cannot silently invalidate medals.
3. **Rate-limit `/api/register`.** Add a per-IP or per-token throttle consistent with the
   existing submission throttle.
4. **Guard deploy skew.** Either pin shared constants into a generated contract file or add
   a CI contract test that fails when client and server constants diverge.

### 8.2 Growth loop

5. **Weekly seasons with soft resets.** Seasonal leaderboards and reward tracks give
   progression a reason to continue without erasing lifetime stats.
6. **Shareable seed and ghost links.** A URL that encodes map, mode, seed and a ghost
   reference is a cheap viral loop.
7. **Surface the hidden content.** Add Apex, Hollow Creek and Tokyo to the main menu and
   README, and create `docs/hollow/` and `docs/tokyo/` to match `docs/apex/`.
8. **CrazyGames funnel analytics.** Emit load, first-run and session-length events through
   the CrazyGames SDK or a lightweight endpoint.

### 8.3 Reach

9. **Mobile touch controls and gamepad support**, with responsive layouts for the Apex pit
   panel, Hollow radio and Tokyo job UI.
10. **Lobby browser and spectator mode** for parties, plus ping display.
11. **Keep parties together across maps** without a full page reload.

### 8.4 Longer term

12. **Replay and clip export** built on the existing `ApexReplay` buffer.
13. **Route and seed editor** for user-generated content.
14. **Localization** for the UI and mission text.
15. **A third map** to broaden the content base.
16. **Steam and itch packaging** if the browser build proves out.

---

## 9. Sequencing

1. **Trust and calibration first.** Server-side replay validation, Mussoorie medals,
   `/api/register` rate limiting, deploy-skew guard. These protect the integrity of
   everything else.
2. **Cheap growth loop next.** Seasons, shareable links, surfacing hidden content, and
   CrazyGames funnel analytics. High impact, low risk.
3. **Reach after that.** Mobile touch, gamepad, responsive UI, lobby browser, spectator
   mode. Larger effort, but it expands the addressable audience.
4. **Long-term bets last.** Replay export, UGC editor, localization, additional maps,
   store packaging.

---

## 10. Bottom line

This is a deep, well-factored codebase with unusually strong bones for a browser game: a
pure party state machine, a compact binary protocol, deterministic simulation, a mirrored
progression store, and three large content layers that most players never see.

The gaps are concentrated in four places — trust (client-authoritative scores), calibration
(provisional medals), discoverability (hidden modes), and distribution instrumentation (no
CrazyGames funnel) — and none of them require architectural rework. Fixing trust and
calibration first, then instrumenting the funnel and surfacing the hidden content, would
materially improve the project without touching its core design.
