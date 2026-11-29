# Slop Drift — CrazyGames Growth Plan

*UI, gameplay/content, and SDK changes that would make the CrazyGames build retain more players and feel more impressive. Review only: no code changed. Evidence: static inspection of the current tree, the packaged CrazyGames zip, the live web bundle, and the existing tests on **2026-11-29**.*

*Companion to `docs/audit2.md`; this document is specifically about the CrazyGames build and does not repeat the broader audit.*

---

## 0. Verdict

The game already has the hard parts: seven maps, a real progression tree, ghosts, daily challenges, contracts, rivals, medals, cloud saves, touch controls, and a finish ticket with actual personality.

The CrazyGames build is underselling all of it in three places:

1. **The build is a single-player island.** The uploaded zip has no API host, so leaderboards are local-only and “Race with friends” only works across browser tabs.
2. **The title screen doesn’t sell the next session.** Returning players see “FREE ROAM” even when a daily challenge and an unmedaled event are waiting.
3. **Mobile players get controls before they get taught.** The touch UI is complete, but the only teaching moment is a small line on the loading screen.

If only three things get done:

- Rebuild the zip with `VITE_API_HOST` and allow the CrazyGames origins on the Worker.
- Make `titleIntent()` choose the daily challenge or next event for returning players.
- Add a one-time, three-icon control overlay on the first mobile race.

Everything else is leverage on top of those.

---

## 1. Priority map

| Priority | Change | Player impact | Effort |
|---|---|---|---|
| **P0** | Rebuild zip; set API host; allow CrazyGames CORS | Turns “Local only” into a real global game | S–M |
| **P0** | CrazyGames username prefill | Removes the name prompt at the first finish | S |
| **P1** | `titleIntent()` daily/next-event branch | Gives every session an obvious next goal | S |
| **P1** | Daily strip on the title screen | Makes the streak and challenge visible | S–M |
| **P1** | Mobile first-race overlay | Reduces first-run mobile churn | S |
| **P2** | “Next medal” gap on the finish ticket | Converts a result into a retry | S |
| **P2** | “Race the ghost ahead” on finish | Competitive loop with existing data | S |
| **P2** | Ad rules: no ads on records; session cap | Protects the retention moment | S |
| **P2** | Hide rewarded buttons when ads are unavailable | Stops silent failures | S |
| **P3** | Menu banner | Revenue without interrupting play | M |
| **P3** | Rewarded test drive at unlock boundary | Monetizes impatience, showcases content | M |
| **P3** | 9:16 share card | Stronger viral loop on mobile | M |
| **P4** | Weekly leaderboard | Gives lapsed players a reason to return | M–L |
| **P4** | Title car orbit | “Impressive” first impression at low cost | M |
| **P4** | Daily modifiers (weather/traffic) | Makes the daily feel like an event | M |
| **P4** | Streak calendar | Stronger return hook than a flame count | M |

S ≈ under half a day, M ≈ 1–3 days, L ≈ a week or more.

---

## 2. P0 — Fix the CrazyGames build before touching UI

### 2.1 The zip on disk is stale

The packaged `slop-drift-crazygames-v2.zip` is from **27 Nov 2026 11:29**, with entry bundle `assets/index-ZN1uOe__.js`. The current `dist` is from **29 Nov 2026 14:40**, with `assets/index-C1gjNKw9.js`.

That means the zip predates the latest build. Rebuild before submitting:

```bash
npm run package:crazygames
```

If the backend is ready, include the host:

```bash
VITE_API_HOST=https://slop-drift-api.harshitsibisht.workers.dev npm run package:crazygames
```

The CrazyGames build gate lives in `vite.config.js:5-16`; it injects the SDK, strips the importmap, and sets `__CRAZYGAMES_BUILD__`. No change is needed there.

### 2.2 The zip has no API host, so the best systems are local-only

I grepped the zip’s bundle for `workers.dev` / `slopdrift.xyz` and found nothing. Consequences:

- `Leaderboard` starts with `status = 'local'` when no host is configured (`src/net/Leaderboard.js:65-71`).
- The leaderboard panel says: *“Local only. These are this browser’s runs. Online leaderboards are not configured.”* (`src/ui/Hud.js:2807`).
- The finish ticket’s **Leaderboard** button (`src/ui/Hud.js:611`, shown at `:1651`) opens that local list.
- “Race with friends” is still shown (`src/ui/Hud.js:821-825`), but party rooms fall back to BroadcastChannel, so they only work across tabs on the same browser.

On a portal where competitors show global boards, “Local only” reads as unfinished. This is the highest-ROI fix in the codebase.

### 2.3 Allow the CrazyGames origins on the Worker

Setting `VITE_API_HOST` is not enough: the Worker’s CORS policy must accept the iframe’s origin.

- CORS middleware: `server/src/index.js:32-46`.
- Party/WebSocket origin check: `server/src/index.js:302`.
- Matcher: `originAllowed()` in `server/src/validate.js:156-172` supports wildcards.

Add to `ALLOWED_ORIGINS`:

```
https://*.crazygames.com,https://crazygames.com
```

The wildcard matcher accepts `https://games.crazygames.com`, `https://www.crazygames.com`, and other subdomains; the exact entry covers the apex domain.

Verify from the **actual CrazyGames iframe**, not localhost. The request origin will be a CrazyGames host, and that is what the Worker must allow.

### 2.4 If the backend is not ready, be honest in the CG build

If shipping with local-only boards:

- Relabel the panel from “Online leaderboards are not configured” to something intentional, e.g. “Your mountain records — saved in this browser.”
- Hide the party entry in the CrazyGames build (`src/ui/Hud.js:821-825`), or replace it with “Invite a friend to beat your time” using `inviteLink`.
- Keep the finish ticket’s **Leaderboard** button only if it opens the local list with the new label.

A missing feature is better than a broken promise.

### 2.5 Use the CrazyGames username

`getUser` is unused. Every profile starts as `Driver 1234` (`src/meta/Career.js:84`), and the first finish shows a “Pick a name for the leaderboard” CTA (`src/core/Game.js:955`, `src/ui/Hud.js:1627`). That is friction exactly where the player decides whether to continue.

On init, if the SDK user module returns a username:

- Set `profile.name` and `profile.named = true` so `needsName` is false (`src/meta/Career.js:260-261`).
- Keep the current fallback when the player is not logged in.
- If only prefill is possible, prefill the dialog input and keep the Skip path.

This removes a prompt without removing player choice.

### P0 acceptance checks

- From the CrazyGames iframe, `GET /api/top` returns `status: 'online'` and real entries.
- A finish submits to the server and appears on the board after refresh.
- Ghost download and “Race your ghost” work from a CrazyGames run.
- Party join works across two different browsers, or the entry is hidden.
- The first finish does not show a name CTA for a logged-in CrazyGames user.

---

## 3. P1 — Make the title screen sell the next 30 minutes

### 3.1 `titleIntent()` only knows “first race” and “free roam”

`titleIntent()` (`src/core/Game.js:872-892`) returns:

- `challenge` when a friend’s challenge is stored;
- `first` when the player has zero finishes;
- `roam` for **every returning player**.

So a level-8 player with an unplayed daily and an unmedaled next event still sees **FREE ROAM** as the primary button. The daily is behind “GARAGE & EVENTS” → Events (`src/ui/Hud.js:801-812`), and the title only shows a count chip (`src/ui/Hud.js:640`, `1513-1517`).

Recommended priority:

1. Friend’s challenge.
2. First race.
3. Today’s daily challenge, if not done.
4. Next unmedaled event via `career.nextEvent()` (`src/meta/Career.js:574-580`).
5. Free roam.

The button label becomes “TODAY’S CHALLENGE” or “NEXT: TOKYO SPRINT,” and the hint shows the target/reward. The supporting data already exists: `daily()` (`src/meta/Career.js:830+`), `nextEvent()` (`:574`), and `setTitleIntent()` (`src/ui/Hud.js:1549-1556`).

This is probably the single biggest retention change available without new content.

### 3.2 Turn the goals chip into a daily strip

The chip currently says “N challenges” and opens the Events tab (`src/ui/Hud.js:972`). Make it a compact strip under the title:

> 🔥 Day 4 · Aaj ka challenge: 3 clean laps on Tokyo · +250 XP · **Start**

One click starts the daily directly (`onStartDaily`, `src/game/MetaLayer.js:303-307`). It also makes the streak visible, which is the actual reason players return tomorrow.

Keep the count chip as a fallback when the daily is done and only contracts/rivals remain.

### 3.3 Test `startGate: false` for CrazyGames after the first finish

`startGate` defaults to `true` (`src/config.js:212`), so every session starts with an extra click. The gate is a good brand moment, but portal players are impatient.

Options:

- Keep the gate for the first session; skip it for returning CrazyGames players.
- Or auto-start the title intent after a short delay.
- If the gate is removed, keep a small “click to unmute” affordance because audio still needs a gesture (`bindAudioUnlock` is already wired in `src/core/Game.js:144`).

Measure time-to-first-input before/after. Do not change the default for the web build in the same commit.

### P1 acceptance checks

- A returning player with an undone daily sees the daily as the title CTA.
- A returning player with no daily sees the next unmedaled event.
- A brand-new player still sees “FIRST RACE.”
- The daily strip starts the daily in one click and shows the streak.
- A logged-in CrazyGames user is not asked to name themselves on the first finish.

---

## 4. P2 — Tighten the finish → retry loop

### 4.1 Show the gap to the next medal

The ticket shows the best time and delta (`src/ui/Hud.js:1594-1600`), but not “0.8s to Silver.” `Career.nextMedal()` already returns the next tier and target (`src/meta/Career.js:527-534`), and the achievements screen already formats it (`src/ui/Hud.js:2410`).

Add a line under the hero:

> **0.8s to Silver** · Retry

Pair it with the existing “Race again” button; do not add another competing primary CTA.

### 4.2 Promote “Race the ghost ahead” when the player is close

Ghosts are recorded, returned by the leaderboard, and playable; the `race-ghost` button already exists (`src/ui/Hud.js:1648`). But it is buried in the footer.

When the player finishes rank 2–10:

> **P4 — 0.6s behind Ravi** · Race their ghost

This is a competitive loop with zero new content and a much stronger hook than a generic “Leaderboard” button.

### 4.3 Fix ad rules around records and short retries

Ads only fire when leaving the finish screen (`maybeShowMidgameAd`, `src/core/Game.js:960-975`), which is the right natural break. But with `firstAdDelay = 6 min` and `adCooldown = 3 min` (`src/platform/CrazyGames.js:17-21`), a fast retry loop can see an ad every third run.

Add two rules:

- **Never on a new record, first medal, or level-up.** `happytime()` is already called at `src/core/Game.js:953`; use the same condition to suppress the next ad.
- **Cap midgame ads per session** (e.g. 2–3), independent of the cooldown.

This protects the exact moment players decide whether to keep playing.

### 4.4 Hide rewarded buttons when ads cannot run

`requestRewardedAd` silently no-ops when the SDK is unavailable (`src/platform/CrazyGames.js:255-259`), and an adblock error just calls `onFinish` with no reward. The “2× XP & CR (Ad)” button (`src/ui/Hud.js:1652-1657`) and the test-drive button can therefore do nothing with no explanation.

Check the SDK’s adblock signal on init and hide/disable those buttons, or replace them with a normal “Keep playing” CTA. Never show a button that can silently fail.

### P2 acceptance checks

- A new record does not trigger an ad on the next action.
- At most 2–3 midgame ads appear in a 20-minute session.
- With adblock enabled, no rewarded button is visible or clickable.
- The finish ticket shows a concrete next-medal gap when one exists.
- A rank 2–10 finish offers the ghost ahead.

---

## 5. P3 — Monetization surfaces not in use

### 5.1 Menu banner

`requestBanner` is unused. A banner on the hub/menu — never during driving or on the finish ticket — is low-risk revenue and does not interrupt the loop.

- Add a container to `menuMarkup()` (`src/ui/Hud.js:795+`).
- Request it on `enterMenu`, hide it on race/finish.
- Confirm the exact v3 banner call in the current SDK docs before wiring it.

### 5.2 Rewarded test drive at the unlock boundary

`onTestDriveCar` already exists (`src/game/MetaLayer.js:264`), and `upNext` already knows the next car/unlock (`src/game/MetaLayer.js:632-636`). When the player is close to a car unlock:

> **Test drive the GT3 for one run (Ad)**

This is a better rewarded placement than generic double XP: it is contextual, it showcases content, and it creates desire for the unlock.

### 5.3 Make the share card a story card

The share flow already captures the run frame and renders a PNG (`src/ui/Hud.js:1672-1712`), and the CrazyGames build already uses `inviteLink` for challenge links (`src/core/Game.js:418-420`).

Add a 9:16 variant with the time, medal, car, and “Beat my time.” That is the viral loop on mobile. The current card is landscape and footer-heavy.

### P3 acceptance checks

- Banner renders on the hub and is absent during a race.
- Test-drive CTA appears only when the player is near the relevant unlock.
- Share produces a 9:16 image with a working challenge/invite URL.

---

## 6. P4 — Mobile first-run

The controls exist:

- Coarse-pointer detection: `src/input/Input.js:427`.
- Arrows or slider: `src/config.js:214`.
- Landscape prompt: `src/ui/Hud.js:527`.
- Fullscreen on drive: `src/core/Game.js:1005`.
- 44px title buttons: `src/ui/hud.css:2875`.
- Keyboard hints hidden on mobile: `src/ui/hud.css:1731`.

What is missing is the **first 10 seconds of teaching**. The only touch hint is on the loading screen (`src/ui/Hud.js:654`).

Add a one-time overlay on the first mobile race:

- Left thumb: steer.
- Right thumb: gas / brake.
- Handbrake = drift.

Dismiss on first input, never show again. Also add the steer-mode toggle (arrows/slider) to the pause menu, not just Settings — players will not find it before their first race.

### P4 acceptance checks

- First mobile race shows the overlay; second race does not.
- Overlay dismisses on the first touch and does not block input.
- Steer mode is reachable from pause.

---

## 7. P5 — Bigger bets, ranked

| Bet | Why it matters | What already exists |
|---|---|---|
| **Weekly leaderboard** | All-time boards freeze; a weekly reset gives lapsed players a reason to return and makes the board feel alive. | The server query is all-time (`server/src/index.js:190-196`); add `window=week` and a tab. |
| **Title car orbit** | The title is a live world or a static painting on Low quality; a hero orbit makes it feel like a game. | `CameraRig.orbit()` (`src/render/CameraRig.js:360`) already handles menu/finish orbits; no second renderer, unlike the disabled `TitleFx` (`src/ui/Hud.js:2198-2199`). |
| **Daily modifiers** | “Daily challenge” is currently a mode + target; weather/time-of-day/traffic modifiers make it feel like an event. | `daily()` already returns `timeOfDay` (`src/game/MetaLayer.js:305`); templates live in `src/meta/catalog.js`. |
| **Streak calendar** | A 7-day strip with escalating rewards is a stronger return hook than a flame count. | Streak is tracked in `Career.daily()`; the UI only shows the number (`src/ui/Hud.js:806`). |
| **Rival rematch on finish** | Rivals are hidden in the Events tab; “Ravi beat your time — rematch” closes the loop. | `rivals()` and `startDuel` exist (`src/game/MetaLayer.js:308`). |
| **Auto-replay of the best drift** | Shareable moment; differentiates from other portal racers. | Larger effort; `captureFrame` and ghost data are the building blocks. |

---

## 8. What not to do

- **Do not add another map before fixing the title and the boards.** The content is already deeper than the first session reveals.
- **Do not re-enable `TitleFx`.** It was disabled for a reason: a second WebGL renderer halved the frame rate and opened on a washed-out haze (`src/ui/Hud.js:2198-2199`). Use a camera orbit instead.
- **Do not put an interstitial on the finish screen itself.** The current placement (on retry/menu after finish) is correct; tune frequency, don’t move it earlier.
- **Do not show “Race with friends” in the CrazyGames build while party is local-only.**
- **Do not change the web build’s `startGate` default in the same commit as the CrazyGames experiment.**

---

## 9. Suggested next three commits

### Commit 1 — CrazyGames build/backend

- Rebuild `slop-drift-crazygames-v2.zip` from the current tree.
- Build with `VITE_API_HOST`.
- Add `https://*.crazygames.com,https://crazygames.com` to `ALLOWED_ORIGINS`.
- Verify global board, ghost, and party from the CrazyGames iframe.
- If the backend is not ready: relabel the local board and hide the party entry in the CG build.

Files: `package.json`, `server/wrangler.jsonc` (or the Worker env), `server/src/index.js`, `src/ui/Hud.js` (only if relabeling).

### Commit 2 — Title conversion

- Extend `titleIntent()` with daily → next event → roam.
- Add the daily strip/CTA to the title.
- Prefill the name from the CrazyGames user module.
- Keep “FIRST RACE” for zero-finish profiles.

Files: `src/core/Game.js`, `src/ui/Hud.js`, `src/meta/Career.js` (name prefill), `src/platform/CrazyGames.js` (user accessor).

### Commit 3 — Mobile + ad safety

- First-race control overlay.
- Steer-mode toggle in pause.
- Suppress ads on records/first medals; cap per session.
- Hide rewarded buttons when ads are unavailable.

Files: `src/input/Input.js`, `src/ui/Hud.js`, `src/ui/hud.css`, `src/core/Game.js`, `src/platform/CrazyGames.js`.

---

## 10. Metrics to watch

If telemetry is available, these are the numbers that tell you whether the plan worked:

| Metric | What it answers |
|---|---|
| Title CTA click-through by intent (`first`, `daily`, `next`, `roam`) | Is the new title intent actually compelling? |
| Time from load to first driving input | Did removing/keeping the gate help? |
| First-race completion rate | Is onboarding working? |
| Finish → retry rate | Is the finish ticket converting? |
| Daily challenge start rate / 7-day streak retention | Is the daily loop working? |
| Ad request → finish rate; adblock rate | Are rewarded placements healthy? |
| Leaderboard submit success rate | Is the backend reachable from the portal? |
| Mobile first-race completion vs desktop | Is the touch onboarding enough? |

The existing `track()` calls already cover title intent, mode pick, ad request/start/finish/error, share click, and name submit. Add only what is missing.

---

## 11. Evidence appendix

- `slop-drift-crazygames-v2.zip`: 15 MB, built 27 Nov 2026 11:29; entry bundle `assets/index-ZN1uOe__.js`.
- `dist`: 25 MB, built 29 Nov 2026 14:40; entry bundle `assets/index-C1gjNKw9.js`.
- Zip bundle grep: no `workers.dev`, no `slopdrift.xyz`, no `VITE_API_HOST`.
- `Leaderboard` status is host-derived (`src/net/Leaderboard.js:65-71`); the local-only copy is rendered at `src/ui/Hud.js:2807`.
- CORS and party origin checks share `originAllowed()` (`server/src/validate.js:156-172`); wildcard entries are supported.
- CrazyGames ad timings: `firstAdDelay = 360000`, `adCooldown = 180000` (`src/platform/CrazyGames.js:17-21`).
- Cloud saves are already implemented through the SDK data module (`src/platform/CrazyGames.js:167-170`, `src/platform/progressStorage.js:74-88`).
- The 3D title showcase is intentionally not started (`src/ui/Hud.js:2198-2199`).
- `TitleFx` aside, the title already renders the live world behind the gate when quality is not Low (`src/core/Game.js:302-305`).
- No source files were modified for this review.
