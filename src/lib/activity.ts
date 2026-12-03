import { z } from 'astro/zod';
import { BOARD_ROWS, looseBricks, rectFilled, skyline, tile, weeklySums } from './blocks';

// The activity data and the skyline built from it, shared by the hero board and the Open Graph image so the two never
// show different skylines. import.meta.glob (not a plain import) so a fresh clone without src/data/activity.json still
// builds. Absent file: a warning is logged and this exports undefined, so the board renders without bricks. Present but
// malformed: the zod parse fails the build.
const files = import.meta.glob('../data/activity.json', { eager: true });
const raw = Object.values(files)[0] as { default: unknown } | undefined;

const activitySchema = z.object({
  total: z.number().int().nonnegative(),
  from: z.iso.date(),
  to: z.iso.date(),
  days: z.array(z.object({ date: z.iso.date(), level: z.number().int().min(0).max(4), count: z.number().int().nonnegative() })).min(1),
});

if (!raw) console.warn('[activity] src/data/activity.json is missing, so the hero board renders without bricks. Run `npm run activity`.');
const activity = raw && activitySchema.parse(raw.default);

const DAY = 86_400_000;
const STALE_DAYS = 30;
if (activity && Date.now() - Date.parse(activity.to) > STALE_DAYS * DAY) {
  console.warn(`[activity] activity.json ends ${activity.to}, over ${STALE_DAYS} days old. Run \`npm run activity\`.`);
}

export const board = activity && (() => {
  const heights = skyline(weeklySums(activity.days.map((d) => d.count)));
  return {
    total: activity.total.toLocaleString('en-US'),
    heights,
    stack: tile(rectFilled(heights, BOARD_ROWS), 1),
    // Landing order runs left to right, which is also the order of the staggered scroll ranges.
    loose: looseBricks(heights, 7).sort((a, b) => a.col - b.col),
  };
})();
