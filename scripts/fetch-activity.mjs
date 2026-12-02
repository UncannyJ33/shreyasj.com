// Refreshes src/data/activity.json from GitHub through the gh CLI (brief section 4b).
// Run by hand with `npm run activity`, or daily in CI by .github/workflows/refresh.yml; the build only reads the committed file.
import { execFileSync } from 'node:child_process';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { site } from '../src/site.config.ts';

const OUT = new URL('../src/data/activity.json', import.meta.url);
const login = new URL(site.links.github).pathname.split('/').filter(Boolean)[0];
// GitHub Actions sets CI=true. A non-owner token's view can drop private contributions, so CI guards against a big drop instead of checking the login.
const CI = Boolean(process.env.CI);
const MIN_RATIO = 0.8;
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
  let committedTotal;
  if (CI) {
    // GITHUB_TOKEN cannot call /user, so skip the owner check. A missing or unreadable committed file throws and fails the run.
    committedTotal = JSON.parse(readFileSync(OUT, 'utf8')).total;
    if (!Number.isInteger(committedTotal) || committedTotal <= 0) fail(`committed total is not a positive integer: ${committedTotal}`);
  } else {
    // Another account's view drops private contributions, so the signed-in user must be the site owner.
    const me = gh('api', 'user', '--jq', '.login').trim();
    if (me.toLowerCase() !== login.toLowerCase()) fail(`gh is logged in as ${me}, but the site config names ${login}`);
  }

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

  // Runs before the write, so a tripped guard leaves the committed file untouched.
  if (CI && calendar.totalContributions < committedTotal * MIN_RATIO) {
    fail(`total ${calendar.totalContributions} is under ${MIN_RATIO * 100}% of the committed ${committedTotal}; the token's view may be missing private contributions`);
  }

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
