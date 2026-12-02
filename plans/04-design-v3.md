# Plan 04: Implement design brief v3

SJ called v2 "a better starting point" but still too plain. He wants more art and more color, and wants it to pop. `docs/design/brief.md` v3 is the spec and wins on every visual detail. This plan orders the work and adds checks.

Hard rules: `CLAUDE.md` "Design rules (anti-slop)", with these relaxations SJ granted on 2026-12-01:
- Scroll-driven CSS effects are allowed behind guards.
- Square blocks are fine; he wants more art.
- "2 colors, 3 shades" is relaxed in favor of a deliberate multi-hue palette.

Branch `feat/home-page`. Push it for the preview at https://feat-home-page-shreyasj-com.shreyas-jejurkar.workers.dev. Never push or merge to `main`.

Tools: `$SP` below is `/private/tmp/claude-501/-Volumes-Dock-Storage-Projects-portfolio-website/647d752d-0587-461e-af97-4d03dae4cac1/scratchpad`. Playwright is at `$SP/pw` (Chrome channel only) and Lighthouse at `$SP/lh`. Plan 03's check scripts are there too (`offsys.mjs`, `extcheck.mjs`, `csscheck.cjs`): update and reuse them rather than writing new ones.

## Precondition

Plans 01 to 03 are committed on `feat/home-page`.
→ verify: `git status --short src/ public/ scripts/` is empty. If `src/content` shows changes, a content agent may be working: stop and report. Never stage its files.

## Non-negotiable: original art, not Tetris

All bricks are axis-aligned rectangles only: 1x1, 1x2, 2x1, 2x2, 1x3, 3x1. That means no L, J, S, Z or T shapes and no four-in-a-row piece. The panel element is a brick meter, not a playfield. If the brief still mentions tetrominoes or a "well" anywhere, this section wins. List each such conflict in your report. (At review time brief v3 has none: it was revised to rectangle bricks and a brick meter, and its one use of "pieces" in section 0 means these bricks. This plan uses the brief's words, bricks and brick meter.)

## Out of scope

- The game itself, About and Resume content, SEO, OG images and analytics.
- Project copy edits. Kalshi stays research-only, unchanged.

## Steps

1. **`CLAUDE.md`.** Record the color relaxation (multi-hue palette per brief v3), that square blocks are allowed and wanted, and the rectangle-only rule above. Update the schema line for `plate` (`kind: bars | units`, brief section 5 "Block chart"). Also update the Standards line "External links open in a new tab, with a visible arrow…": v3 drops the arrow and keeps the hidden text.
   → verify: the diff touches only those lines.

2. **Tokens** (`src/styles/global.css`):
   - The v3 palette with exact hex values from brief section 1. `bg`, `field`, `ink`, `muted` and `link` flip: dark on `:root`, light under `@media (prefers-color-scheme: light)`, as today. `midnight`, `chalk`, `ultramarine`, `blue`, `rose`, `amber` and `mint` are the same in both. Add a `board` token that is `field` in dark and `midnight` in light (section 1, "Board background").
   - The v3 type scale (section 2), including line heights and the `-0.01em` and `-0.03em` tracking (`--text-*--letter-spacing`).
   - The section 3 spacing scale already equals today's tokens; leave it.
   - Keep the plan 01 whitelist approach so off-system utilities emit nothing.
   - Keep the v2 tokens (`tint`, `accent`, `accent-strong`, `--radius-ui`) for now. Every component, the focus rule, `.link` and `.prose` still use them until steps 8 and 9 rebuild them, so removing them here would leave half-styled pages and a verify that cannot pass. Step 9 removes them.
   → verify: `$SP/offsys.mjs` still finds no off-system utilities. A throwaway element using `bg-rose`, `text-chalk` and `bg-board` gets those colors in both schemes. The build passes.

3. **Topic hue map** in `src/site.config.ts`, per brief section 5 "Topic hue". Add a typed helper that returns the hue for an entry's topic and falls back to blue when there is none, as the brief says.
   - Type the map with `satisfies Record<(typeof topics)[number], …>`, so a new topic without a hue fails `astro check`.
   - Tailwind only generates classes it finds as whole strings. The map holds complete class names per use (for example `bg-rose` and `fill-rose`), never a bare `rose` that a component splices into `` `bg-${hue}` ``.
   → verify: every one of the 11 entries resolves to a hue, an unknown topic is already rejected by the schema enum, and the built CSS contains every class the map lists.

4. **Tiling engine `src/lib/blocks.ts`** (brief section 4, rectangle-only bricks). Extend the existing file; keep `chartCells` and `cellsPath`.
   - It is a pure, deterministic function with a mulberry32 seeded PRNG.
   - It follows the brief's greedy exactly. Scan from the bottom row, left to right. Everything below and to the left of the current cell is already covered, so the current cell is always the brick's bottom-left cell, and bricks grow up and right. Try sizes largest area first, equal areas in seeded order. 1x1 always fits, so an exact cover always exists.
   - Hue: the hue least used among already-placed bricks that share an edge. Break ties with the PRNG, not the lowest index, which would bias the art to blue. Accept an optional hue list: the meter and the mobile strip sit on ultramarine and use rose, amber and mint only, the three hues brief section 1 rates on ultramarine.
   - Rendering: draw each brick as one rectangle over its cells and the gaps inside it (`w * 12 - 2` by `h * 12 - 2` units), so gaps fall only between bricks. Without this, the single-color slab strip (section 5) would show no tiling at all, just a plain grid. The monogram is not tiled; it stays cell by cell.
   - Export the `--drop` helper. For a loose brick whose bottom row is `b` (row 0 at the top) over columns `c` to `c + w - 1`: `drop = min over those columns of (12 - height(col)) - 1 - b`. Place the six loose bricks on disjoint column spans, so none lands on or passes through another, and re-roll a placement whose drop would be 0.
   - Coordinator override of strict largest-first: a fully filled region would tile as a dull regular grid of 2x2 bricks. Instead, at each uncovered cell shuffle the six rectangles with the seeded PRNG using weights (2x2: 3, 1x3 and 3x1: 3 each, 1x2 and 2x1: 2 each, 1x1: 1) and take the first that fits; 1x1 always fits, so exact cover is guaranteed. The same seed still gives identical output. Include screenshots of the meter and the slab strip in the report so the variety can be judged. If the panel meter gets fewer than 3 visible rows at 1280x720, tighten the panel's vertical spacing (within the spacing scale) before accepting it.
   → verify: a node test script tiles 50 random grids, the real activity skyline and the 6x9 meter. It asserts that every filled cell is covered exactly once, no empty cell is covered, every brick is one of the six allowed rectangles, and the same seed gives identical output. It reports how many touching pairs share a hue. The drop helper returns hand-computed values on a small skyline. The six loose bricks have disjoint columns, every drop is at least 1, and they include a 2x2, a 3x1 and all four hues.

5. **Activity counts.** `src/data/activity.json` holds only a 0 to 4 `level` per day, with no counts (plan 03 dropped them). The brief's weekly sums cannot come from it.
   - Extend `scripts/fetch-activity.mjs` to also write `count` (`contributionCount`) per day. Keep `level`, so `ActivityGrid` keeps building until step 9 removes it.
   - Run `npm run activity`.
   → verify: as in plan 03 step 6. There are 365 to 371 days, `from` and `to` match the first and last dates, the `count` values sum to `total`, and `total` matches the public figure at `https://github.com/users/UncannyJ33/contributions` before you commit. If `gh` is not logged in as the site owner, don't block: build the board from weekly sums of `level` as a stand-in, say so in a code comment, and put the refresh under "Anything needing SJ".

6. **Art components**, all build-time SVG with zero JS:
   - **`HeroBoard.astro` (4a):**
     - Move `ActivityGrid`'s loading into it: `import.meta.glob`, the zod schema (now with `count`), and the absent-file and stale warnings. With the file absent, the board block still renders the statement, with no SVG and no activity line.
     - Put the weekly sums in a pure function in `src/lib/blocks.ts`, so node can test them. Use 52 columns of seven days each: column 51 ends on `to`, and each earlier column is the seven days before. The oldest one to three days of the snapshot fall off the board. Sunday-start weeks would make the current partial week a false dip at the right edge. The activity line and the aria-label use `activity.total`, GitHub's own figure.
     - Layout: a block with the `board` background and padding 2.5rem (1.5rem under 768px). The statement (`site.role`, display, chalk) sits at the top left in normal flow. Under it is the SVG (52x12, viewBox `0 0 622 142`) at `width: 100%`. Nothing is positioned over the bricks, so no text ever sits on a hue.
     - The six loose bricks are separate elements placed with `x` and `y` (or path coordinates), never a `transform` attribute, which step 10's CSS transform would replace. Each one carries `style="--drop:N; --i:K"`, where K is its landing order, 0 to 5.
     - h1: brief v3 doesn't say. Keep plan 03's rule: the home h1 is the panel name, and the statement is a `<p>`.
     - The board SVG has `role="img"` and the brief's aria-label. The "[total] contributions in the last year" line sits under it.
   - **`BrickMeter.astro` (4b):** this is the panel element, replacing `ProgressBlocks`. It is 6x9 bricks, tiled with seed 2, plus the two-row strip that replaces it below 1024px. The strip scales to the header width through its viewBox, or is cut with `overflow: clip`. A fixed pixel width would cause horizontal scroll at 375.
   - **`Monogram.astro` (4c):**
     - Its cells come from a pure function in `src/lib/`.
     - Favicon: a static endpoint `src/pages/favicon.svg.ts` returns the same cells on a square midnight canvas, so `BaseLayout`'s existing `<link rel="icon">` keeps working.
     - Delete `public/favicon.svg`, which would collide with the route, and `public/favicon.ico`, which is Astro's default icon and is linked nowhere.
     - Look at it at 16 and 32px. If the gaps blur at 16, draw the favicon without gaps.
   - **The 404 brick:** a small board tiled by the engine, with one gap and one rectangle brick that does not fit it.
   - Every one is `aria-hidden` except the hero board.
   → verify:
     - The components render in a temporary page, `src/pages/fixture-art.astro`, at 375 and 1280. Don't prefix it with `_`, because Astro skips those. Delete it at the end of the step.
     - The node test checks all 52 board heights against an independent computation from `activity.json` using the brief's formula.
     - With `activity.json` moved aside, the build passes and warns, and the fixture shows the statement without the board. Restore the file.
     - `dist/favicon.svg` is the monogram.

7. **Block chart update.** Add `plate.kind: 'bars' | 'units'` to the schema and to `BlockChart`, following brief section 5 "Block chart".
   - Schema: `kind` is required. For `units`, `values` is exactly two non-negative integers, `[filled, total]`, with `total` at least 1, `filled` at most `total`, and no `highlight`. The existing rules (not all zero, at most 8 values for an experiment, highlight on a non-zero value) apply to `bars`.
   - Put the `units` geometry in a pure function next to `chartCells`.
     - Draw one cell per unit, filling rows left to right from the bottom.
     - Caps: 24x8 (192 cells) on card and band, and 8x8 (64) on the square experiment tile.
     - Above the cap, draw the cap and scale `filled` to it. Keep at least 1 filled when `filled > 0`, and at most cap - 1 when `filled < total`.
     - The aria-label keeps the real numbers.
   - Charts draw in midnight on the topic-hue tile.
   - There is no caption on card tiles, but the caption stays in the `aria-label`.
   - The caption is visible on the project page band.
   - Hover: the brief switches a tile's blocks to ultramarine. For `units` that erases the filled and unfilled difference, so swap the two fills instead, and report it.
   - Set `kind` on all 11 entries in this step, since a required `kind` fails `astro check` until every entry has one. Before you edit `src/content`, `git status --short src/content` must be empty.
   - Choose `units` only where the brief's rule says so, and list the choices.
     - Today only research-claim-checker's plate (93 sources, 56 kept) is a single n-of-m fact. Converting it reorders `values` to `[56, 93]` and drops `highlight`.
     - The caption is not edited, because copy is out of scope. If it no longer reads right as units, keep `bars` and list it.
   → verify:
     - `astro check` passes.
     - A node test covers bars with negative values, and units at totals 7, 64, 192 and 296 on every variant.
     - Temporary fixture entries each fail the build with a clear message: units `[5, 3]`, units with three values, and units with a highlight. Delete them afterwards.

8. **Components** (brief section 5):
   - Panel (ultramarine, monogram, nav current-state cell, chalk button, socials, brick meter; fits 1280x720 with the meter giving up rows first).
     - The v2 panel measured 626px of 720 on inner pages. The monogram adds about 82px, so at 1280x720 the meter gets under two rows on inner pages and about four on home. That is the brief's rule.
     - Wrap the meter in an element with `min-height: 0`, and anchor its SVG to the bottom, so rows go from the top.
     - Report the visible rows per page at 720.
   - Outside links (no arrow glyph; keep `target`, `rel` and hidden text).
   - Focus outline: `--link` on the page, chalk on the panel, and midnight on any hue surface. Cards are fine, since a card's outline sits on the page around the whole `<a>`. The band and the amber slab need midnight, because `--link` on amber is about 1.5:1. This replaces `.on-accent`.
   - Button variants.
   - Project card (topic tile).
   - Experiment card.
   - Writing row.
   - Section header.
   - Closing slab (amber, with the tiled strip, which scales or clips like the header strip).
   - Footer.
   - Project page header band. Brief v3 doesn't place the GitHub and demo links. Keep them in the band under the summary, in midnight, rather than dropping content.
   - Figure mats with `invert`.
   - The skip link in `BaseLayout` (it uses the accent fill and `rounded-ui` today).
   Modify the existing components, and delete any that become unused (`ProgressBlocks` here, `ActivityGrid` in step 9).
   → verify: every page has one `<h1>` and one `<main>`, and every card has a tile in its topic hue. `$SP/extcheck.mjs`, updated to drop the arrow requirement, finds `target`, `rel` and the hidden text on every off-site link, and no page contains U+2197.

9. **Pages** (brief section 7): home in the brief's order (`HeroBoard` replaces the statement and `ActivityGrid`), `/projects`, `/projects/[slug]`, `/writing`, `/about`, `/resume`, and `/404` with the brick.
   - Keep the `/projects` jump links. Brief v3 doesn't mention them, and `CLAUDE.md` lists them.
   - Give display text `hyphens: auto` (the page is `lang="en"`). At 375, "Adversarially" at 3rem is wider than the column, and `overflow-wrap` alone breaks it with no hyphen.
   - Then remove what nothing uses any more: the `tint`, `accent` and `accent-strong` tokens, `--radius-ui`, `.on-accent`, and `ActivityGrid`.
   → verify:
     - Internal links crawl clean, and no page scrolls horizontally at 375.
     - There are no em dashes in `src/` or `dist/`.
     - `grep -rnE "tint|accent|rounded-ui|ProgressBlocks|ActivityGrid" src/ --exclude-dir=content` finds nothing.
     - Home sections follow the brief's order.

10. **Scroll moments** (brief section 6, exactly two: bricks land, meter builds). Use CSS only.
    - Use plan 03's nested guards, with the brief's `@supports (animation-timeline: scroll())`, since neither moment uses `view()` any more.
    - Use plan 03's longhands: `1ms` duration, fill `both`, `scroll(root)`.
    - Animate only `transform` and `clip-path`.
    - Remove v2's `plate-rise`, `statement-shrink` and `progress-reveal` with their classes. The brief says nothing else moves.
    - Bricks land:
      - Keyframes go to `translateY(calc(var(--drop) * 12px))`, with `animation-timing-function: steps(var(--drop), end)`.
      - Checked in Chrome during review: `steps(var(--drop))` computes to `steps(3)`, and px in a CSS transform on an SVG child are user units, so they scale with the viewBox. Lightning CSS 1.33.0 keeps both as written.
      - Brick `--i` runs from `calc(var(--i) * 6vh)` to `calc(30vh + var(--i) * 6vh)` (also checked), so all six land by the brief's 60vh. The brief's "0 to 30vh, 10 to 40vh" example would end at 80vh.
    - Meter builds (1024px and up):
      - The brief says two rows show at the top of the page and all nine at the end, but `steps(9)` from zero would start at zero rows. Keyframes go from `inset(77.78% 0 0 0)` (2 of 9 rows) to `inset(0)`, with `steps(7, end)`.
      - Static state, outside the guards: `clip-path: inset(66.67% 0 0 0)`, the brief's "bottom three rows visible".
    → verify:
      - `$SP/csscheck.cjs` shows every `animation-*` declaration and `@keyframes` inside the guards, and `steps(var(--drop)`, `scroll(root)` and both ranges survive as written.
      - Playwright, plan 03's method (viewport shots, two `requestAnimationFrame`s after each scroll, no `fullPage`):
        - At three scroll positions, each loose brick's `translateY` is a multiple of 12, and it reaches `--drop * 12` by 60vh.
        - The meter's top inset is a multiple of 1/9, and it is `inset(0px)` at the bottom of home.
        - At 1280x720 and 375x812, report whether each brick is still in the viewport when it lands. If not, shorten the ranges and report that.
      - `reducedMotion: 'reduce'`: `document.getAnimations().length` is 0, bricks compute to `transform: none`, and the meter shows its static inset.
      - On a page that cannot scroll (`/about/` at 1920x1080), report the meter state.
      - CLS stays 0.

11. **Contrast check.** Write a small script that computes WCAG contrast for every text/background pair actually used: panel, page, tiles, board, band, slab and buttons, in both schemes. Text pairs must reach 4.5 (3.0 for large text at display size). Graphic pairs, such as blocks on tiles and the focus outline on each surface, must reach 3.0.
    - Hue squares that sit beside their written topic (the meta square and the `/projects` header square) and tile edges against the page are decorative under WCAG 1.4.11, since the topic is always written (brief section 1). In the light theme they are 1.3 to 2.0 against `bg`. List them, but don't hold them to 3.0 or change hues for them.
    - Midnight against ultramarine inside a chart (the highlight bar, and units fills) is about 2.0. The values are in the aria-label. Report it; don't fix it.
    → verify: the script output is in the report and every pair passes. Fix the tokens and report any change from the brief's hex values.

12. **Checks:**
    - Screenshots of home (top and scrolled twice), `/projects`, `/projects/mm-harness/`, `/projects/earnings-call-nlp/`, `/projects/garmin-whoop-dashboard/` (one page per topic hue, brief section 10) and `/404`, at 375, 768, 1280 and 1920, dark and light. Save them as `$SP/shots/04-*`.
    - Panel fits 1280x720.
    - Two builds in a row produce byte-identical `dist/**/*.html` (brief section 10).
    - Built CSS: no `transition`, no `border-radius` above 0, and no `border` beyond plan 03's allowed preflight and `sr-only` hits.
    - Lighthouse on `/`, `/projects/` and one detail page, desktop and mobile: 95+ in all four categories, CLS 0. Home has 209 elements today, and bricks drawn as one `<rect>` each stay well under the 800-element warning. If the audit flags DOM size, draw the static bricks as one `<path>` per hue with `cellsPath`.
    - Built HTML has no `<script>`.

13. **Quality pass, commit, push.**
    - Run `/simplify`, then `/code-review --fix`, if they are available.
    - First commit `docs/design/brief.md`, `docs/design/ideation.md` and this plan, if they are still uncommitted.
    - Make small commits by explicit path. Before any commit that touches `src/content/`, check that `git diff` shows only your `kind` edits.
    - Push, wait for the Workers Builds check, then curl the preview's `/`, `/projects/` and one detail page.
    → verify: the check concludes `success` and the preview serves v3.

## Report

- Check conclusion and the preview pages you verified.
- Lighthouse numbers, the contrast table and the screenshot folder.
- Commits.
- Plate `kind` choices.
- The activity data source (counts, or the `level` stand-in) and the visible meter rows at 1280x720.
- Every deviation from brief v3, including tetromino or "well" conflicts resolved by the rule above, and why. Include at least: the meter's `steps(7)`, the 6vh stagger, rectangles drawn over their inner gaps, the `units` hover swap, and the band keeping the GitHub and demo links.
- Anything needing SJ, including the regular 2x2 look of fully filled regions (step 4).

## Review notes (Opus)

Checked against the code on `feat/home-page` (`src/`, `dist/`, `scripts/fetch-activity.mjs`, `src/data/activity.json`), brief v3, plan 03 and its notes. In Chrome and Lightning CSS 1.33.0, tested `steps(var(--drop))`, a var-based `animation-range` and CSS px transforms on SVG children. Measured the v2 panel at 1280x720.

- **Blocker found.** `activity.json` has no per-day counts, only levels 0 to 4, so the brief's weekly sums were impossible. Added step 5: the script writes `count`, with a reported `level` stand-in if `gh` is unavailable.
- **Ordering.**
  - Step 2 removed v2 tokens while every component still used them, and its verify could not pass. Removal moved to step 9, after the rebuild.
  - Setting `kind` on all 11 entries and adding the schema field now happen together, behind a clean `src/content`.
  - `ProgressBlocks` is deleted after the panel swap, and `ActivityGrid` after home switches to `HeroBoard`.
  - The fixture page must not start with `_`.
  - Added a precondition, tools, and committing the brief, ideation and plan first.
- **Brief consistency.**
  - The board SVG gets the brief's `role="img"` label (the plan had it `aria-hidden`).
  - The statement sits in flow above the bricks, never over them.
  - The guard is the brief's `scroll()`, and v2 animations are removed outright.
  - Added the garmin page (mint), the byte-identical build check and the built-CSS checks from brief section 10.
  - Renamed `BrickColumn` to `BrickMeter`, and the plan now says bricks, not pieces.
  - `CLAUDE.md` still promises a visible arrow; step 1 now fixes that line.
- **Brief gaps resolved.**
  - The meter's `steps(9)` contradicts "two rows at the top". The stagger example overruns 60vh.
  - Bricks are drawn over their inner gaps, or the midnight slab strip shows no tiling.
  - The `units` geometry, caps, schema and hover were undefined.
  - The band had no place for the GitHub and demo links.
  - Home h1, the jump links, and focus colors on hue surfaces were not stated.
- **Engine.** Anchoring is bottom-left, so the 1x1 fallback guarantees exact cover. Hue ties use the PRNG. The meter uses three hues on ultramarine. The drop formula is defined, with disjoint loose-brick columns and a drop of at least 1. Largest-first makes full regions a regular 2x2 grid, which goes to SJ rather than changing the brief.
- **Edge cases.**
  - Board weeks are rolling 52, not Sunday-aligned. With the data file absent, the statement still renders.
  - Tailwind dynamic class names. Strips must not force horizontal scroll at 375. `hyphens` for "Adversarially".
  - Panel fit at 720 leaves the meter under two rows on inner pages.
  - Favicon via a static endpoint, and the default `favicon.ico` is deleted.
  - Light-theme hue swatches are decorative, so the hues don't get changed for them. Weak pairs: link on amber is about 1.5, midnight on ultramarine about 2.0.
  - Whether bricks land in view at 720 and 812 is now checked. DOM size is a non-issue at 209 elements today.
- **Verification.** The skyline check covers all 52 columns, not three. The engine test checks the drop rules. Units and schema rejections have fixtures. The meter and bricks are checked by computed style.
