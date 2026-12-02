# Plan 03: Implement design brief v2

SJ rejected v1's visual design as plain, blog-like and templated. He kept the layout. This plan rebuilds the visual layer to `docs/design/brief.md` v2. The brief is the spec and wins on every visual detail; this plan only orders the work and adds checks. Hard rules: `CLAUDE.md` "Design rules (anti-slop)", with SJ's 2026-12-01 relaxation that scroll-driven CSS effects are allowed (brief section 6).

Branch `feat/home-page`. Push it for the preview at https://feat-home-page-shreyasj-com.shreyas-jejurkar.workers.dev. Never push or merge to `main`.

Tools: `$SP` below is `/private/tmp/claude-501/-Volumes-Dock-Storage-Projects-portfolio-website/647d752d-0587-461e-af97-4d03dae4cac1/scratchpad`. Playwright is at `$SP/pw` (Chrome channel only, no Firefox or WebKit installed). Lighthouse is at `$SP/lh`.

## Precondition

A separate content agent has already committed "Add block-chart plates and fact-checked copy" (b1765d4, plus follow-up plate fixes). Every `src/content/projects/*.mdx` has a `plate`, figures that need dark-mode inversion are preceded by an MDX comment `{/* invert */}`, and `cover`/`coverAlt` keys are still present.
→ verify: `git log --oneline -10` shows that commit, `grep -L '^plate:' src/content/projects/*.mdx` lists nothing, and `git status --short src/content src/assets` is empty. If that status is not empty, the content agent is still working: stop and report. Never stage or commit its files.

## Out of scope

- About and Resume content, SEO, OG images, analytics, the game, and a theme toggle (removed for good).
- Changing project copy. The content agent owns it. The only content edits here are mechanical: removing `cover`/`coverAlt`, and converting `{/* invert */}` images to the figure component in step 9. Copy problems the checks find (long captions, the Medicare figure, em dashes) go in the report for the content agent.

## Steps

1. **`CLAUDE.md`.** Make it match the decisions in `docs/design/ideation.md` "Decisions so far":
   - The animation rule becomes: no animation, except scroll-driven CSS effects inside `@supports (animation-timeline: …)` and `prefers-reduced-motion: no-preference` guards. Hover and focus stay instant.
   - Dark mode follows the system preference only; there is no toggle (also the Standards line "Dark mode support (system preference + toggle)").
   - External links open in a new tab.
   - The schema lines show `plate` and no `cover`/`coverAlt`.
   - The Stack table's Animation and Page-transitions rows are updated to match.
   → verify: the diff touches only those lines.

2. **Tokens** (`src/styles/global.css`, `@theme`), per brief sections 1 to 3:
   - The six colors: `bg`, `muted`, `ink`, `tint`, `accent`, `accent-strong`. `surface` is gone. Light `tint` changes to `#CBD3F3`.
   - Dark values on `:root`, light values under `@media (prefers-color-scheme: light)`, and `color-scheme: dark light`. This drops the `:root[data-theme=…]` blocks and the `:not([data-theme])` qualifier; step 3 removes the rest of the toggle.
   - Type steps with the new heading (2rem) and display clamp.
   - Spacing scale with 9rem added as `--spacing-36` (plan 01 names keys by Tailwind's numbering).
   - Replace the three current `surface` uses so the build stays coherent until step 8 rebuilds them: `Panel` `bg-surface` becomes `bg-tint`; `ProjectCard` drops `bg-surface`, `rounded-ui` and `overflow-hidden`; `.prose pre` uses `bg-tint`.
   - Keep plan 01's whitelist approach: anything off-system emits no CSS.
   → verify: the plan 01 checks for off-system utilities still emit nothing; `grep -rn surface src/ --exclude-dir=content` finds nothing; the build passes.

3. **Remove the theme toggle.** Remove the `ThemeToggle` import and its two uses from `Panel.astro` (the compact mobile row and the bottom group), then delete `ThemeToggle.astro`, the inline head script in `BaseLayout.astro`, the `[data-theme-toggle]` and `.theme-to-*` rules in `global.css`, and any remaining `data-theme` / `data-js` selector or theme-related `localStorage` code.
   → verify: `grep -rn -e ThemeToggle -e data-theme -e data-js -e localStorage src/` finds nothing. Built HTML contains no `<script>` (`dist/_astro/client.*.js` is the React renderer, which no page references; leave it). Emulating light and dark system themes (Playwright `colorScheme`) switches the palette.

4. **External links.** Use one shared mechanism for every off-site link. It renders `target="_blank" rel="noopener noreferrer"`, a visible `↗` (`aria-hidden="true"`), and visually hidden "(opens in a new tab)". Reuse it everywhere; don't repeat the attributes inline.
   - External means an absolute `http(s)` URL whose host is not `shreyasj.com` or `www.shreyasj.com`. `mailto:`, `#…` and relative links are internal: no `target`, no arrow (`target="_blank"` on `mailto:` opens an empty tab).
   - Shape it as a helper for the attributes plus a tiny mark (the `↗` and the hidden text) that each link places after its label. A wrapper that appends the mark at its end would put the writing row's arrow after the date instead of the title.
   - Coverage: panel and footer socials, the compact panel's mobile contact link (`site.contact.short`), the contact button, detail-page GitHub links, writing rows, "All posts on Substack", and MDX prose through an `a` override next to `img` in `<Content components={{ … }} />`. No body has an external link today; the override catches future ones.
   - Glyph: Hanken's latin subset (see the `unicode-range` in built HTML) does not include U+2197, so `↗` renders from a system fallback font. Follow it with U+FE0E so iOS keeps the text glyph.
   → verify: a script over `dist/**/*.html` finds that every `<a href="http…">` pointing off `shreyasj.com` has all three, and that no internal or `mailto:` link has `target`. For prose, a temporary fixture entry (valid frontmatter for the schema at this point) whose body has one external and one internal markdown link renders the first with all three and the second with none; delete it afterwards.

5. **Block system components** (brief section 4), all build-time inline SVG with zero JS:
   - Put the chart geometry in a pure function in `src/lib/blocks.ts` that returns the cells, and have `BlockChart.astro` render its output, so the verify can import it with plain `node` (Node 22.18 and later strip TypeScript types; local Node is 25).
   - `BlockChart.astro` (4a). Props: `values`, `highlight`, `caption`, `variant: 'card' | 'band' | 'square'`.
     - Grid: 8 rows, cell 10, gap 2. Card and band use the brief's 24 columns (viewBox 288x96); band is the same SVG in the band's 3:1 area. `square` is for experiment cards: the 24x8 grid would letterbox in a 7.5rem square, so it uses 8 columns (viewBox 96x96).
     - Bar width: card and band use the brief's `floor(24 / n) - 1`. Square uses `floor(9 / n) - 1`, which fills all 8 columns at n = 3, where `floor(8 / n) - 1` leaves 3 empty. When the result is below 1 (n ≥ 13 on 24 columns, where the brief's formula gives 0-wide bars, and n ≥ 5 on 8), bars are 1 cell wide with no gap column. Bars start at column 0, so unused columns sit on the right, under the top-left caption.
     - Height: `round(|v| / max|v| * 8)` cells, at least 1 for any non-zero value, and 0 cells for a value of 0. This reads the brief's `max(1, …)` so that a zero week shows as an empty column, not as a 1-commit week; report it. If any value is negative, use the split baseline between rows 4 and 5: positives rise into the top 4 rows and negatives hang into the bottom 4, scaled to 4 rows instead of 8, with the same minimum and zero rules. An all-negative series (macro regime) leaves the top half empty, which is the brief's rule; keep it. No baseline line.
     - Fills: bars `--accent`, the highlight `--accent-strong`. Empty cells are not drawn. The tint comes from the plate behind the SVG, never from the SVG itself, because step 10 clips the SVG and the plate must not wipe in with it.
     - `role="img"` and an `aria-label` built from the caption and the values as written. The visible caption gets `aria-hidden="true"` so screen readers don't hear it twice.
   - `ActivityGrid.astro` (4b): reads `src/data/activity.json` through `import.meta.glob('../data/activity.json', { eager: true })`, since a plain import fails the build when the file is absent.
     - Absent: render nothing and log a build warning. Add a comment saying this is deliberate, so a fresh clone still builds. Present but malformed: validate with zod and fail the build.
     - One column per Sunday-start week the dates span (53, sometimes 54, so don't hard-code 53); the row is `getUTCDay()` of each date; no cell outside `from` to `to`. Three color steps.
     - `role="img"` with an `aria-label` naming the date range. The total line uses `toLocaleString('en-US')` and tabular numerals.
     - Log a build warning when `to` is more than 30 days old, since the snapshot is refreshed by hand (step 6).
   - `ProgressBlocks.astro` (4c): 12 tint blocks, with an identical accent row in a second `<svg>` absolutely positioned on top (step 10 clips that overlay). `aria-hidden`, rendered in the panel, hidden below 1024px. Its unanimated state is the brief's final state: the overlay fully visible.
   - Section counts (4d): extend the existing `SectionHeader` with a `count` prop. A count is the total published items of that kind (Projects counts every published `kind: project`, matching the brief's "Projects 9"; Experiments every experiment; Writing every post), even where home shows a subset. A topic header on `/projects` counts that topic's projects plus experiments.
   → verify: a throwaway node script imports `src/lib/blocks.ts`. For card n = 2, 3, 4, 5, 9, 12, 13 and 16, and square n = 2 to 8: n bars, no cell outside the viewBox, no two bars share a column, the highlight lands on the right bar. `[0, 5]` gives an empty first column; `[0.1, 100]` gives a 1-cell first bar; `[-1.66, 0.13, 0.66, 1.60]` and `[-22.53, -28.45]` split at the middle and no bar exceeds 4 rows.

6. **Activity snapshot.** Add `scripts/fetch-activity.mjs` and an `activity` script in `package.json`. The script:
   - reads the login from `site.links.github` in `src/site.config.ts`, the only place handles live;
   - checks that `gh api user --jq .login` matches it (case-insensitive) and fails otherwise, since another account's view drops private contributions;
   - calls `gh api graphql` through `execFileSync` (no shell string) for `user(login: $login) { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionLevel contributionCount } } } } }`. `gh` exits 1 when the response has a GraphQL `errors` array, and the script also fails when `data.user` is null;
   - maps `NONE`, `FIRST_QUARTILE`, `SECOND_QUARTILE`, `THIRD_QUARTILE` and `FOURTH_QUARTILE` to levels 0 to 4;
   - validates before writing: 365 or 366 consecutive dates, levels 0 to 4, and `totalContributions` equal to the sum of `contributionCount` (GitHub's docs don't promise this, so assert it);
   - writes `src/data/activity.json` in the brief's shape (no per-day counts) through a temp file and a rename, so a failed run never leaves a truncated file that breaks the build;
   - fails loudly with a non-zero exit and the `gh` error on any failure.
   Run it once. Workers Builds has no `gh` auth, so the build only reads the committed file. Document `npm run activity` in `CLAUDE.md` under Deployment config as the manual refresh.
   Private contributions: the query runs as SJ, so the calendar probably includes his private-repo contribution counts (counts only, no repo names) even if his public profile hides them. GitHub's docs don't state this, so the verify checks it.
   → verify: the JSON has 365 or 366 days, with `from` and `to` matching the first and last date. Compare `total` with the public figure at `https://github.com/users/UncannyJ33/contributions` (unauthenticated curl, "N contributions in the last year"). If they match, commit the JSON. If they differ, the snapshot holds activity SJ's profile hides: don't commit it (the grid then renders nothing), and put the question to SJ in the report. Failure path: running the script with a `PATH` that lacks `gh` exits non-zero and leaves an existing `activity.json` byte-identical.

7. **Schema.**
   - `plate` is required: `values` is an array of 2 to 16 finite numbers, not all zero, and at most 8 for `kind: experiment` (the square plate has 8 columns); `caption` is a non-empty string; `highlight` is an optional 0-based integer index that falls inside `values` and points at a non-zero value (a zero bar has no cells to highlight).
   - Remove `cover` and `coverAlt` from the schema (with its `superRefine`) and from every entry. The code that reads them is `ProjectCard.astro` (the cover image) and `pages/projects/[slug].astro` (the cover figure), not the helpers in `lib/content.ts`. Remove those uses in this step so `astro check` passes, and drop `ContentImage`'s `priority` prop, which only the cover used.
   - Delete the four `cover.png` files (credit-risk-analysis, dallas-zoning-checker, earnings-call-nlp, spotify-trend-analysis) once `grep -rn cover.png src/` finds nothing. Keep the body figures.
   → verify: `astro check` shows 0 errors. Temporary fixture entries with `highlight: 99`, with all-zero values, and an experiment with 9 values each fail the build with a clear message; delete them afterwards.

8. **Components and pages** (brief sections 5 and 7):
   - Rebuild these: `Panel` (tint field, role line rule, all five socials, progress blocks), `NavLink`, `Button`, the primary contact, `ProjectCard` (plate on top, no box), and a new `ExperimentCard`.
   - Rebuild these as well: the writing row (full date "Aug 14, 2026" in UTC, plus `↗`), `SectionHeader` with the step 5 count, a new `ClosingSlab`, and the muted `Footer`.
   - Lay out the pages to match the brief: home in the brief's order (opening statement, intro, activity grid, projects, experiments, writing, slab, footer), `/projects` (display h1, jump links, per topic), `/projects/[slug]` (meta, h1, summary, links, plate band, body, slab), `/writing`, and stubs and 404 in the same header pattern.
   - Reuse and modify the plan 01 and 02 components rather than creating parallel ones. Delete any that become unused.
   - Edge cases:
     - Project card: title, summary and meta come first in the DOM, and the plate is moved above them visually (flex `order`), so the link's accessible name starts with the title. Meta is status, topic, year (no tags).
     - Plate: `aspect-ratio: 16/9`, growing when the caption needs room. Never clip it, and never use `overflow: hidden` (that also breaks step 10's `view()`). Caption at the top; SVG at `width: 100%; height: auto` at the bottom, so the SVG box always equals its viewBox and step 10's 12.5% clip steps land on row edges. Report any caption that pushes a plate past 16:9 at 375, 768 or 1280: the mm-harness and Obsidian Assistant captions run about 115 characters and are featured 1 and 2.
     - Experiment card: the theme has no `sm` breakpoint (plan 01 whitelist), so `sm:` emits nothing. Use an arbitrary `min-[30rem]:` variant for the 480px switch.
     - Writing row: title `min-w-0`, date `shrink-0 whitespace-nowrap`, so long titles wrap and the date never splits. Replace `monthYear`, now unused, with a full-date UTC formatter.
     - Detail page: the meta line is topic, year, status per the brief, which drops `tech` from the page. Report it so SJ can ask for it back.
     - Heading and display get `overflow-wrap: break-word`, so a long word such as "Adversarially" at 2.75rem cannot force horizontal scroll at 375.
     - Closing slab: reuse the existing closing sentence from `index.astro`; write no new copy. The brief leaves the slab button's hover open, and the generic accent-strong hover under ink text fails contrast in both themes. Keep the `--bg` fill and turn the label `--accent` (8.05 dark, 6.99 light).
   → verify: every page has exactly one `<h1>` and one `<main>`. The home h1 is the panel name, per the brief. Every card has a plate. Home sections follow the brief's order. With `src/data/activity.json` moved aside, the build passes, logs the warning, and home has no grid; restore the file.

9. **Figures.** Coordinator decision: remove the Medicare dashboard screenshot (`src/assets/projects/medicare-utilization-anomalies/dashboard.png`, its MDX image line and its `{/* invert */}` marker). A multi-panel dashboard with maps breaks brief v2's simple-chart rule; the two-count sentence stays. Then: Extend the existing `ContentImage` with an `invert` prop. Put its class on the `<img>` (Astro's `<Picture class>` lands there). In `global.css`, the filter applies by default, since dark is the `:root` theme, and `filter: none` under `@media (prefers-color-scheme: light)`. That gives the brief's `filter: invert(1) hue-rotate(180deg)` under the dark scheme only. Convert each image preceded by `{/* invert */}` (credit-risk-analysis, earnings-call-nlp; Medicare's is removed above) into MDX imports of `ContentImage` (`../../components/ContentImage.astro`) and the image, placed after the frontmatter, plus `<ContentImage … invert />` with the alt text carried over verbatim. Remove the marker comment. Limit figures to 40rem wide, radius 6px.
   → verify: in dark screenshots all three inverted figures are dark-backgrounded. Light screenshots are unchanged. The Medicare figure is a dashboard screenshot with maps, not the "simple chart" that brief section 5 allows, and inverting it flips the maps' light-dark encoding. Report it for the content agent; don't drop it here.

10. **Scroll-driven moments** (brief section 6). CSS only.
    - Put every rule, `@keyframes` included, in one nested block: `@media (prefers-reduced-motion: no-preference) { @supports (animation-timeline: view()) { … } }`. Hidden and unscaled starting states come only from keyframes, so outside the block every element is in its final state.
    - Use longhands only: `animation-name`, `animation-duration: 1ms` (Firefox needs a set duration), `animation-timing-function`, `animation-fill-mode: both`, `animation-timeline`, `animation-range`. With fill `none`, a plate shows fully drawn before its range starts and then snaps hidden. The `animation` shorthand resets the timeline and range. Tailwind minifies with Lightning CSS 1.33.0, which has open bugs that fold `animation-timeline` into the shorthand (lightningcss #1369, avoided when targets are set, as Tailwind does) and mangle `animation-range` keywords (#1226).
    - Animate only `clip-path` and `transform` (brief section 6), never layout properties.
    - Plates: `clip-path` on the outer `<svg>` (it has a CSS box; don't target the inner `<g>` or `<rect>`), from `inset(100% 0 0 0)` to `inset(0)`, `view()`, `steps(8, end)`.
      - Range `entry 10% entry 100%`, not the brief's `entry 10% cover 35%`. A plate near the end of a page can never reach `cover 35%`: the last experiment card on `/projects` (Medicare, followed only by the footer) stops near cover 25% at 1920x1080 and would stay rows short forever. `entry 100%` (plate fully in view) is always reachable and lands close to the brief's point elsewhere. Report it as a deviation.
      - No ancestor of a plate may be a scroll container (`overflow: hidden`, `auto` or `scroll`), or `view()` binds to it. Use `overflow: clip` if something must clip.
    - Progress blocks: clip the overlay `<svg>` from `inset(0 100% 0 0)` to `inset(0)` with `animation-timeline: scroll(root)` and `steps(12, end)`, 1024px and up. It must be `scroll(root)`: the panel is `overflow-y: auto`, so a bare `scroll()` binds to the panel, which never scrolls.
    - Opening statement: `transform` from `scale(1)` to `scale(0.92)`, `transform-origin: top left`, `scroll(root)`, `animation-range: 0px 40vh`, 1024px and up.
    - If the built CSS mangles a timeline or range, move these rules from the Tailwind-processed `global.css` into a component `<style is:global>` and recheck. Report which file they ended up in.
    → verify:
      - Built CSS (`dist/_astro/*.css` and inlined `<style>`): a small postcss script (postcss is in `node_modules`), not a regex over minified CSS, shows every `animation-*` declaration and `@keyframes` inside the nested guard, and `view()`, `scroll(root)` and both `animation-range` values survive as written.
      - Playwright, motion allowed. Take viewport screenshots, not `fullPage` (it can resize the viewport and move the timelines), with the default `animations` setting, not `'disabled'`. Wait two `requestAnimationFrame`s after each `scrollTo`. Assert computed styles: at the top of home the progress overlay is `inset(0px 100% 0px 0px)`. At the bottom of `/projects/` at 1280x720 and 1920x1080, every plate SVG and the overlay compute to `inset(0px)`. A plate halfway into the viewport has a top inset that is a multiple of 12.5%. Past 40vh the statement computes to scale 0.92. Save screenshots at three scroll positions.
      - `reducedMotion: 'reduce'`: `document.getAnimations().length` is 0, plates and overlay compute to `clip-path: none`, and the statement to `transform: none`.
      - No-support render: Chrome 115, Safari 26 and Firefox 159 all ship scroll timelines, and no unsupported browser is installed. Try Chrome with `--disable-blink-features=ScrollTimeline`; if `CSS.supports('animation-timeline: view()')` is then false, repeat the reduced-motion assertions there. Otherwise say so: with one nested block, the reduced-motion run covers it.
      - On a page that cannot scroll (`/about/` at 1920x1080), report which progress state shows. An inactive timeline should leave the full row.
      - CLS stays 0.

11. **Checks** (brief section 10, plus the plan 01 and 02 checks that still apply):
    - Screenshots of home, `/projects`, `/projects/mm-harness/` and `/projects/credit-risk-analysis/` at 375, 768, 1280 and 1920, dark and light, saved as `$SP/shots/03-*`. Full-page shots use `reducedMotion: 'reduce'`, so plates render in their final state.
    - No horizontal scroll at 375 on every built page, not only these four. The panel fits 1280x720 with all five socials, their arrows and the progress row. The `↗` renders as a text glyph (no tofu, no emoji).
    - The CSS grep keeps plan 01's allowed preflight hits, plus `sr-only`'s `border-width:0`, which is now on every external link. The `animation` part is step 10's structural check.
    - Lighthouse on `/`, `/projects/` and one detail page, desktop and mobile: 95+ in all four categories, CLS 0. If Performance misses on DOM size, draw each color as one `<path>` of square subpaths instead of a `<rect>` per cell. The pixels are identical.
    - Crawl internal links. No em dashes in `src/` or `dist/`. Em dashes in `src/content` go to the content agent.

12. **Quality pass, commit, push.**
    - Run `/simplify`, then `/code-review --fix`, if they are available.
    - First commit `docs/design/brief.md`, `docs/design/ideation.md` and this plan, if they are still uncommitted.
    - Then make small commits by explicit path: CLAUDE.md, tokens and theme removal, external links, block components, activity script and data, schema and content mechanics, components and pages, figures, scroll CSS. Before any commit that touches `src/content/`, check that `git diff` for those files shows only your mechanical edits, since the content agent may commit in parallel. Never stage `.private/`.
    - Push. Wait for the Workers Builds check, then curl the preview `/`, `/projects/` and one detail page.
    → verify: the check concludes `success` and the preview serves v2.

## Report

- Check conclusion and the preview pages you verified.
- Lighthouse numbers and the screenshot folder.
- Commits.
- Every deviation from brief v2 and why. Include at least: zero values render empty, the plate range ends at `entry 100%`, bars are left-aligned, the slab button hover, and the brief dropping `tech` from the detail meta.
- For the content agent: captions that push plates past 16:9, the Medicare figure, any em dashes.
- For SJ: whether the activity snapshot may include private contributions (step 6), and anything else that needs him.

## Review notes (Opus)

Checked against the code on `feat/home-page` at a51fe81, the installed lightningcss 1.33.0 and the built `dist/`. Researched: CSS scroll-driven animation behaviour and lightningcss issues, and GitHub's GraphQL schema plus the `gh` source.

- **Ordering.**
  - Step 2's verify (no `surface` in `src/`) failed while `Panel`, `ProjectCard` and `.prose pre` still used `bg-surface`; step 2 now replaces them.
  - Step 3 now removes the `ThemeToggle` import and its uses in `Panel` before deleting the file. (`BaseLayout` holds only the head script.)
  - Step 7 said to strip `cover` from the helpers, but no helper uses it. `ProjectCard` and `[slug].astro` do, and `astro check` would fail on them. They are now handled in step 7, along with the orphaned `priority` prop.
  - The step 6 grid-absent check moved to step 8, once the grid is on a page.
  - The precondition now requires a clean `src/content` and `src/assets`, so the build never edits files the content agent still has open.
- **Brief conflicts.** Step 10 animated `background-position`, which the brief forbids (only `clip-path` and `transform`). Removed.
- **Deliberate deviations, flagged in Report.**
  - The plate range is `entry 100%` because `cover 35%` cannot be reached near a page's end, so the Medicare card on `/projects` would stay partly drawn at 1920x1080.
  - Zero values draw an empty column; the brief's literal `max(1, …)` would make 0 look like 1.
  - The brief has no slab-button hover; the generic one fails contrast.
- **Square variant.**
  - It was correct for n ≤ 8 but overflowed for n = 9 to 16, which the schema allowed. Experiments are now capped at 8 values.
  - `floor(9 / n) - 1` replaces `floor(8 / n) - 1` so Kalshi (n = 3) fills the plate.
  - The brief's own formula gives 0-wide bars for n ≥ 13. Step 5 adds the 1-cell fallback for every variant.
  - Split-baseline heights now scale to 4 rows. Bars are left-aligned, where before alignment was unstated.
- **Scroll CSS.**
  - Added the gotchas that would silently break it: fill `both`, longhands only (lightningcss #1369 and #1226, open in the installed 1.33.0), duration `1ms`, `scroll(root)` (bare `scroll()` would bind to the `overflow-y: auto` panel), clip on the outer `<svg>`, no `overflow: hidden` ancestors, and SVG box equal to its viewBox so the steps land on rows.
  - The verify now asserts computed styles rather than eyeballing screenshots, avoids `fullPage` and `animations: 'disabled'`, and checks that the built CSS kept the timelines.
- **Activity script.**
  - The login now comes from site config, and the script checks that the `gh` account is the same user.
  - It checks `data.user`, validates before writing, writes atomically, tests the failure path, renders 53 or 54 week columns from dates, warns when the snapshot is stale, and uses `import.meta.glob` for the optional file.
  - The old verify compared the total with itself. It now compares it with the public profile count. Whether the as-self query includes hidden private contributions is undocumented, so a mismatch blocks committing the JSON and goes to SJ.
- **Other edge cases.**
  - External links: `mailto:` is excluded, MDX prose goes through an `a` override, and the mark sits after the title in rows. Hanken's latin subset lacks `↗`.
  - Card accessible names start with the title; captions are not read twice.
  - Long captions grow the plate rather than clip it. Long writing titles wrap without splitting the date. `overflow-wrap` on headings. Count semantics are defined. The `sm:` breakpoint trap is noted.
  - The no-scroll check runs on every page at 375. The invert filter goes on the `<img>`.
- **Left as is.**
  - Brief detail-page meta drops `tech`. Followed, and reported to SJ.
  - The all-negative macro plate leaves its top half empty under the brief's rule.
  - The Medicare dashboard figure breaks brief section 5. It is content, so it is reported rather than changed.
