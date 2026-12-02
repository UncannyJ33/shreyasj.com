# Design brief v2: Fixed Panel, blocks, dark-first

**For SJ, in plain language.** The layout you said was fine stays: a panel pinned on the left, pages scrolling on the right. What changes is everything you look at. The panel becomes a solid deep-blue block, not another shade of black. The home page opens with one big sentence, then a grid of small squares showing your real GitHub activity for the past year. Every project gets the same kind of picture: a chunky bar chart built from square blocks, drawn from one real number series of that project, in the site's own blue. No more mix of some cards with photos and some without, and no busy scientific plots on cards. As you scroll, each chart stacks up block by block, and a row of blocks in the panel fills to show how far down the page you are. Descriptions are a softer grey so titles stand out. The theme follows the device, with no switch.

Status: replaces v1 (in git history). Layout approved by SJ; visual design rejected by SJ on 2026-12-01 as plain, blog-like and templated. Hard rules: `CLAUDE.md` "Design rules (anti-slop)", with one relaxation from SJ: scroll-driven effects are allowed (section 6). Copy is approved text or placeholders.

## 0. What changed from v1 and why

SJ was right. v1 obeyed every rule and had no idea in it. Specific faults, and the fix for each:

| v1 fault | Why it read as slop | v2 |
|---|---|---|
| Grey boxes on a slightly darker grey page | "Literally just black". No color field anywhere | Drop the grey card fill. The panel, every chart plate and row hovers use the deep-blue `tint`. The closing contact block is a full slab of the bright accent |
| Largest type was 2.5rem, used once | No scale contrast, so nothing leads the eye. Blog rhythm | Display step grows to 4.5rem and opens the home page. Headings go to 2rem |
| Every text the same brightness | The spec had no secondary text color, so summaries shouted as loudly as titles | One neutral shade is reassigned from "card fill" to "muted text". Still 3 neutral shades |
| Underlined periwinkle links in the panel and footer | Default-hyperlink look | Underlines only inside paragraphs. List links are plain text that turn accent on hover, with a `↗` on external ones |
| Cards mixed chart screenshots with text-only boxes | Inconsistent, and white matplotlib plots glared on dark | One system: every card has a block-chart plate drawn in the palette (section 4) |
| Experiments as a two-column text table | Looked like a spreadsheet | Compact cards with a small plate (section 5) |
| No signature element | Every site SJ likes has one | The square block: activity grid, block charts, progress blocks, and later the falling-block game, all the same motif |
| Text theme toggle styled like a link | Confusing, and SJ wants system default | Toggle removed. System theme only. The site now ships no JS at all |

## 1. Color

Two hues, three shades each. The neutral trio is now page, muted text, text. All fills come from the blue hue.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#121310` | `#F3F1EA` | Page. Text on accent fills |
| `--muted` | `#A9A79B` | `#55534A` | Summaries, dates, meta lines, captions, footer links |
| `--ink` | `#ECEAE0` | `#1A1A16` | Titles, body copy, nav |
| `--tint` | `#232B52` | `#CBD3F3` | Panel, chart plates, row and card hover, empty cells |
| `--accent` | `#8FA6FF` | `#2443C2` | Blocks, button, prose links, current nav item, focus outline, closing slab |
| `--accent-strong` | `#C3CEFF` | `#16296F` | Highlighted blocks, hover state of accent things |

Contrast (WCAG 2.x, computed):

| Pair | Dark | Light |
|---|---|---|
| ink on bg / tint | 15.46 / 11.31 | 15.44 / 11.76 |
| muted on bg / tint | 7.71 / 5.65 | 6.83 / 5.20 |
| accent on bg / tint | 8.05 / 5.89 | 6.99 / 5.33 |
| accent-strong on bg / tint | 12.07 / 8.83 | 11.75 / 8.95 |
| bg-colored text on accent / accent-strong | 8.05 / 12.07 | 6.99 / 11.75 |

Theme: follows `prefers-color-scheme` only. `:root` holds dark values, a `@media (prefers-color-scheme: light)` block holds light values, `color-scheme: dark light`. No toggle, no `data-theme`, no script. Delete `ThemeToggle.astro` and the head script.

There is no `--surface` any more. Nothing has a grey fill.

## 2. Type

Bricolage Grotesque 700 for heading and display. Hanken Grotesk 400 and 700 for everything else. Three font files, as before.

| Step | Size | Line height | Used for |
|---|---|---|---|
| body | `1rem` | 1.6 | Paragraphs, summaries, meta, captions, buttons, footer |
| lead | `1.25rem` | 1.4 | Nav, card titles, writing titles, intro paragraph, role line |
| heading | `2rem` | 1.15 | Name in the panel, section headings, h2 on project pages |
| display | `clamp(2.75rem, 1.6rem + 4vw, 4.5rem)` | 1.05 | Home opening statement, page titles (h1) on inner pages, closing slab |

Weight and color do the rest: titles ink bold, descriptions muted regular. `font-variant-numeric: tabular-nums` on dates and counts. `text-wrap: balance` on heading and display. No italics, no monospace, nothing under 1rem.

## 3. Layout

Unchanged from v1: `22.5rem 1fr` grid from 1024px with a sticky full-height panel; stacked panel in normal flow below 1024px (`full` on home, `compact` elsewhere); content column capped at 60rem and centered in the remaining space at 1920; gutters 1rem / 2rem / 3rem at 375 / 768 / 1280.

Spacing scale (rem): `0.25, 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 9`. Sections are 9 apart from 1024px, 6 below. A section heading sits 2.5 above its content. Radius 6px on plates, buttons, hover fills, the slab. No borders, dividers or shadows.

## 4. The block system

One motif, four uses. A block is a filled square with a 2px gap to its neighbours, square corners, no stroke. Blocks are drawn as inline SVG `<rect>` elements generated at build time by Astro components, so they cost no JS and scale with the layout.

**4a. Block chart (the plate).** Every project and experiment has one. It is a bar chart quantized to squares.
- Frontmatter: `plate: { values: number[] (2 to 16), caption: string, highlight?: number }`. Values are a real series from the project (examples: commits per active day, mean return per quartile, recall and precision, drawdown of strategy vs benchmark, violations caught of planted). The content step chooses them and they must be facts already stated on the project page. `cover` and `coverAlt` are removed from cards and from the schema.
- Geometry: a 24 by 8 cell grid, viewBox `288 x 96`, cells 10 with 2 gap. Each value gets a bar `floor(24 / n) - 1` cells wide with one empty column between bars. Bar height is `max(1, round(|v| / max|v| * 8))` cells. If any value is negative, use 4 rows above and 4 below a middle baseline.
- Color: bars `--accent`, the `highlight` bar `--accent-strong`, plate background `--tint`.
- Plate: tint field, radius 6px, padding 1.5rem, aspect ratio 16:9 on cards. Caption sits top-left inside the plate at body size in ink. The chart is anchored to the bottom. The SVG has `role="img"` and an `aria-label` made from the caption and the values.

**4b. Activity grid.** A 53 by 7 grid of the past year of GitHub contributions, full width of the content column, on the home page.
- Data: `src/data/activity.json` (`{ total, from, to, days: [{ date, level }] }`), written by a small script that calls the GitHub GraphQL API through the `gh` CLI and committed to the repo. The build only reads the file. If the file is absent the section renders nothing.
- Color: level 0 `--tint`, levels 1 and 2 `--accent`, levels 3 and 4 `--accent-strong`. Three steps only, no opacity tricks.
- One line under it at body size, muted: "[total] contributions in the last year". This is content, not a caption under a control.
- This grid is the reserved home of the post-v1 game: a "Play" button will sit beside that line and the falling-block game is played on this grid. v1 renders the grid only.

**4c. Progress blocks.** A row of 12 blocks at the bottom of the panel, desktop only, that fill left to right as the page scrolls (section 6). Decorative, `aria-hidden`.

**4d. Section counts.** Each section heading is followed by its item count in accent, same size, tabular ("Projects 9"). The count is real, read from the collection.

## 5. Components

Every hover and focus change is instant. Focus: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }` everywhere.

**External links.** Every link that leaves the site (socials, GitHub, Substack posts, LinkedIn contact button) has `target="_blank" rel="noopener noreferrer"`, a visible `↗` after the label (`aria-hidden`), and visually hidden text "(opens in a new tab)". No visible helper text.

**Panel.** Background `--tint`, full viewport height on desktop, 2.5rem padding. Top group: name (heading step, links home), role line "I design data and AI products. AI agents build them." (lead, muted; omitted on the home page, where the same sentence is the opening statement), nav. Bottom group: contact button, then all five socials on one wrapping line (GitHub, LinkedIn, X, Substack, Instagram; body, ink, no underline, accent on hover), then the progress blocks. No theme toggle. Must fit 1280x720 without scrolling. Below 1024px it is the page header with the same tint field.

**Nav link.** Lead, ink, no underline. Hover accent. Current page bold and accent with `aria-current="page"`. Order: Projects, Writing, About, Resume.

**Button.** Accent fill, bg-colored bold text, body size, padding `0.75rem 1.25rem`, radius 6px, min height 44px. Hover: accent-strong fill. On the closing slab only, the button inverts: `--bg` fill with ink text.

**Primary contact action.** Unchanged logic. `email` set: "Email me" (`mailto:`) with the address as text. `email` blank (now): "Message me on LinkedIn ↗". One slot, one config value, no layout change when it flips. Later a cal.com "Book a call" link takes the button.

**Prose link.** Accent, 1px underline, offset 0.2em. Hover: accent-strong, 2px underline. Only inside paragraphs and for "All projects" style links.

**Project card.** One `<a>`. No box, no fill. Plate on top (4a), then 1rem gap, title (lead, bold, ink), summary (body, muted), meta line (body, muted): status first if set ("In progress"), then topic, then year, comma separated. No tags on cards. Hover and focus: title turns accent and every bar in the plate turns accent-strong.

**Experiment card.** Same parts, laid out sideways: a 7.5rem square plate on the left (chart only, no caption inside), text on the right (title, summary, meta). Two columns from 1280px, one below. Under 480px the plate goes above the text. Same hover.

**Writing row.** One `<a>` per post, opening Substack in a new tab. Title left (lead, regular, ink, with `↗`), date right (body, muted, tabular) in full: "Aug 14, 2026". Padding `0.75rem 1rem` with matching negative side margin. Hover and focus: tint fill, title accent. Under 768px the date drops below the title.

**Section header.** h2 at heading step, followed by the count (4d). Optional link at the right end of the same line ("All projects", "All writing").

**Closing slab.** A block the full width of the content column, `--accent` fill, radius 6px, padding 4rem 2.5rem (2.5rem 1.5rem under 768px). One sentence at display size in bg-colored text, then the inverted button.

**Footer.** One wrapping line of the same five socials (plus Email when set), body size, muted, no underline, ink on hover.

**Figures on project pages.** At most two per page, each a simple chart (bars, lines, one heatmap). No beeswarm, no multi-panel grids. Max width 40rem, radius 6px. An image marked `invert` in its MDX gets `filter: invert(1) hue-rotate(180deg)` in the dark theme only, so white-background charts sit on the dark page instead of glowing.

**Site config, Writing data.** Unchanged from v1: every handle and URL lives in `src/site.config.ts`; the `writing` collection is filled from the Substack feed at build time, newest first, title, link and date only; a failed or unparsable feed fails the build; zero posts logs a warning and renders nothing; `astro dev` alone fails open with a comment saying why; new posts need a rebuild.

## 6. Scroll-driven moments

CSS only, no JS, no library. All of it sits inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Outside those, every element is in its finished state, so the static page is complete and correct. Only `clip-path` and `transform` are animated. Hover and focus stay instant. No smooth-scroll, no scroll hijacking, no pinned full-screen scenes.

| Moment | Where | Behaviour |
|---|---|---|
| Stacking plates | Every block chart on cards and project pages | The bars are revealed bottom to top as the plate enters the viewport: `clip-path` from `inset(100% 0 0 0)` to `inset(0)`, `animation-timeline: view()`, range `entry 10%` to `cover 35%`, `steps(8, end)` so they rise one row of blocks at a time. Scrolling back up unstacks them |
| Progress blocks | Panel, 1024px and up | The 12 blocks start tint. An accent layer over them is revealed left to right with `animation-timeline: scroll(root)` and `steps(12, end)`, so one block lights for each twelfth of the page |
| Opening statement | Home, 1024px and up | As the first screen scrolls away, the display sentence scales from 1 to 0.92 with origin top left over the first 40vh (`scroll(root)`). Subtle, and it hands the eye to the grid |

Any further scroll moment needs a reason tied to the block motif and the design lead's sign-off. Lighthouse stays 95+ and CLS 0, since nothing animates layout.

## 7. Pages

**Home, top to bottom.**
1. Opening statement at display size: "I design data and AI products. AI agents build them." This is not the h1 (the name in the panel is).
2. Intro paragraph (approved copy) at lead size, ink, max 60ch.
3. Activity grid (4b), 2.5rem below the intro.
4. Projects: header with count and "All projects". Featured cards in two columns from 768px, by `order`. Order now: mm-harness 1, Obsidian Assistant and Felix 2, then the rest as before.
5. Experiments: header with count. Experiment cards.
6. Writing: header with count and "All writing". Three newest rows.
7. Closing slab.
8. Footer.

**`/projects`.** h1 "Projects" at display size. Three text jump links to the topics. Per topic: section header with count, project cards in two columns, then that topic's experiment cards.

**`/projects/[slug]`.** Meta line (topic, year, status; body, muted), h1 at display size, summary at lead size in muted, links row (GitHub when allowed). Then the plate as a full-width band: tint field, padding 2.5rem, the same chart in a 3:1 area with its caption. Body copy max 65ch, ink. h2 (Problem, Approach, Results, What I'd do next) at heading step with 4rem above. Lists use the default disc in muted. Ends with the closing slab.

**`/writing`.** h1, every post as a row, "All posts on Substack ↗" at the end.

**`/about`, `/resume`, `/404`.** Same header pattern. Content is a later step.

## 8. Borrowed from

| Idea | Reference |
|---|---|
| A grid of small squares as the page's signature, and a game played on it | sumitsharma (dither band, snake on the contribution grid) |
| Contribution graph high on the home page, in the site's one accent, with the yearly count | kushchaudhary, falakgala, sumitsharma |
| Muted descriptions against brighter titles; title left, date right | sumitsharma |
| Role line in the accent family directly under the name | falakgala |
| One oversized sentence that says what the person does | ysuria, cindyly |
| Solid colored panel carrying identity and contact | elaya, maximeheckel's blue field |
| Scroll position driving the picture | maximeheckel (scene follows scroll), falakgala (progress bar) |
| Falling-block look for charts and the footer of the page | qray ("blocks" mode) |
| `↗` on rows that leave the site | sumitsharma |
| One strong contact block with a single action | ysuria, shubhu |
| Dark page with a single cold accent | bricelab |

## 9. Not doing

| Not doing | Rule or decision |
|---|---|
| Grey card boxes, borders, dividers, shadows, gradients | No borders, no dividers; v1 lesson |
| Screenshots or notebook plots on cards; beeswarm or multi-panel figures anywhere | One visual system; SJ: "too complicated" |
| Theme toggle, any JS | SJ: follow the system |
| Tags, pills, status badges, tech-logo rows | No pills, no icons |
| A third hue, opacity-made shades, GitHub green | 2 colors, 3 shades |
| Type under 1rem, a fifth size, weights other than 400 and 700, italics, monospace | Type rules |
| Hover transitions, timed animations, reveal-on-load, smooth scroll, pinned scenes, WebGL | Only scroll-driven CSS is allowed |
| Strokes, outlines, illustrations, icon sets | No complex line art. Blocks are filled squares only |
| Helper text under buttons or cards | No micro text |
| Em dashes in copy | No em dashes |
| pulsebuilt.net links, demo links | SJ decision |

## 10. Build checks

- Screenshots at 375, 768, 1280, 1920 in dark and light for home, `/projects`, one project page. No horizontal scroll at 375. Panel fits 1280x720.
- Built CSS has no `transition`, no `border` (other than resets), no `monospace`, and `animation` only inside the `@supports` and reduced-motion guards. Built HTML has no `<script>` except analytics when added.
- With `prefers-reduced-motion: reduce`, and in a browser without scroll timelines, every plate, the progress row and the statement render in their final state.
- Every external link has `target="_blank"`, `rel="noopener noreferrer"` and the hidden new-tab text.
- Every card on the site has a plate. No card renders without one (schema requires `plate`).
- Both themes checked by emulating the system setting. Lighthouse 95+ in all four categories, CLS 0.

## 11. Open question for SJ

Do the square blocks sit inside your "no complex line art" rule? I read them as simple filled shapes carrying real data, not line art. If you disagree, the fallback is plain flat bars in the same plates.
