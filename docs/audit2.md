# Slop Drift — Audit #2

### Loopholes, missing features, codebase risks, and why players bounce

*Extends `docs/deep-dive.md` rather than repeating it. No code changed. Evidence: static inspection, `npm test` (23/23 passing), headless/CDP runs, and live API/site probes on **2026-11-29**.*

---

## 0. Verdict

The engineering is better than the docs claim. The game is not "unfinished" — it has seven maps, touch and gamepad support, calibrated medals, daily challenges, contracts, rivals, mastery, cosmetics, cloud saves on CrazyGames, and a working live backend.

The problem is now **product, distribution, trust, and observability**:

1. **Nobody can see the funnel.** Analytics is effectively disabled on both the web and CrazyGames builds, and there is no crash reporting.
2. **The live leaderboard is client-authoritative.** A fabricated run can take #1 and stay there.
3. **The first 30 minutes are a solo grind on one map**, while the social layer is empty and the best content is 30–100 races away.
4. **The game is invisible at the moment of click.** No OG card, favicon, sitemap, manifest, trailer, or shareable result.
5. **The codebase is productive but fragile**: 47k lines of JavaScript, two 3,000-line UI files, no CI, no lint, no typecheck, and 1,100 lines of dead title code.

The fastest path to growth is not another map. It is: **make it visible, make the first five minutes fun, make the leaderboard trustworthy, and measure everything.**

---

## 1. Corrections to the existing docs

These matter because they change the roadmap. `docs/deep-dive.md` and `README.md` are stale in several places:

| Existing claim | Reality on 2026-11-29 |
|---|---|
| "No mobile touch controls, no gamepad support" | Both are implemented in `src/input/Input.js` (616 lines): on-screen `sdt-*` controls, pointer handling, gamepad polling, touch haptics. |
| "Only two maps" | **Seven maps**: `mussoorie`, `alpine`, `fujimi`, `tokyo`, `jungle`, `hollow`, `apex`. |
| "Mussoorie medals are uncalibrated" | Calibrated on 2026-11-29 with `tests/autopilot.js`; targets live in `src/meta/catalog.js`. |
| "Rate-limit `/api/register`" | Implemented: 5 registrations/minute per IP in `server/src/index.js`. |
| README: "no model or sound files" | `src/assets` is ~23 MB of `.glb`, `.webp`, and `.m4a`; `engine.m4a` alone is 643K. |
| README: "only two homepage map previews" | All seven maps have preview images in `src/world/maps.js`. |

The deep-dive's architectural strengths still hold. But its "missing mobile/gamepad/maps" framing is outdated, and repeating those as gaps would waste engineering time.

---

## 2. The loopholes that matter

### 2.1 Public leaderboards are still client-authoritative — **Critical**

`POST /api/score` checks the token, name format, time/score bounds, and the ghost header's mode and duration. It **never re-simulates the run**.

Consequences:

- Time modes require a ghost, but the ghost is just encoded positions. A cheater can synthesize a ghost whose header duration matches the claimed time. `validGhostShape()` checks counts and numeric ranges, not whether the path is physically drivable.
- **Drift mode does not require a ghost at all.** A client can submit any score up to `author * 1.6` (22,400 for Mussoorie drift) with no evidence.
- `level` is client-supplied and only clamped to 1–99. Anyone can display "L99" on the public board.
- The live board already has real entries: top Mussoorie drift is 2,753; top sprint is 149.75s. One fabricated run can sit at #1 permanently because only personal bests update.

**Fix:** deterministic replay validation in a Worker/queue; require a ghost for every ranked mode; validate kinematics (speed, acceleration, teleport budget, distance vs. time); verify XP/level from a server-side ledger; add anomaly scoring, shadowbans, and an admin delete tool.

This is the highest-integrity-risk item because it is now a **public** leaderboard, not a local score table.

### 2.2 Identity and moderation are thin — **High**

- Registration is anonymous; the token lives in `localStorage`; 5/min/IP is a speed bump, not an identity.
- A player can change their display name on every submission.
- `sanitizeName()` enforces 2–16 characters and a safe charset — it does **not** filter slurs, impersonation, or brand names.
- There is no report/block flow, no name history, no ban tool, and no admin UI.

**Impact:** impersonation, offensive names on public boards and party rooms, and trivial ban evasion.

**Fix:** account/device binding, name reservation/history, a profanity/impersonation filter, a report button, and server-side moderation tools.

### 2.3 Ghost data is not physically validated — **High**

`decodeGhostHeader()` checks the magic bytes, mode, and duration. `validGhostShape()` checks sample counts and array lengths. Neither checks that the car could actually have followed that path.

**Fix:** replay validation; a checksum; max speed/acceleration; teleport budget; distance/time consistency. This is the same fix as 2.1 and should ship together.

### 2.4 Web progress is local-only — **High**

CrazyGames gets cloud saves. The web build stores the entire career in `localStorage`. Clearing site data, switching browsers, or changing devices loses everything. There is no account, no export/import, and no save code.

**Fix:** magic-link or device-code account with a D1 save, or at minimum a signed export/import code and a visible "back up your save" prompt.

### 2.5 Multiplayer is a cold-start trap — **High**

`/api/online` reported **0 players in every room** on 2026-11-29. Party rooms require a 5-character code; there is no quick play, no matchmaking, no bot fallback, and no scheduled race night.

A new player who clicks multiplayer sees emptiness and concludes the game is dead. That is worse than not offering it.

**Fix:** bot-filled quick play, asynchronous ghost leagues, scheduled community races, or hide the live-room count until there is population. Do not display "0 online" as the first social impression.

### 2.6 There is no crash or error telemetry — **High**

The only error listener in the client is for an audio clip (`Hud.js:719`). There is no `window.onerror`, no `unhandledrejection`, no Sentry, and no `/api/error` endpoint.

`Game.loadTimings` already records how long each loading stage takes — but it is only shown in the debug panel. It is never sent anywhere.

**Fix:** Sentry or a lightweight error endpoint; send load timings, WebGL context-loss events, device/GPU info, and a session ID. A WebGL game on mobile will crash in the wild; right now the team cannot see it.

### 2.7 Analytics is effectively off everywhere — **Critical for growth**

This is the most important operational finding.

`src/main.js` injects Vercel Analytics only when:

```js
!isCrazyBuild && !window.CrazyGames && /(^|\.)slopdrift\.xyz$|\.vercel\.app$/i.test(host)
```

But `index.html` loads the CrazyGames SDK **synchronously in `<head>` on every build**:

```html
<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>
```

So on `slopdrift.xyz`, `window.CrazyGames` is defined before `main.js` runs, the guard is false, and **Vercel Analytics never injects**. The CrazyGames build strips only the importmap, so it has no analytics either.

The live HTML confirms the SDK tag; a headless run showed no `_vercel/insights` script. Unless the SDK fails to load, **there is no analytics on either build**.

Even if it worked, it would only capture page views — not boot, first drive, tutorial completion, first finish, first medal, map unlock, ad impression, or return session.

**Fix:** decouple analytics from SDK presence (`isCrazyBuild` only), add explicit funnel events, use CrazyGames' analytics/SDK events, and add server-side counters for registrations, submissions, and room joins.

### 2.8 Shareability and discoverability are missing — **High**

`index.html` has a title, description, and theme-color. It does **not** have:

- Open Graph or Twitter card tags
- a favicon
- a web manifest
- `robots.txt`
- `sitemap.xml`
- a canonical URL
- structured data

Live checks: `/favicon.ico`, `/robots.txt`, `/sitemap.xml`, and `/manifest.webmanifest` all return **404**. `/privacy` and `/terms` also return 404, despite ads, analytics, and the CrazyGames SDK.

A link shared on Discord, X, or WhatsApp renders as a bare URL with no image or title card. That is a direct acquisition tax.

**Fix:** meta tags, a 1200×630 share image, favicon, manifest, sitemap, privacy/terms pages, and a result share card.

### 2.9 Asset weight and first load — **Medium-High**

`dist` is ~25 MB. The largest pieces:

| Asset | Size |
|---|---|
| `gt3r` car | 3.6 MB |
| `thar` car | 3.2 MB |
| `fujimi` scene | 1.6 MB |
| `raijin` car | 1.2 MB |
| `tokyo` scene | 923 KB |
| terrain | 803 KB |
| `engine.m4a` | 643 KB |
| entry JS | 749 KB |
| `vendor-three` | 684 KB |

Meshopt is used for Fujimi, but not consistently across all models. There is no KTX2/Draco evidence, no service worker, and no PWA/offline path. On mobile and CrazyGames, every megabyte costs completion.

**Fix:** an asset budget, KTX2/Draco/Meshopt everywhere, LODs, compressed audio, preload only the first car/map, and a PWA cache.

### 2.10 No CI, lint, or typecheck — **Medium**

The test suite is real: 23 files, ~8,500 lines, all passing. But there is no `.github/workflows`, no ESLint/Prettier, and no `tsconfig`/`checkJs`.

**Fix:** a one-file GitHub Actions workflow running `npm test` and `npm run build`; `checkJs` with the existing JSDoc contracts; ESLint. Low effort, high regression value.

### 2.11 Monoliths and dead code — **Medium**

- `src/ui/Hud.js`: 3,623 lines
- `src/ui/hud.css`: 3,245 lines
- `src/core/Game.js`: ~1,350 lines
- `src/meta/Career.js`: ~1,200 lines
- `src/ui/TitleFx.js`: 1,133 lines, **dead** — `initTitleFx()` returns null and `startTitleMedia()`/`stopTitleMedia()` are no-ops because the second WebGL renderer halved frame rate.

The dead title code is a particular trap: it looks like a feature, but it is not wired up. Delete it or replace it with a pre-rendered video loop.

### 2.12 The CrazyGames SDK runs on the web build too — **Low-Medium**

The SDK script is unconditional. `CrazyGamesPlatform.init()` detects it and initializes if present, so the own-domain build loads and runs a third-party SDK it does not need. That is a privacy, performance, and CSP complication.

**Fix:** inject the SDK only for `CRAZYGAMES=1`, or gate it by host.

---

## 3. Missing features and product gaps

### Acquisition

- **No gameplay-first first impression.** The title screen uses a painted backdrop and road animation; the 3D showcase is disabled for performance. The best visual — drifting a Himalayan road — is behind a menu and a load.
- **No trailer, GIF, or clip export.** Nothing the community can post.
- **No SEO surface.** It is a single-page app with no prerendered map/car pages, no devlog, and no indexable content.
- **The brand undersells the setting.** "Slop Drift" reads self-deprecating; "Mountain Drift Racing" is generic. The Mussoorie/Landour setting, chai glass, Hindi stamps, and Tokyo/Hollow maps are distinctive, but they are in the margins.
- **No creator/streamer hook.** No "watch the #1 run," no challenge link, no replay download.
- **No storefront presence.** Deep-dive already recommends Steam/itch; the browser build should feed that funnel with wishlists and a mailing list.

### Activation

- **"DRIVE" is ambiguous.** With no profile it opens the name dialog, then launches a **2:00 drift challenge** on Mussoorie — not free roam, not a career start. The label does not set that expectation.
- **The name prompt is friction before the first fun.** Default to "Driver ####" and allow rename later.
- **The tutorial is a small key-hint overlay**, shown only for the first two runs. There is no step-by-step drift lesson: approach, handbrake, countersteer, bank the combo, avoid traffic.
- **The first challenge is drift**, the hardest mode to enjoy before the handling clicks. A short sprint or downhill run would show speed and scenery with a lower skill floor.
- **Only one map at level 1.** Alpine unlocks at L3 (~4 races), Fujimi L5 (~15), Tokyo L7 (~30), Jungle L9 (~50), Hollow L11 (~75), Apex L13 (~100). The map picker advertises the wall.
- **The garage hub is dense.** XP, credits, medals, mastery, contracts, rivals, achievements, streaks, tuning, cosmetics — a lot of vocabulary before the first race.
- **No test drive or rental for locked cars.** Players cannot feel what they are grinding for.
- **Mobile onboarding is unverified.** Touch controls exist, but there is no touch-specific tutorial. A first-run test reached `countdown drift` on desktop and `running roam` under mobile emulation — likely a click-target artifact, but it needs real-device verification.

### Retention

- **The XP curve is long.** `xpForLevel(level) = round(180 * (level-1)^1.75)`: L13 is 13,500 XP. A race pays roughly 80–150 XP, so Apex is ~100+ races. Daily (200), contracts (80), and achievements (30–2,000) accelerate it, but the main path is a grind.
- **The content gate is the reward, but it is too far away.** The first session is one map. The best content is dozens of races later.
- **Credits are tight.** Starter 150 CR; first car 600 CR; a race pays 30 + 4/km + medals; upgrades cost 200–1,080 per stage across four slots and three stages. Experimentation is punished.
- **No seasons, weekly leagues, or limited-time events.** Daily challenge, contracts, rivals, and achievements are evergreen and solo. There is no FOMO, no reset cadence beyond the daily streak.
- **No cloud save on web.** Progress can vanish with a browser clear.
- **No re-engagement loop.** No web push, email, Discord events, or PWA install.
- **No prestige/NG+ after Apex.** Mastery stars are per car but not a long-term flex.
- **Cosmetics exist but are not a progression layer.** Paint, rims, and neon are in the garage, but they are not tied to seasons, prestige, or a rotating shop.
- **No licensed/radio soundtrack.** Audio is engine, SFX, and ambient loops (`engine.m4a` 643K, `loops.m4a` 273K). A curated radio station would improve session length and streamability.
- **No accessibility/localization.** No colorblind mode, text scale, key rebinding, or real localization. Hindi and Japanese are decorative, not selectable locales.

### Social and competitive

- **Global all-time leaderboards only.** No weekly/seasonal/friends/region/class filters, no percentile, no "faster than 62%." The top sprint is 149.75s; a new player is likely 2× off and demotivated.
- **No replay sharing.** Ghosts exist, but there is no "watch the #1 run" or ghost download.
- **No clubs, teams, chat, spectator mode, or tournaments.**
- **Party codes only; no quick play; live rooms empty.**
- **The daily challenge is personal, not a tournament.** It has no shared leaderboard or daily top runs.
- **No UGC routes/events.** The photo mode in Tokyo saves a JPG — a good start — but there is no in-game gallery or share link.

### Monetization

- **Ads are conservative:** first interstitial after 6 minutes, 3-minute cooldown, only after a finished run or menu. Good UX, low revenue.
- **No cosmetic store, season pass, remove-ads purchase, or IAP.** Revenue is single-channel and does not compound with retention.
- **Rewarded ads exist but are not a strong loop.** "Double credits" or "retry with a clean car" would be natural, non-pay-to-win uses.
- If monetization is added, keep it cosmetic/QoL. Do not sell score, XP, or leaderboard position.

---

## 4. Why players aren't attracted or retained

### Attraction: the game is invisible at the moment of click

A shared link has no card, no favicon, no clip. In a Discord feed it looks like a bare URL. The title screen does not show the fantasy; it shows a menu and a static backdrop. The name "Slop Drift" signals low quality before the player sees the craft. The distinctive Indian hill-station setting — the strongest differentiator — is buried in the garage and map copy.

There is also no creator loop. No replay export, no shareable result, no "beat this run" challenge link. The game has no way to turn a good run into free distribution.

### Activation: the game asks before it gives

Name prompt → timed drift challenge → tutorial overlay → dense garage. The player invests before the first "wow." The first challenge is drift, which is the hardest mode to enjoy before the handling clicks. The first map is the only map for several races. The garage presents a dozen systems before the player knows whether they like the driving.

The core driving may be good, but the first five minutes are doing too much teaching and not enough showing.

### Retention: the meta is wide, but the reasons to return are thin

The progression is a solo XP/credit grind. The content gate is the reward, but it is ~100 races away. The social layer is empty. The leaderboard is global, all-time, and unverified. The daily challenge is personal. There are no seasons, no weekly reset, no club, no notifications, and no cloud save on web.

The game also sits between arcade and sim: too systems-heavy for a two-minute browser player, too shallow for a sim player. The garage/economy signals a long game; the content cadence does not support it.

### Positioning: lean into "Indian mountain drift"

The chai glass, Hindi stamps, Mussoorie/Landour setting, and Tokyo/Hollow maps are genuinely distinctive. The current brand hides them. A name/tagline test ("Chai Drift," "Hill Drift," "Mussoorie Drift") and a gameplay-first trailer would do more than another feature.

---

## 5. Prioritized roadmap

### P0 — this week (highest impact, lowest effort)

| Fix | Why | Effort |
|---|---|---|
| **Fix analytics guard + add funnel events** | The team is flying blind on both web and CrazyGames. Track boot → first drive → tutorial → first finish → first medal → map unlock → ad → return. | 1 day |
| **Add Sentry/error endpoint** | Mobile WebGL crashes are invisible. Send `loadTimings`, context-loss, device/GPU. | 1 day |
| **Add CI** | 23 tests exist but never run automatically. `npm test` + `npm run build` on every PR. | 2 hours |
| **Shareability pack** | OG/Twitter card, 1200×630 image, favicon, manifest, sitemap, robots, privacy/terms. | 1 day |
| **Result share card** | Canvas-generated "I scored X on Mussoorie" image + Web Share API/clipboard link. | 1–2 days |
| **Onboarding fixes** | Default name, "Start Challenge" label or mode choice, 3-step drift tutorial, free-roam option. | 2 days |
| **Score integrity v1** | Require ghost for drift, validate ghost kinematics, verify level, profanity filter, admin delete. | 3–4 days |
| **Map cadence** | Move Alpine to L2 and Fujimi to L4, or make all maps free-roam and gate events/medals. | Hours (design decision) |

### P1 — next 2–4 weeks

| Fix | Why |
|---|---|
| **Weekly leagues + percentile/friends filters** | Makes the leaderboard motivating instead of demoralizing. |
| **Async ghost duels/league + bot-filled quick play** | Solves the empty-multiplayer cold start without needing a population. |
| **Web cloud save/export** | Prevents progress loss; a retention basic. |
| **Cosmetic season pass + rotating shop** | Gives a reason to return and a fair monetization layer. |
| **Replay/clip export** | Turns good runs into acquisition. |
| **Asset budget + PWA** | 25 MB → <10 MB; installable/offline; fewer bounces. |

### P2 — 1–2 months

| Fix | Why |
|---|---|
| **Seasonal campaign/story + new map/mode** | Content cadence and a reason for lapsed players to return. |
| **UGC route editor / daily seeded routes** | Infinite content and community ownership. |
| **Localization, colorblind mode, key rebinding, UI scale** | Expands audience and improves accessibility. |
| **Steam/itch packaging** | A second distribution channel with wishlists and reviews. |
| **Refactor monoliths, add `checkJs`, ESLint** | Reduces the cost of every future change. |

---

## 6. What I'd ship in the next seven days

- **Day 1:** Fix the analytics guard, add funnel events, add Sentry, add CI.
- **Day 2:** OG/Twitter/favicon/manifest/sitemap/privacy + result share card.
- **Day 3:** Onboarding: default name, mode choice/label, three-step drift tutorial, free roam.
- **Day 4:** Score integrity: ghost required for drift, kinematic validation, level check, profanity filter, admin delete.
- **Day 5:** Map cadence + weekly leaderboard.
- **Day 6–7:** Real-device mobile/CrazyGames test, measure the funnel, iterate.

If only one thing ships, ship **analytics + crash reporting**. Every other decision is guesswork without it.

---

## 7. Caveats

- No code was changed; this is analysis only.
- Live leaderboard and `/api/online` numbers are a snapshot from 2026-11-29.
- The mobile first-run `drift` vs `roam` discrepancy needs real-device verification before it is treated as a bug.
- Some product recommendations are judgment calls; the technical findings (analytics guard, 404s, client-authoritative scores, dead code, missing CI) are reproducible.
