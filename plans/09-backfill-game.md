# Plan 09: Backfill, the hero-board mini-game

Branch: `feat/backfill` off `main`. Preview: `https://feat-backfill-shreyasj-com.shreyas-jejurkar.workers.dev`.

Spec: `docs/design/brief.md` section 12, which is the source of truth for rules, states, controls, accessibility and the module boundary. Where the brief is silent or contradicts itself, "Brief gaps and rulings" below decides. Also follow:
- `CLAUDE.md` "Design rules (anti-slop)". Motion is allowed only inside the game the visitor starts.
- American English spelling.
- Originality: only the six rectangle bricks, nothing ever clears, and no borrowed game terms in code, copy, class names, comments or commit messages. Use the brief's words: brick, turn, step, drop, spill, gap, basin.

Scope:
- the game module
- its static hooks in HeroBoard and the home page
- its styles
- tests of the pure game logic
- docs

Out of scope: any change to the idle board art, other pages, analytics.

Order: 0, 1, 2, 3, 4, Finish. Step 1 needs nothing from Step 2 except a file at the module's path (Step 1 adds a stub). Step 3 needs Step 2's test export. Step 4 needs everything.

Tools: Playwright and Lighthouse live in the session scratchpad (`pw` and `lh` folders; reinstall there if they are gone). Neither goes in `package.json`.

## Facts checked in review (do not re-derive)

- The board is 52 by 12 (`BOARD_COLS`, `BOARD_ROWS` in `src/lib/blocks.ts`). `skyline()` caps heights at 8 and `weeklySums()` always returns 52 columns, padding with zeros when `activity.json` has under a year of days. So the brief matches the code.
- Today's heights: `0,0,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,1,1,2,1,1,2,2,3,2,5,4,4,5,4,4,3,3,1,1,5,8,1,1,1`. Full field: median 1, target 3, 88 gap cells. Last 16: median 3.5.
- Cell geometry: pitch 12, cell 10, gap 2. The board `viewBox` is `0 0 622 142`. A brick rect is `x = col * 12`, `y = row * 12`, `width = w * 12 - 2`, `height = h * 12 - 2`. The `units` "not yet" mark is a 5 unit square inset 2.5 in its cell.
- Tailwind scans `src/` only (`source("../")` in `global.css`). `public/` and `tests/` are not scanned. So a utility class that appears only in the module is never generated, and it fails silently.
- The page button is `src/components/Button.astro`. It renders an `<a>` with an inner `<span>` that carries the fill, the shadow and the instant press, all as utilities. There is no `<button>` variant and no semantic button class.
- The loose bricks are six `<rect class="loose-brick">` inside the board SVG. Their scroll effect is a scroll-timeline animation with fill-mode both, so its state depends only on the scroll position. A rect that is taken out and put back shows the correct frame at once. The SVG clips its overflow, so a loose brick can never cover the line under the board.
- `board` is undefined when `activity.json` is missing, and then no SVG is rendered.
- `main` is one commit ahead of the current branch (`feat/home-page`). `tsconfig.json` includes `**/*` with `allowJs`, so the module is in the TypeScript program.
- Workers static assets serve by file extension, ignore the query string, and by default send `Cache-Control: public, max-age=0, must-revalidate`. There is no `public/_headers`. So the `?v=` stamp is a second safeguard, not the only one.

## Brief gaps and rulings

My best calls. The design lead can overrule any of them. Items marked (brief) need a wording fix in section 12, which the design lead makes, not the builder.

1. **Test export against "everything else private" (brief).** Allowed. The module has exactly two exports: `start(button)` and one frozen object, `_test`, that holds the pure functions. The page calls only `start`. The brief's intent, one entry point and no API for the page, still holds. A second file would break "one module", and private functions cannot be tested any other way.
2. **Spawn rows against tall terrain.** No conflict. Terrain never passes height 8, so rows 0 to 3 are empty of terrain. A brick with any cell above the target line is removed at once, and the target is at most 8, so rows 0 to 3 are always free. A spawn can never collide. Step 3 tests this.
3. **Spawn position.** A flat double or triple spawns in row 1. A square spawns in rows 0 and 1.
4. **Non-integer median (brief).** The median of an even count can end in .5 (3.5 for today's last 16). Target = `max(3, round half up(median))`, an integer. Today that is 3 for the full field and 4 for the crop.
5. **Turn pivot (brief).** The turn keeps the brick's top-left cell. Flat to upright grows downward; upright to flat grows to the right. If the cells are not free, try shifting left one cell at a time, up to length minus 1. If nothing fits, the turn does nothing. A brick never extends above row 0.
6. **Landing.** A brick lands on the tick (or the Step key) on which it cannot go down. There is no grace period. In turn-based mode it lands only on Step or Drop.
7. **Spill.** A cell in row `r` is above the target line when `rows - r > target`. A spill brick is removed whole, so the gap cells it covered stay open.
8. **Open to the sky.** A gap cell is open when no occupied cell is above it in its column. The run ends when no gap cell is open, even if a roofed gap could still be reached from the side.
9. **Crop and mode are fixed per run.** `start` and "Play again" read `matchMedia('(max-width: 767.98px)')` once. A resize or rotation in the middle of a run changes nothing; the SVG just scales. The field is `heights.slice(-min(16, cols))`, and the best-score key uses the brief's two names.
10. **Reduced motion can change in the middle of a run.** The fall timer reads the media query's `matches` on every tick, so a change takes effect within one interval. No change listener.
11. **Zero gap cells.** If the field has no gap cell at the start (every column in the crop at or above the target), `start` does not enter the game. It writes "No quiet weeks to fill right now." to the status element and returns. The copy is mine (brief).
12. **Keys on a focused control.** When the key event's target is a `<button>`, Space and Enter belong to the button and are not game keys. Otherwise Space would press Pause and drop the brick at once. Game keys are ignored with Ctrl, Meta or Alt held. Captured keys call `preventDefault` so arrows and Space do not scroll the page.
13. **Game region (brief).** A static `<section aria-label="Backfill game">` around the hero would add a misleading landmark while idle. The static HTML has a plain wrapper `<div>` with a class. The module sets `role="region"`, `aria-label="Backfill game"` and `tabindex="-1"` on it at start and removes them on exit.
14. **The status element.** It is visible while idle, so "The game could not load." can be read. Under `.is-playing` it is visually hidden, because the status line already shows the numbers. The module empties it on exit.
15. **Touch controls.** The module always creates the four buttons. CSS shows them for every pointer type (changed after code review: a mouse-only visitor and a reduced-motion player need them). No touch detection in script.
16. **The "below 480px" layout.** The theme has no 480px breakpoint. Use a wrapping flex row, so the button drops under the line when it does not fit. No new breakpoint.
17. **Build stamp.** `BUILD` is the first 8 hex characters of the SHA-256 of `public/game/backfill.js`, computed in the HeroBoard frontmatter with `node:crypto` and `node:fs` from a cwd-relative path (plan 05 settled that this is safe here). It changes only when the module changes and needs no environment variable. Workers Builds does set `WORKERS_CI_COMMIT_SHA`, but nothing depends on it.
18. **Seed.** ISO year times 100 plus ISO week, computed in UTC so every visitor agrees.

Reported to the design lead, not changed:
- The sequence is fixed, so some weeks cannot reach 100%, and late squares can be forced spills. The brief says the run "can be finished".
- The phone field today has 19 gap cells, about ten bricks.
- The best score compares runs on different terrain, because the data refreshes daily and the sequence weekly.
- Landed bricks are chalk and so are some terrain bricks.

## Step 0: branch and commit the spec

1. `git switch -c feat/backfill main`. The uncommitted doc changes come along. If git refuses, stash, switch, then pop.
2. Commit `docs/design/brief.md`, `docs/design/ideation.md` and this plan, by explicit path. Do not add `plans/08-scheduled-refresh.md`.

## Step 1: static hooks (no game yet)

1. Add `public/game/backfill.js` as a stub that exports a `start` which does nothing, so the hash and the import have a real file.
2. `src/components/Button.astro`: when `href` is absent, render `<button type="button">` with the same classes and inner span, and pass other attributes through. Do not copy the class list anywhere else.
3. `src/components/HeroBoard.astro`, everything inside the existing `board &&` guard, so a build without `activity.json` has no game hooks:
   - Export the heights from `src/lib/activity.ts` on `board`, the same array the stack is tiled from.
   - A wrapper `<div>` (ruling 13) around the blue field and the line under it, with a class, `data-heights` (comma-separated) and `data-total`.
   - Under the field, a wrapping flex row: the existing contributions line and the "Play Backfill" button.
   - Then the empty `role="status"` element and the how-to-play paragraph, with the brief's exact text.
   - The handler: `import('/game/backfill.js?v=BUILD').then(m => m.start(this))`, then a `catch` that calls `console.error` with the error and writes "The game could not load." to the status element. Build the attribute with a template literal.
   - `<noscript><style is:inline>` hides the button by id. Without `is:inline` Astro lifts the style into the site CSS and the button is hidden for everyone.
4. Styles in `global.css`, hand-written and unlayered, since they must beat utilities:
   - The how-to-play paragraph is visually hidden by its own class (the `sr-only` rules) and shown under `.is-playing`.
   - Keep the word "transition" out of every file under `src/`, comments included.
5. Verify:
   - The build passes.
   - Built `index.html` has no `<script>` element besides the analytics beacon, has the `<noscript>` with its style inside it, and the built CSS file does not contain the button-hiding rule.
   - `data-heights` has 52 values, each 0 to 8, and 52 times 12 minus 2 equals the `viewBox` width.
   - With JS on, the button is visible and takes a real Playwright click at scroll 0 and after scrolling 40vh (nothing in the hero's scroll effect covers it). The click requests `/game/backfill.js?v=` once with a JavaScript MIME type. Before the click, no such request.
   - With the module route blocked, the click shows "The game could not load."
   - With JS disabled (Playwright `javaScriptEnabled: false`), the button is not visible.
   - Lighthouse on `/` is still 100 in all four categories on mobile and desktop.

## Step 2: the module `public/game/backfill.js`

1. One hand-written ES module with `// @ts-check` and JSDoc, no dependencies. Exports per ruling 1. Nothing at the top level may touch `document`, `window`, `localStorage` or `matchMedia`, so Node can import the file for tests.
2. Implement brief 12 with the rulings above:
   - the seeded weekly sequence and weights
   - spawn, move, turn, step and drop
   - landing, spill and roofed-gap rules
   - the end conditions and the speed curve
   - reduced-motion turn-based mode
   - the 16-week crop under 768px
   - every state and its controls
   - tap-a-column to move (from the click's `clientX` and the SVG's bounding box)
   - live-region announcements
   - `localStorage` best score, wrapped in try/catch with a `console.warn`
3. Restore by construction, not by rewriting:
   - Never change the original SVG. At start, clone it, drop the `.loose-brick` rects from the clone, set the cropped `viewBox` on the clone if needed, and swap the clone in with `replaceWith`. On exit, swap the original node back.
   - Everything else the module adds (status readout, controls) lives in one node that it removes on exit. The idle line and the Play button are hidden by `.is-playing` CSS, not edited.
   - On exit: remove `.is-playing` and the three attributes from ruling 13, empty the status element, then focus the Play button.
4. Controls: make each one by cloning the Play button, then remove its `onclick`, `id` and `aria-describedby` and set the label. This is the only way the module gets the button style (see "Facts").
5. Colors: every rect or path the module creates gets a hand-written class defined in `global.css` under `.is-playing`, with an explicit `fill` from an existing token. Draw the gap markers as one `<path>`.
6. Listeners and timer:
   - Register every listener with one `AbortController` signal and abort it on exit, so Play, Quit, Play leaves nothing behind.
   - Pause on `focusout` when the new focus target is outside the region, and on `visibilitychange` when the document is hidden.
   - Use a `setTimeout` chain, not an interval, since the delay changes. Pause and exit clear it.
   - `start` returns at once if the wrapper already has `.is-playing` (double click before the import resolves).
7. Game styles go in `global.css` under `.is-playing`, using existing tokens only. No new type sizes or colors, no animated hovers. Add `touch-action: manipulation` to the board and the controls so fast taps do not zoom.
8. Size: `gzip -c public/game/backfill.js | wc -c` must be under 10,240 bytes. The hard ceiling is 15,360.

## Step 3: tests

1. Add `tests/backfill.test.mjs` using `node:test`, with no new dependencies. npm script: `"test": "tsc --noEmit --allowJs --checkJs --strict --target es2022 --module esnext --lib es2022,dom public/game/backfill.js && node --test tests/backfill.test.mjs"`. The `tsc` call is what enforces `// @ts-check`; do not rely on `astro check` for a `.js` file. Name the test file, since a directory argument to `node --test` is not portable across Node versions.
2. Cover:
   - same seed gives the same sequence; the seed for 2026-12-31 and 2027-01-03 is 202653, and for 2027-01-04 it is 202701
   - weights roughly respected over 10,000 draws
   - turning only into free cells, with the left shift, and never above row 0
   - landing on terrain and on bricks
   - a spill above the target line, and a brick on a wall column is a spill
   - a roofed gap counting as unfilled
   - the end at three spills
   - the end when no gap is open to the sky
   - the target: median with a minimum of 3; a 3.5 median gives 4; today's heights give 3 with 88 gaps
   - an all-zero field and a field shorter than 16 columns
   - a field with zero gap cells reports a total of 0 and no division by zero
   - after any landing, rows 0 to 3 are free (ruling 2)
3. `npm test` passes.

## Step 4: browser verification

Use Playwright against `npx astro preview`, with screenshots in the session scratchpad under `v4shots/p09/`. Do every check below for real:

1. Desktop 1280, dark and light:
   - Record the wrapper's `outerHTML` before Play.
   - Click Play, focus moves into the game region.
   - Play several moves with the keyboard; a brick lands.
   - Force a spill.
   - P pauses and resumes.
   - With focus on the Pause button, Space pauses and does not drop the brick.
   - Every rect and path in the game SVG has a computed fill that is not `rgb(0, 0, 0)`.
   - Escape quits: the wrapper's `outerHTML` equals the recorded string, and focus is on the Play button. Repeat after scrolling 40vh during the run.
   - Play, Quit, Play again: one keypress moves the brick one cell (no doubled listeners).
   - No console errors.
2. Mobile 375, touch enabled, in Chromium and WebKit:
   - The 16-week crop.
   - The four touch buttons are at least 44px tall.
   - Tapping a touch button moves the brick and does not pause the game. WebKit does not focus a clicked button, so this is the check for the focus rule.
   - Tapping a column moves the brick.
   - No horizontal scroll.
   - Resize to 1024 during the run: the run goes on with 16 columns and no errors.
3. `reducedMotion: 'reduce'`: no brick moves without input for 3 seconds. Then switch the emulation to `no-preference` during the run: the brick starts to fall.
4. Tab moves out of the game normally, and the game pauses. Opening a second tab and coming back leaves it paused.
5. Look at the screenshots.

## Finish

- Update `CLAUDE.md`: the script rule now also allows the game's inline Play handler and its module loaded on click. Also document `npm test`.
- Run `/simplify`, then `/code-review --fix`. Then build, test, commit per step, and push `feat/backfill`.
- Confirm the Workers Builds check run for the pushed head succeeds. Curl the preview `/` and `/game/backfill.js` for 200 and `text/javascript` (or `application/javascript`).
- Report the brief items marked (brief) and the "reported, not changed" list to the design lead.
- Do not merge to `main`; SJ tries it on the preview first.

## Review notes (Fable)

Reviewed 2026-12-02 against the uncommitted brief diff, `src/components/HeroBoard.astro`, `src/lib/blocks.ts`, `src/lib/activity.ts`, `src/data/activity.json`, `global.css`, `Button.astro` and the config files. No source file was touched and no build was run. The Workers facts (extension-based MIME, default cache header, `WORKERS_CI_COMMIT_SHA`) are from Cloudflare's documentation as I know it, not from a live check; Step 1 and Finish verify the two that matter.

Dependencies and ordering
- Grid: confirmed 52 by 12, heights 0 to 8, six loose bricks, scroll-timeline effect. Replaced the "confirm and report" item with the checked facts and a built-output assertion.
- Restoration: the draft's "keep the markup and restore it" would re-parse the SVG. Changed to swapping a clone in and the untouched original back, with all additions in one removable node. The scroll effect depends only on scroll position, so it resumes correctly.
- `<noscript><style>`: Astro lifts a plain `<style>` out of the component, which would hide the button for everyone. Added `is:inline` and a built-output check.
- Button style: the page button is an `<a>` built from utilities, and Tailwind does not scan `public/`. Classes written in the module would be dropped silently. Added a `<button>` mode to `Button.astro`, and the module clones the Play button for its controls.
- Module-made SVG shapes get explicit fill classes and a check against black fills.
- Inline `onclick` with `import()`: Astro passes the attribute through and copies `public/` as is. Kept, with a request-level check. Added a stub module to Step 1 so the step can be verified alone.
- Build stamp: replaced "timestamp or git SHA from an env var" with a content hash of the module (ruling 17). No dependency on Workers Builds variables.
- Test export: ruled in (ruling 1). Added the no-top-level-DOM rule so Node can import the file.
- `// @ts-check` was enforced by nothing. Added a `tsc` call to `npm test`.
- `node --test tests/`: changed to the explicit file.
- Step 0: added the branch command, and the exclusion of the untracked plan 08.

Fidelity to the brief
- Added "Brief gaps and rulings", 18 items. The main ones: spawn rows are always free (no conflict, with the reason), median rounding, turn pivot, spill and open-sky definitions, crop fixed per run, the region as a module-set role, and the status element's visibility.
- Listed four design concerns for the design lead without changing behavior.

Edge cases added
- Short or all-zero activity data, missing `activity.json`, and a field with zero gap cells.
- Space or Enter on a focused control, modifier keys, page scroll on arrows.
- Resize across 768px and a reduced-motion change during a run.
- Tab switch (`visibilitychange`), listener cleanup across Play and Quit cycles, double click on Play.
- WebKit not focusing clicked buttons, and double-tap zoom on touch controls.
- A click on the Play button after the hero's scroll effect has run.
- The ISO week at the year boundary (2026 has 53 weeks).

Scope
- Cut: the env-var stamp and its fallback, touch detection in script, a 480px breakpoint, a media-query change listener.
- Not cut: `data-total`. The module does not need it under the swap approach, but the brief names it and it costs nothing.
