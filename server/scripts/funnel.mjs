// Prints the funnel report (queries/funnel.sql) as tables.
//   node scripts/funnel.mjs           -> remote D1 (npm run funnel)
//   node scripts/funnel.mjs --local   -> wrangler dev data (npm run funnel:local)
// Sends the SQL with --command, never --file: on --remote, --file is a bulk import that makes the database
// unavailable while it runs. All statements go in one call; D1 returns one result per statement.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const target = process.argv.includes('--local') ? '--local' : '--remote';
const text = readFileSync(new URL('../queries/funnel.sql', import.meta.url), 'utf8');

// Each report section starts with a "-- N. Title" comment; comments are stripped from what gets sent.
const headings = [...text.matchAll(/^-- (\d+\..*)$/gm)].map((m) => m[1]);
const sql = text.split('\n').filter((line) => !line.trimStart().startsWith('--')).join('\n');

let output;
try {
  output = execFileSync('npx', ['wrangler', 'd1', 'execute', 'slop-drift', target, '--json', '--command', sql], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
    maxBuffer: 16 * 1024 * 1024,
  });
} catch (error) {
  // wrangler --json reports failures on stdout as {"error": ...}
  console.error(String(error.stdout || error.message).trim());
  process.exit(1);
}

const results = JSON.parse(output.slice(output.indexOf('[')));
console.log(`Slop Drift funnel, last 7 days (${target.slice(2)} D1)\n`);
results.forEach((result, i) => {
  console.log(headings[i] || `Query ${i + 1}`);
  const rows = result.results || [];
  if (!rows.length) console.log('  (no rows)');
  // The onboarding funnel is one row of numbered steps ("01 session", ...): print it as a list.
  else if (rows.length === 1 && Object.keys(rows[0]).every((key) => /^\d\d /.test(key))) console.table(Object.entries(rows[0]).map(([step, browsers]) => ({ step, browsers })));
  else console.table(rows);
  console.log('');
});
