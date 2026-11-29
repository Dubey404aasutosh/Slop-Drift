-- Slop Drift funnel report over the last 7 days. Run: npm run funnel (remote) / npm run funnel:local.
-- scripts/funnel.mjs runs each statement on its own with --command: `d1 execute --file` on --remote is a bulk
-- import that makes the database unavailable while it runs, which a read-only report must never do.
-- Counts are distinct browsers (client ids), so a reload or a second tab is not double-counted.

-- 1. Onboarding funnel: how many browsers reached each step.
-- Conditional counts instead of UNION ALL: D1 caps the number of terms in a compound SELECT.
SELECT
  COUNT(DISTINCT CASE WHEN name = 'session' THEN client END)                              AS "01 session",
  COUNT(DISTINCT CASE WHEN name = 'boot' THEN client END)                                 AS "02 boot",
  COUNT(DISTINCT CASE WHEN name IN ('title_start', 'title_roam') THEN client END)         AS "03 title click",
  COUNT(DISTINCT CASE WHEN name = 'run_start' THEN client END)                            AS "04 run start",
  COUNT(DISTINCT CASE WHEN name = 'lesson_done' THEN client END)                          AS "05 drift lesson done",
  COUNT(DISTINCT CASE WHEN name = 'finish' THEN client END)                               AS "06 finish",
  COUNT(DISTINCT CASE WHEN name = 'finish' AND props ->> '$.medal' IS NOT NULL THEN client END) AS "07 medal",
  COUNT(DISTINCT CASE WHEN name = 'name_prompt' THEN client END)                          AS "08 name prompt",
  COUNT(DISTINCT CASE WHEN name = 'name_submit' THEN client END)                          AS "09 name submit",
  COUNT(DISTINCT CASE WHEN name = 'session' AND props ->> '$.returning' = 1 THEN client END)    AS "10 returning",
  COUNT(DISTINCT CASE WHEN name = 'share_done' AND props ->> '$.method' != 'cancel' THEN client END) AS "11 shared a result",
  COUNT(DISTINCT CASE WHEN name = 'challenge_open' THEN client END)                       AS "12 opened a challenge"
FROM events WHERE at > (unixepoch() - 7 * 86400) * 1000;

-- 2. Runs by map and mode: started, finished, quit (paired by run id).
SELECT props ->> '$.map' AS map, props ->> '$.mode' AS mode, COUNT(*) AS started,
  SUM(run IN (SELECT run FROM events WHERE name = 'finish'   AND run IS NOT NULL)) AS finished,
  SUM(run IN (SELECT run FROM events WHERE name = 'run_quit' AND run IS NOT NULL)) AS quit
FROM events WHERE name = 'run_start' AND at > (unixepoch() - 7 * 86400) * 1000
GROUP BY map, mode ORDER BY started DESC;

-- 3. Daily browsers and the share that were returning.
SELECT date(at / 1000, 'unixepoch') AS day, COUNT(DISTINCT client) AS browsers,
  COUNT(DISTINCT CASE WHEN props ->> '$.returning' = 1 THEN client END) AS returning_browsers,
  build
FROM events WHERE name = 'session' AND at > (unixepoch() - 14 * 86400) * 1000
GROUP BY day, build ORDER BY day DESC;

-- 4. Load time (ms from navigation to ready) by build and device class.
SELECT build, CASE WHEN s.mobile = 1 THEN 'mobile' ELSE 'desktop' END AS device, COUNT(*) AS boots,
  CAST(AVG(b.props ->> '$.t') AS INTEGER) AS avg_ms, MAX(b.props ->> '$.t') AS max_ms
FROM events b LEFT JOIN (SELECT session, MAX(props ->> '$.mobile') AS mobile FROM events WHERE name = 'session' GROUP BY session) s USING (session)
WHERE b.name = 'boot' AND b.at > (unixepoch() - 7 * 86400) * 1000
GROUP BY build, device;

-- 5. Ads by type and stage.
SELECT props ->> '$.type' AS type, name, COUNT(*) AS n
FROM events WHERE name LIKE 'ad_%' AND at > (unixepoch() - 7 * 86400) * 1000
GROUP BY type, name ORDER BY type, name;

-- 6. Top crashes.
SELECT name, props ->> '$.message' AS message, COUNT(*) AS n, COUNT(DISTINCT client) AS browsers
FROM events WHERE name IN ('error', 'boot_failed', 'context_lost') AND at > (unixepoch() - 7 * 86400) * 1000
GROUP BY name, message ORDER BY n DESC LIMIT 15;
