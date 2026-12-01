# Plan 02: Projects index, project detail pages, launch content

Covers build-order step 5 in `CLAUDE.md` and brings in the first real content. It builds on plan 01, which is on branch `feat/home-page`. Keep working on that branch, push it for the preview URL, and do not merge to `main`.

Sources of truth:
- `docs/design/brief.md` wins on visual detail.
- `CLAUDE.md` holds the rules, including "Design rules (anti-slop)".
- `docs/design/ideation.md` "Decisions so far" records the content decisions.

The drafts live in the git-ignored `.private/drafts/` folder (`projects/*.mdx`, `assets/projects/<slug>/*`, `TODO.md`). They were reviewed for accuracy and privacy before this plan runs. Never copy anything else from `.private/`. Never stage `.private/`, and never reference it from tracked files.

## Out of scope

- About and Resume pages (step 6), SEO, OG images and analytics (step 7), and the game.
- Answering the drafts' `TODO:` comments. They stay as invisible MDX comments.
- Any tag filter UI.

## Steps

1. **Bring in the content.** First commit this plan file (`plans/02-projects-pages-content.md`, currently untracked) by explicit path. Then copy `.private/drafts/projects/*.mdx` to `src/content/projects/`, and `.private/drafts/assets/projects/<slug>/` to `src/assets/projects/<slug>/`. Keep slugs and the relative image paths the drafts use (`../../assets/projects/<slug>/...`, which resolves from `src/content/projects/` to `src/assets/projects/`). From here on the `src/` copies are the working copies: later edits (steps 4, 5, 7 and 8) go there, never back into `.private/`.
   → verify: `npm run build` passes `astro check` with 0 errors and 0 warnings. The `projects` "empty" warning is gone. `git status` shows only `src/` additions and nothing under `.private/`.

2. **Schema and shared query helpers.**
   - Topic list: export one `topics` tuple (`as const`) in the fixed order from `docs/design/ideation.md` "Decisions so far": `'AI tooling'`, `'Finance and markets'`, `'Health and personal data'`. Put it in `src/site.config.ts`, not in `src/lib/content.ts`: `content.config.ts` must import it, and `src/lib/content.ts` imports `astro:content`.
   - Schema (`src/content.config.ts`): `topic` becomes required `z.enum(topics)`, so a missing or misspelled topic fails content sync with Zod's message naming the entry and the allowed values. No hand-written check in the helpers. Add `coverAlt: z.string().min(1).optional()`, and a `superRefine` that adds an issue with `path: ['coverAlt']` and the message "coverAlt is required when cover is set" when `cover` is present without it (see step 5). Without `path`, Astro prints the issue against `****`.
   - Helpers (`src/lib/content.ts`), extending plan 01's, not duplicating them: export the existing `getPublishedProjects` (step 5's `getStaticPaths` needs it) and add one `getProjectsByTopic()` that returns `{ topic, projects, experiments }` in `topics` order, skips topics with no entries, and keeps `getPublishedProjects`' order inside each list (so `order` then date, exactly as on home).
   - `CLAUDE.md`: in "Project content schema", change the `topic` line to required, one of the three topics, and add `coverAlt: string  # required when cover is set`. Change the `/projects` line in "Site structure" to "Projects and experiments grouped by topic, with jump links". Touch nothing else.
   → verify: a temporary entry with a misspelled topic, and another with a cover but no `coverAlt`, each fail `npm run build` with a message naming the file. Remove both afterwards. `getStaticPaths` and the index both import from `src/lib/content.ts`; there is no second copy of the sort.

3. **`NavLink` current state.** "Projects" is current on `/projects/` and on every `/projects/<slug>/`, by segment-prefix match: `/projects-old` must not match. Use one rule for every nav link, with no new prop: after plan 01's `trim`, current when the path equals the href or starts with the href plus `/`. Writing, About and Resume have no sub-routes, so they still behave as exact matches, and trailing slashes stay safe (plan 01 behaviour). `NavLink` is never given `/` (the panel name is a plain link), so the rule cannot mark everything current.
   → verify (after step 5 creates the detail pages): built HTML for a detail page and for `/projects/` has `aria-current="page"` on Projects only; `/writing/` has it on Writing only; `/404.html` has none.

4. **`/projects` index.** `git mv src/pages/projects.astro src/pages/projects/index.astro` and rewrite it; leaving both files would give two routes for `/projects`. Keep `panel="compact"`, the stub's title and description, and its h1 "Projects" (heading step, same classes as the other inner pages). No intro sentence: the brief specifies none. Built from `getProjectsByTopic()`:
   - Under the h1, one row of jump links to the topics that have entries (`<nav aria-label="Topics">`, body-size inline links, 44px targets like the footer links), per the "Covers and grouping" row in ideation "Decisions so far". Text links only, no filter behaviour.
   - Per topic, a `<section id="<topic slug>">` (for example `ai-tooling`) with the home page's section spacing, containing `SectionHeader` with the topic name (no link), the topic's projects as `ProjectCard`s in the same grid classes as home, then its experiments as `Row`s exactly as home renders them (summary on the right).
   - Same-variant rows (brief section 5): within each topic, and in home's featured list, each card row should hold two cards of the same variant (both with covers or both text-only). Get there by setting `order` in the `src/` frontmatter of `kind: project` entries only (on an experiment it would override home's newest-first Experiments list). Where the content makes it impossible (odd count, one cover in a topic), leave it and list it in the report. Never add or remove a cover to fix it.
   Topics with no entries render nothing. Reuse plan 01's components unchanged unless the brief requires a difference.
   → verify: the page lists every non-draft entry exactly once (11 files minus any `draft: true`), under the right topic, with projects before experiments in each topic. Every jump link targets an id that exists on the page. Featured flags don't change this page.

5. **`/projects/[slug]`** (`src/pages/projects/[slug].astro`, `getStaticPaths` over `getPublishedProjects()`, `params: { slug: entry.id }`, body via `const { Content } = await render(entry)`). Put the template in this page; a separate `ProjectLayout` would have one consumer, so add it only if a second page needs it. `BaseLayout` props: `title` "`<title> | Shreyas Jejurkar`", `description` the summary, `panel="compact"`. The page content is one `<article>`. Top to bottom, spaced with the brief's named values (1.5rem heading to content, 2.5rem between blocks):
   - `h1` with the title at the heading step (brief section 2: "page titles on inner pages"), same classes as the other inner pages. Not display: that step belongs to the panel name, which is display-size on every page.
   - Summary at the lead step, max 65ch.
   - One plain-text meta line at body size: "In progress" first when `status` is set (the card rule, brief section 4), then topic, year, and tech, joined by commas. Not pills.
   - Links as text links with 44px targets, same pattern as the footer links: "Code on GitHub" when `github` is set, "Live demo" when `demo` is set. Render nothing, not an empty wrapper, when neither is set.
   - The cover, if present, through a new `src/components/ContentImage.astro`: a `<Picture>` with `formats={['avif', 'webp']}`, `layout="constrained"` (gives `srcset` and `sizes`; `image.responsiveStyles` defaults to false in 7.4.13, so no CSS or inline style is injected), `rounded-ui`, and a `priority` prop passed through (it sets eager loading and `fetchpriority="high"`; use it here, since the cover is the likely LCP element). Width and height come from the imported image automatically. Do not pass a `width` larger than the source: sharp never enlarges, so the attributes would no longer match the file. `alt` is `coverAlt` (required by step 2's schema whenever there is a cover), naming what the chart or screenshot shows; the title alone is not enough. Where a draft lacks `coverAlt`, write one by viewing the image: describe only what is visible (chart type, what it plots, the subject), with no number or finding that is not legible in the image or stated in the entry. List every `coverAlt` you wrote in the report for SJ to check.
   - The MDX body in `<div class="prose">`, with `<Content components={{ img: ContentImage }} />` so body images get the same AVIF/WebP `srcset` treatment. Without the mapping, MDX body images ship as a single lazy WebP at full source width with no `srcset`, which phones download in full.
   - A plain "All projects" link back to `/projects/` (`.link`, 44px target).
   → verify: every published entry has a page at `/projects/<id>/` and every `<title>` is unique. Temporarily set `draft: true` on one entry and build: no page, card, row or sitemap entry for it. Revert. Pages without a cover have no `<picture>` and no gap. Pages without links have no empty links element.

6. **Prose styles for MDX bodies**, scoped to `.prose` in `src/styles/global.css` (next to `.link`). Write the rules with `@apply` and the existing utilities wherever one exists: an off-system utility such as `text-sm` then fails the build (checked on tailwindcss 4.3.5). Tailwind preflight zeroes margins and list markers, so every gap below has to be set:
   - h2: `text-lead font-bold` in the body family, 4rem above, 1.5rem below. h3 to h6: `text-body font-bold`, 2.5rem above, 1rem below. (Coordinator override of the review: the page h1 sits at the heading step, so prose h2 must be one step smaller or title and sections read the same size. Bricolage stays only at heading and display.) No top margin on the first child. That keeps 4 sizes, nothing smaller than body.
   - Paragraphs, lists and blockquotes at body size, max 65ch, 1rem apart. Lists get their markers back (`list-disc`, `list-decimal`, `pl-6`), list items 0.5rem apart.
   - Links: add `.prose a` to the existing `.link` and `.link:hover` selectors, not a second copy. Without it, preflight leaves links in ink with no underline, so they are invisible.
   - `em`: `font-style: normal; font-weight: 700`. No italics (ideation: emphasis is bold only), and no italic file is loaded, so the browser would fake one. `strong` is already 700.
   - Images (step 5's `ContentImage`): full width of the text column, radius 6px. MDX wraps a standalone image in a `<p>`, so the paragraph's 65ch cap and spacing already apply; add no separate margins.
   - Tables, if any: no borders, rows separated by cell padding, bold header text. If one overflows at 375, wrap tables through the `components` prop in a `div` with `overflow-x: auto` and `tabindex="0"` (a scrollable region needs keyboard access). Skip this if no entry has a table.
   - `code`, `kbd` and `pre` already use the body family (plan 01 set `--default-mono-font-family`); no monospace anywhere. `pre`: surface fill, 1rem padding, radius 6px, `white-space: pre-wrap`, so whitespace and line breaks stay but long lines wrap and nothing scrolls sideways at 375.
   - Blockquotes: indent only, no rule line.
   - No `<hr>`: dividers are banned. Remove any `---` thematic break from the MDX instead of styling it.
   - `astro.config.mjs`: add `markdown: { syntaxHighlight: false }`. In 7.4.13 MDX runs through `@astrojs/markdown-satteri` with Shiki on by default, which emits `<pre class="astro-code github-dark" style="background-color:#24292e;...">` and inline colors on every token, breaking the six-token color rule. (`mdx({ syntaxHighlight })` is deprecated.)
   - `global.css`: add `@source not "../content";` after the `@import` and extend its comment. Tailwind scans the MDX prose for class names, and on 4.3.5 the plain words "border", "italic", "outline", "underline", "table" and "hidden" each emit a utility rule (`.border` emits `border-width: 1px`, which fails the CSS grep).
   - Smart punctuation stays on (it gives curly quotes), but it turns `---` inside a sentence into an em dash, so step 8's grep of built HTML is the real em dash check.
   → verify: `credit-risk-analysis` and `medicare-utilization-anomalies` render their body images as `<picture>` with AVIF and WebP sources, `srcset`, width and height. Every `<img>` inside an `<article>` has a non-empty `alt`. Built HTML has no `astro-code`, no `<hr`, and no inline `style` containing `color`. The plan 01 CSS grep (transition, animation, border, monospace, pills) still passes with the same allowed preflight hits, and also finds no `font-style: italic`.

7. **Empty sections.** A body section whose only content was a `TODO:` comment must not render as a bare heading. Fix this in the MDX by moving the heading inside the comment, not with code. Report which entries this touched.
   → verify: a small script over every built detail page finds no heading (`h2` or `h3`, which carry `id` attributes in the output, so match the tag, not the literal `<h2>`) whose next element sibling inside `.prose` is a heading of the same or higher level, or nothing. Zero hits. Also `grep -rl 'TODO' dist/projects/` returns nothing (MDX comments do not render; the About and Resume stubs elsewhere in `dist/` still show theirs, which is expected).

8. **Visual and quality checks.** Use the same Playwright setup as plan 01 (`scratchpad/pw/`, installed Chrome, `astro preview`).
   - Screenshots of home, `/projects`, and two detail pages (`credit-risk-analysis` for cover plus in-body image, and one entry with no cover and no body image) at 375, 768, 1280 and 1920, dark and light. Save them to `scratchpad/shots/02-*`. Card covers are cropped to 16:10, never stretched.
   - At 375, every built page (all detail pages, not only the screenshotted ones) has `document.documentElement.scrollWidth <= innerWidth`. This is the long-title, wide-table and long-word check.
   - Lighthouse on `/` (it now renders real covers), `/projects/` and `credit-risk-analysis`, desktop and mobile: 95+ in all four categories, CLS 0.
   - Crawl built hrefs: no broken internal links, and every `#fragment` link targets an id on its page. Every card and row now resolves to a real detail page.
   - Tab through one detail page: focus outline visible on every stop, order panel then content.
   - No em dashes: `grep -rn '—' src/` and `grep -rlE '—|&mdash;|&#8212;' dist/` both return nothing. The `dist/` grep catches smart punctuation; fix a hit by rewriting the sentence in the MDX (period, comma or colon).
   → verify: report the numbers and screenshot paths.

9. **Quality pass, commit, push.**
   - Run `/simplify`, then `/code-review --fix`, if available. `npm run build` stays clean, and the global hooks pass.
   - Commit by explicit path in small commits: schema, topics, helpers, `CLAUDE.md` and NavLink; projects index; detail page, `ContentImage`, prose styles, `global.css` and `astro.config.mjs`; content and assets (including step 4 `order` and step 7 edits). Confirm no temporary test entry is staged.
   - Push `feat/home-page`. Wait for the Workers Builds check (it now has the `previews` block) and get the preview URL from the check run output.
   → verify: the check concluded `success`, and report the preview URL.

## Report

Include:
- the preview URL
- Lighthouse numbers
- screenshot paths
- commits
- every `coverAlt` written in step 5, for SJ to check
- `order` changes and any card row left with mixed variants (step 4)
- entries touched by step 7, and any em dash rewrites from step 8
- every deviation and why

## Review notes (Opus)

Facts below were checked against the installed astro 7.4.13, `@astrojs/markdown-satteri` and tailwindcss 4.3.5 (source plus scratch builds outside the repo). The draft MDX was not read; a separate reviewer covers it.

- **Missing steps.** `coverAlt` had no schema step; step 2 now adds it, plus `topic` as a required `z.enum` (Zod's error already names the file and the allowed values, so the hand-written check is gone) and the matching `CLAUDE.md` schema and `/projects` lines. `getPublishedProjects` was private; it is now exported for `getStaticPaths`. The stub is `src/pages/projects.astro`, so step 4 moves it: leaving it beside `projects/index.astro` only warns and quietly drops one route. The plan file itself was untracked; step 1 commits it.
- **Ordering.** Step 3's verify needed detail pages from step 5; it now runs after step 5.
- **Brief conflicts fixed.** The detail h1 was at the display step; the brief puts inner-page titles at heading and keeps display for the panel name, which is display-size on every page. The meta line now starts with "In progress", as the card does. Jump links were in the ideation "Covers and grouping" decision the plan already follows for topic grouping, so step 4 adds them (text links only).
- **`coverAlt` fallback removed.** "Cover image for <title>" is the title-only alt the plan itself rejects, and a fallback breaks the no-silent-fallback rule. The schema now requires `coverAlt` with a cover, and the implementer writes missing ones from what the image shows and reports them for SJ.
- **Found in the installed code.** MDX runs Shiki by default (inline hex colors), so syntax highlighting is turned off. Smart punctuation turns `---` into an em dash, so the em dash grep now covers `dist/`. Tailwind scans MDX prose and emits `.border`, `.italic` and similar from plain words, so `src/content` is excluded from scanning. MDX body images ship as one full-size lazy WebP with no `srcset`, so a small `ContentImage` (`<Picture>`, AVIF and WebP, `layout="constrained"`) serves both the cover and body images; the cover gets `priority`.
- **Prose gaps.** Preflight leaves MDX links invisible, strips list markers and zeroes margins; step 6 now restores each with on-system values, makes `em` bold rather than italic, wraps `pre` instead of scrolling it, and bans `<hr>`. Rules use `@apply`, so an off-system utility fails the build.
- **Simplified.** `ProjectLayout` would have had one consumer, so the template lives in `[slug].astro`. `NavLink` uses one segment-prefix rule for all links instead of a per-link mode. Within-topic order reuses the home sort instead of a separate experiments sort.
- **Verification.** Added 768 screenshots, a scroll-width check on every page at 375 (long titles, tables), home in the Lighthouse runs, a draft-exclusion check, fragment-link and alt checks, a tag-agnostic empty-heading script, and `order` rules so card rows pair by variant on both `/projects` and home.
