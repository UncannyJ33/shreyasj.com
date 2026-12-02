// Refreshes src/data/activity.json from GitHub through the gh CLI (brief section 4b).
// Run by hand with `npm run activity`; the build only reads the committed file.
import { execFileSync } from 'node:child_process';
import { renameSync, writeFileSync } from 'node:fs';
import { site } from '../src/site.config.ts';

const OUT = new URL('../src/data/activity.json', import.meta.url);
const login = new URL(site.links.github).pathname.split('/').filter(Boolean)[0];
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const QUERY = `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
  totalContributions weeks { contributionDays { date contributionLevel contributionCount } } } } } }`;

function gh(...args) {
  try {
    return execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  } catch (err) {
    throw new Error(`gh ${args[0]} failed: ${err.stderr || err.message}`, { cause: err });
  }
}

function fail(message) {
  console.error(`activity: ${message}`);
  process.exit(1);
}

try {
  // Another account's view drops private contributions, so the signed-in user must be the site owner.
  const me = gh('api', 'user', '--jq', '.login').trim();
  if (me.toLowerCase() !== login.toLowerCase()) fail(`gh is logged in as ${me}, but the site config names ${login}`);

  const response = JSON.parse(gh('api', 'graphql', '-f', `query=${QUERY}`, '-f', `login=${login}`));
  const calendar = response.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) fail(`no contribution calendar for ${login}: ${JSON.stringify(response)}`);

  const days = calendar.weeks.flatMap((week) => week.contributionDays).sort((a, b) => a.date.localeCompare(b.date));
  // GitHub's window runs from the same date last year to today, inclusive of both ends, so 365 to 367 days. 371 is the most a 53-week calendar holds.
  if (days.length < 365 || days.length > 371) fail(`expected 365 to 371 days, got ${days.length}`);
  days.forEach((day, i) => {
    if (i > 0 && Date.parse(day.date) - Date.parse(days[i - 1].date) !== 86_400_000) fail(`gap before ${day.date}`);
    if (!(day.contributionLevel in LEVELS)) fail(`unknown level ${day.contributionLevel} on ${day.date}`);
  });
  const sum = days.reduce((acc, day) => acc + day.contributionCount, 0);
  if (sum !== calendar.totalContributions) fail(`total ${calendar.totalContributions} does not equal the day sum ${sum}`);

  const out = {
    total: calendar.totalContributions,
    from: days[0].date,
    to: days.at(-1).date,
    days: days.map((day) => ({ date: day.date, level: LEVELS[day.contributionLevel], count: day.contributionCount })),
  };
  // Temp file then rename, so a failed run never leaves a truncated file that breaks the build.
  const tmp = new URL('activity.json.tmp', OUT);
  writeFileSync(tmp, JSON.stringify(out) + '\n');
  renameSync(tmp, OUT);
  console.log(`activity: wrote ${days.length} days, ${out.total} contributions, ${out.from} to ${out.to}`);
} catch (err) {
  fail(err.message);
}
