// Leaderboard moderation from the command line, through your own `wrangler` login (no admin endpoint to attack).
//   npm run admin -- top mussoorie.drift [25]        top entries with player ids (banned ones marked)
//   npm run admin -- audit mussoorie.drift [25]      re-check the top entries' ghosts with server/src/runCheck.js
//   npm run admin -- remove mussoorie.drift <playerId>
//   npm run admin -- ban <playerId> [reason]         shadow ban: hidden from boards and ghost downloads
//   npm run admin -- unban <playerId>
//   npm run admin -- bans
// Add --local to work on `wrangler dev` data. Top lists are cached for 30 s, so a change shows within that.
import { execFileSync } from 'node:child_process';
import { RANKED_MODES, isValidPlayerId, limitsFor } from '../src/validate.js';
import { checkRun } from '../src/runCheck.js';

const args = process.argv.slice(2).filter((a) => a !== '--local');
const target = process.argv.includes('--local') ? '--local' : '--remote';
const [command, ...rest] = args;

function sql(statement, { soft = false } = {}) {
  let output;
  try {
    output = execFileSync('npx', ['wrangler', 'd1', 'execute', 'slop-drift', target, '--json', '--command', statement], {
      cwd: new URL('..', import.meta.url), encoding: 'utf8', stdio: ['ignore', 'pipe', soft ? 'ignore' : 'inherit'], maxBuffer: 64 * 1024 * 1024,
    });
  } catch (error) {
    if (soft) return null;
    console.error(String(error.stdout || error.message).trim());
    process.exit(1);
  }
  return JSON.parse(output.slice(output.indexOf('[')))[0]?.results || [];
}

const quote = (text) => `'${String(text).replace(/'/g, "''")}'`;
function needMode(mode) {
  if (!RANKED_MODES.includes(mode)) { console.error(`Unknown event '${mode}'. Ranked: ${RANKED_MODES.join(', ')}`); process.exit(1); }
  return mode;
}
function needPlayer(id) {
  if (!isValidPlayerId(id)) { console.error(`'${id}' is not a player id (8-64 letters, digits, - or _).`); process.exit(1); }
  return id;
}
const count = (n, fallback = 25) => Math.min(100, Math.max(1, Number(n) || fallback));

function topRows(mode, n, withGhost = false) {
  const kind = limitsFor(mode).kind;
  const query = (banned) => `SELECT s.player_id, s.name, s.level, s.time, s.score, s.at${withGhost ? ', s.ghost' : ''},
      ${banned} AS banned
    FROM scores s WHERE s.mode = ${quote(mode)} AND s.${kind === 'time' ? 'time' : 'score'} IS NOT NULL
    ORDER BY ${kind === 'time' ? 's.time ASC' : 's.score DESC'}, s.at ASC LIMIT ${count(n)}`;
  // Before `npm run schema:remote` there is no bans table yet; auditing still works.
  return sql(query('(SELECT 1 FROM bans b WHERE b.player_id = s.player_id)'), { soft: true }) ?? sql(query('NULL'));
}

const show = (row) => (row.time != null ? `${row.time.toFixed(2)} s` : `${row.score} pts`);

switch (command) {
  case 'top': {
    const mode = needMode(rest[0]);
    topRows(mode, rest[1]).forEach((row, i) => console.log(
      `${String(i + 1).padStart(3)}  ${show(row).padStart(11)}  L${String(row.level).padEnd(3)} ${row.name.padEnd(16)} ${row.player_id}${row.banned ? '  [banned]' : ''}`,
    ));
    break;
  }
  case 'audit': {
    const mode = needMode(rest[0]);
    const kind = limitsFor(mode).kind;
    let flagged = 0;
    topRows(mode, rest[1], true).forEach((row, i) => {
      const verdict = row.ghost ? checkRun(row.ghost, { modeId: mode, kind, time: row.time, score: row.score }) : { ok: false, reason: 'no-ghost' };
      if (!verdict.ok) flagged += 1;
      const detail = verdict.ok ? `ok   ${JSON.stringify(verdict.stats)}` : `FAIL ${verdict.reason} ${verdict.stats ? JSON.stringify(verdict.stats) : ''}`;
      console.log(`${String(i + 1).padStart(3)}  ${show(row).padStart(11)}  ${row.name.padEnd(16)} ${row.player_id}${row.banned ? ' [banned]' : ''}\n       ${detail}`);
    });
    console.log(`\n${flagged} flagged. Ban with: npm run admin -- ban <playerId> "reason"`);
    break;
  }
  case 'remove': {
    const mode = needMode(rest[0]);
    const player = needPlayer(rest[1]);
    sql(`DELETE FROM scores WHERE mode = ${quote(mode)} AND player_id = ${quote(player)}`);
    console.log(`Removed ${player} from ${mode}.`);
    break;
  }
  case 'ban': {
    const player = needPlayer(rest[0]);
    const reason = rest.slice(1).join(' ').replace(/[^\w .,:/-]/g, '').slice(0, 120);
    sql(`INSERT INTO bans (player_id, reason, at) VALUES (${quote(player)}, ${quote(reason)}, ${Date.now()})
      ON CONFLICT(player_id) DO UPDATE SET reason = excluded.reason, at = excluded.at`);
    console.log(`Banned ${player}${reason ? ` (${reason})` : ''}. Their runs are hidden from every board.`);
    break;
  }
  case 'unban': {
    const player = needPlayer(rest[0]);
    sql(`DELETE FROM bans WHERE player_id = ${quote(player)}`);
    console.log(`Unbanned ${player}.`);
    break;
  }
  case 'bans': {
    const rows = sql('SELECT b.player_id, b.reason, b.at, p.name FROM bans b LEFT JOIN players p ON p.id = b.player_id ORDER BY b.at DESC');
    if (!rows.length) console.log('No bans.');
    rows.forEach((row) => console.log(`${new Date(row.at).toISOString().slice(0, 10)}  ${(row.name || '?').padEnd(16)} ${row.player_id}  ${row.reason || ''}`));
    break;
  }
  default:
    console.log('Usage: npm run admin -- top|audit <event> [n] | remove <event> <playerId> | ban <playerId> [reason] | unban <playerId> | bans   (add --local for wrangler dev)');
    if (command) process.exit(1);
}
