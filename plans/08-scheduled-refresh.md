# Plan 08: scheduled refresh (Substack posts and activity grid)

Branch: `feat/scheduled-refresh` off `main`. `main` is production now, so merging this deploys it.

Goal:
- SJ's requirement is "every post automatically", so new Substack posts appear on the site without anyone pushing.
- The GitHub activity grid (`src/data/activity.json`) stays current.

Today both only change on a manual push.

Constraints:
- The site stays static.
- Workers Builds rebuilds on any push to `main`.
- No secrets in the repo.
- Any secret SJ adds goes into GitHub repo secrets, entered by him. Never ask him to paste one in chat.
- `scripts/fetch-activity.mjs` refuses to run unless `gh` is signed in as the site owner, because another viewer's calendar may drop private contributions.

## Step 0: recon (done in review, 2026-12-02; don't redo)

- Anonymous public calendar (`https://github.com/users/UncannyJ33/contributions`): **4,913**. Owner-authenticated GraphQL `totalContributions`: **4,913**. Equal.
- About 4,305 of those are in 15 private repos, so "Include private contributions on my profile" is on and private work is **about 88%** of the total.
- `gh api user` fails with a `GITHUB_TOKEN`: `/user` accepts only OAuth and classic PAT tokens. The GraphQL calendar query itself works with that token (Platane/snk runs it with the default token).
- **Still open:** does a non-owner GraphQL token see the private counts in `contributionCalendar` the way the web page does? GitHub's docs imply it (`restrictedContributionsCount` counts "contributions the viewer cannot access", and only when the user shares them) but never say so. The HTML comparison can't settle this, because it measures the web view, not the API view.
- `main` has no branch protection and no rulesets. The repo's default workflow permission is read, so the workflow must request `contents: write`.

Decision: one CI mode that works with either token (Step 1), fed by `secrets.ACTIVITY_TOKEN || github.token`. The first run after merge settles the open question. If the guard trips near 12% of the owner total, SJ adds the token (last section). No code change either way.

## Step 1: activity script CI mode

In `scripts/fetch-activity.mjs`:

1. Keep the owner check for local runs.
2. When `process.env.CI` is set (GitHub Actions sets `CI=true`):
   - Skip the owner check, because `GITHUB_TOKEN` can't call `/user`.
   - Read the committed `src/data/activity.json`. Fail if it is missing.
   - Fail if the new total is under 80% of the committed total. Run this check before the temp file is written, so a failed run leaves the file untouched.
3. Keep all existing validation and the temp-file rename.

Why 80% survives the sliding window:
- The biggest single day is 4% of the total and the biggest week is 13%. A daily slide, or even a week of missed runs, can't drop 20%.
- A view missing private counts drops to about 12%.
- A real large drop also trips it, for example a deleted private repo or the profile setting turned off. The fix is a local owner run, committed, which resets the baseline.

## Step 2: workflow `.github/workflows/refresh.yml`

1. Triggers and job settings:
   - `schedule: "23 11 * * *"`. GitHub delays scheduled runs at the top of the hour and sometimes drops them, so the minute is off the hour.
   - `workflow_dispatch`.
   - `permissions: contents: write`.
   - `concurrency: { group: refresh, cancel-in-progress: false }`.
   - Job `if: github.repository == 'UncannyJ33/shreyasj.com'`, so a fork that enables Actions never runs it.
2. Steps:
   1. `actions/checkout` of `main`.
   2. `actions/setup-node` with `node-version-file: package.json`.
      - It reads `engines.node` (`>=22.23.4`). Type stripping has been on by default since 22.18, so the script's `site.config.ts` import works.
      - **No `npm ci`.** The script uses only Node built-ins and `site.config.ts`, which imports nothing.
   3. `npm run activity` with `GH_TOKEN: ${{ secrets.ACTIVITY_TOKEN || github.token }}`. Add a comment saying the secret exists only if the first run showed the default token's view is incomplete.
   4. Commit and push, with `if: ${{ !cancelled() }}` so the step also runs when step 3 failed. The job still fails and SJ is notified, but posts still rebuild.
      - Commit as `github-actions[bot]` (`41898282+github-actions[bot]@users.noreply.github.com`): `git add src/data/activity.json`, then `git commit --allow-empty -m "Daily refresh"`.
      - `git pull --rebase origin main`, then `git push`. A rebase conflict means someone else pushed `activity.json` in the same minute, and the step fails loudly.
3. Every run pushes exactly one commit.
   - `activity.json` changes almost every day anyway: `from`, `to` and the weekly sums shift with the window. The empty commit only covers same-day reruns and failed activity runs.
   - The push triggers Workers Builds, which re-reads the Substack feed, so new posts appear within a day. The workflow needs no feed check.

## Step 3: docs

`CLAUDE.md`, "Activity grid data" paragraph:
- It refreshes daily via `.github/workflows/refresh.yml`, which also rebuilds the site, so new Substack posts appear within a day.
- `npm run activity` still works by hand, as the owner. If the run fails on the 80% guard after a real drop, run it locally and commit the result to reset the baseline.
- The bot commits to `main` daily, so pull before pushing to `main`.

## Verify

- `npm run build` passes.
- `actionlint`, if available via npx or brew, or at least a YAML parse.
- Locally, `CI=1 npm run activity` succeeds (owner token, guard passes). Revert the data change.
- Test the guard locally:
  - Raise `total` in `src/data/activity.json` tenfold.
  - Run `CI=1 npm run activity` and expect exit 1, with the file unchanged apart from your edit.
  - Revert.
- After merge, the builder runs `gh workflow run refresh.yml` on `main` and watches it with `gh run watch`:
  - Compare the run's logged total with a local owner query. If they are within a few, it works. If the guard tripped near 12%, give SJ the token steps below, then rerun.
  - Check that the bot commit started a Workers Builds deploy. Cloudflare's docs say every push to the production branch builds and document no bot filter, but they don't confirm `GITHUB_TOKEN` pushes specifically.
  - If no build starts, stop and report. The fallback is a Workers Builds deploy hook URL, saved by SJ as a repo secret and POSTed after the push.
- Next day, `gh run list --workflow refresh.yml` shows the scheduled run.

## Operational notes

- **Failures:**
  - Workflow failures email the account that last changed the workflow's cron line. That is SJ's account, since every commit here is made as him.
  - Workers Builds has no dashboard alert for failed builds. It has only Event Subscriptions with a consumer Worker, which is out of scope. A failed build leaves the last good deploy live.
- **60-day rule:** GitHub disables schedules in public repos after 60 days without activity. The docs don't say whether bot commits count, but SJ's own pushes do. If the schedule is ever disabled, re-enable it in the Actions tab.
- **Races:** local `main` falls one commit behind every day. Any push to `main`, including auto-sync or autocommit tooling, must pull first or it is rejected.
- **Token expiry:** if `ACTIVITY_TOKEN` is used, it expires in a year. The activity step then fails loudly, and posts still rebuild.

## SJ step (only if the first run's guard trips)

Give SJ exact steps:
1. GitHub, Settings, Developer settings, Fine-grained tokens, Generate new token.
   - Name it "shreyasj.com activity". Expiry 1 year. Resource owner: him. Repository access: "Public repositories". No extra permissions.
2. Repo `UncannyJ33/shreyasj.com`, Settings, Secrets and variables, Actions, New repository secret.
   - Name `ACTIVITY_TOKEN`, paste the token there (not in chat).
3. Tell us when that's done. The rerun's guard confirms the token sees the full total.

## Review notes (Opus)

1. **Step 0 run and recorded.** Public and owner totals are equal (4,913), and about 88% of the total is private. Step 0 as written could not decide the path: it compared the web view, but the CI token uses the API view. Docs don't confirm the non-owner API view includes private counts.
2. **Paths A and B merged into one CI mode** (guard instead of owner check, `ACTIVITY_TOKEN || github.token`). Path B's in-CI owner check added nothing the guard doesn't catch. Now the first run decides, and switching paths is just SJ adding a secret, with no second code change.
3. **Feed check and production-HTML comparison cut.** `activity.json` changes nearly every day (`from`, `to` and weekly sums shift), so that branch almost never ran. It also brought fragile URL matching (trailing slashes, encoding, `&amp;`, canonical vs feed links) and possible Substack challenge pages on runner IPs. A daily commit plus Workers Builds re-reading the feed meets "every post automatically".
4. **Commit step runs even when the activity step fails** (`!cancelled()`, empty commit allowed). Posts no longer depend on the activity token. The job still fails loudly, so no error is swallowed.
5. **Deploy hook rejected as the primary trigger.** Activity data still has to be committed daily, so a hook would only replace the rare empty commit and would cost SJ a secret. It is kept as the documented fallback if `GITHUB_TOKEN` pushes don't trigger Workers Builds.
6. **80% guard kept, rationale added.** Max day is 4% and max week 13% of the total. The real failure mode is a drop to about 12%. The committed file is now required in CI, and the guard runs before the write.
7. **Push race handled:** `git pull --rebase` before push, with a loud failure on conflict. Docs tell everyone to pull before pushing to `main`.
8. **Cron moved off the hour (`23 11`)**, added a fork guard, dropped `npm ci` (the script needs no packages), and confirmed engines `>=22.23.4` covers type stripping (default since 22.18). `setup-node` reads `engines.node`.
9. **"Confirm from docs that bot pushes trigger Workers Builds" became a first-run check.** Docs say every push builds but never address `GITHUB_TOKEN` pushes.
10. **Operational notes added:** who gets failure emails, no Workers Builds alerting, the 60-day rule (bot commits not documented as activity), daily pull-before-push, token expiry.
