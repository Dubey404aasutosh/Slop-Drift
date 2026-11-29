-- Slop Drift funnel report over the last 7 days. Run: npm run funnel (remote) / npm run funnel:local.
-- Counts are distinct browsers (client ids), so a reload or a second tab is not double-counted.

-- 1. Onboarding funnel: how many browsers reached each step.
WITH recent AS (SELECT * FROM events WHERE at > (unixepoch() - 7 * 86400) * 1000)
SELECT step, browsers FROM (
  SELECT 1 AS ord, '1 session'      AS step, COUNT(DISTINCT client) AS browsers FROM recent WHERE name = 'session'
  UNION ALL SELECT 2, '2 boot',        COUNT(DISTINCT client) FROM recent WHERE name = 'boot'
  UNION ALL SELECT 3, '3 title click', COUNT(DISTINCT client) FROM recent WHERE name IN ('title_start', 'title_roam')
  UNION ALL SELECT 4, '4 name prompt', COUNT(DISTINCT client) FROM recent WHERE name = 'name_prompt'
  UNION ALL SELECT 5, '5 name submit', COUNT(DISTINCT client) FROM recent WHERE name = 'name_submit'
  UNION ALL SELECT 6, '6 run start',   COUNT(DISTINCT client) FROM recent WHERE name = 'run_start'
  UNION ALL SELECT 7, '7 howto done',  COUNT(DISTINCT client) FROM recent WHERE name = 'howto_done'
  UNION ALL SELECT 8, '8 finish',      COUNT(DISTINCT client) FROM recent WHERE name = 'finish'
  UNION ALL SELECT 9, '9 medal',       COUNT(DISTINCT client) FROM recent WHERE name = 'finish' AND props ->> '$.medal' IS NOT NULL
  UNION ALL SELECT 10, '10 2nd session', COUNT(DISTINCT client) FROM recent WHERE name = 'session' AND props ->> '$.returning' = 1
) ORDER BY ord;

-- 2. Runs by map and mode: started, finished, quit (paired by run id).
SELECT props ->> '$.map' AS map, props ->> '$.mode' AS mode, COUNT(*) AS started,
  SUM(run IN (SELECT run FROM events WHERE name = 'finish'   AND run IS NOT NULL)) AS finished,
  SUM(run IN (SELECT run FROM events WHERE name = 'run_quit' AND run IS NOT NULL)) AS quit
FROM events WHERE name = 'run_start' AND at > (unixepoch() - 7 * 86400) * 1000
GROUP BY map, mode ORDER BY started DESC;

-- 3. Daily browsers and the share that were returning.
SELECT date(at / 1000, 'unixepoch') AS day, COUNT(DISTINCT client) AS browsers,
  COUNT(DISTINCT CASE WHEN props ->> '$.returning' = 1 THEN client END) AS returning,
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
