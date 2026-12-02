# Design brief v3: Bricks, in color

**For SJ, in plain language.** The site becomes a board of colored bricks in four colors. The page is deep blue, not black. The side panel is a bright blue column with a block-built "SJ" at the top and a brick column at the bottom that builds up as you scroll down the page. The home page opens with your sentence in very large type sitting on a game-like board: a stack of colored bricks whose skyline is your real GitHub activity week by week, with a few bricks in the air that drop into place as you scroll. Each project is a solid color tile (pink for AI tooling, yellow for finance, green for health and personal data) with a simple block chart on it. Corners are square everywhere, so the whole site reads as blocks. The game you want later is played on that opening board.

Status: replaces v2 (in git history). SJ on v2: "a better starting point", "still a bit too plain", wants "more art", "more color", "pop". Rules in force: `CLAUDE.md` design rules, with two relaxations from SJ: more than two colors is allowed, and scroll-driven CSS motion is allowed. Square blocks are confirmed fine.

## 0. What changed from v2 and why

I reviewed the live page at 1280 and 375 in both themes. What I saw, and the fix:

| v2 as rendered | Problem | v3 |
|---|---|---|
| Near-black page, one periwinkle accent | The most common generated-site look there is. Color existed in one hue only | Deep blue page, bright blue panel, four block hues. Color carries meaning: each topic owns a hue |
| Every plate the same indigo with the same bar chart | Eleven near-identical tiles. Data, but not art | Plates are solid topic-color tiles with dark blocks. Two chart kinds. Captions leave the cards |
| Activity grid as a thin strip under the intro | The best idea on the page was the smallest thing on it | It becomes the hero: a board of stacked colored bricks with the weekly activity as its skyline |
| Panel: a large empty slab with twelve grey squares | Dead space. The scroll effect was barely visible | A brick column in the panel that builds up as the page scrolls. A block-built "SJ" on top |
| Headline large but inert | Type was only delivering copy | Headline grows to 6rem, tighter, and sits inside the board with the pieces |
| Arrow glyph after every outside link | Template chrome, and noisy in the panel | Removed. New-tab links are announced to screen readers only |
| Stacking animation on every card, shrinking headline | Scattered effects | Two scroll moments only, both about bricks landing |
| 6px rounded corners | Fought the block motif | Radius 0 everywhere |
| (new in this revision) Piece shapes | The art must be our own, not a copy of an existing game's look | Every piece is a plain rectangle brick: 1x1, 1x2, 2x1, 2x2, 1x3, 3x1. No L, J, S, Z or T shapes, no four-in-a-row piece, and the panel element is a brick meter, not a playfield |

## 1. Color

Named tokens. `midnight`, `chalk`, `ultramarine` and the four hues are the same in both themes. Only page, field, text, muted and link flip.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#12163B` | `#ECEEFB` | Page |
| `--field` | `#1C2256` | `#DADFFA` | Row hover, figure mats |
| `--ink` | `#F2EEDF` | `#12163B` | Text |
| `--muted` | `#B3B7D6` | `#4A4F78` | Summaries, dates, meta, footer |
| `--link` | `#8FA6FF` | `#2438C8` | Prose links, focus outline, current-page marker |
| `--midnight` | `#12163B` | same | Blocks and text on hue tiles, board background in light theme, button on the slab |
| `--chalk` | `#F2EEDF` | same | Text on the panel and on midnight |
| `--ultramarine` | `#2438C8` | same | Panel. Highlight bar on tiles |
| `--blue` | `#8FA6FF` | same | Block hue: writing and general |
| `--rose` | `#FF7EB6` | same | Block hue: AI tooling |
| `--amber` | `#FFC53D` | same | Block hue: Finance and markets. Closing slab |
| `--mint` | `#5EE0B0` | same | Block hue: Health and personal data |

Board background: `--field` in dark, `--midnight` in light (the board is always a dark screen).

Contrast (WCAG 2.x, computed). Text pairs need 4.5, graphics 3.0.

| Pair | Ratio |
|---|---|
| Dark: ink on bg / field | 15.01 / 12.79 |
| Dark: muted on bg / field | 8.86 / 7.55 |
| Dark: link on bg / field | 7.53 / 6.42 |
| Light: ink on bg / field | 15.11 / 13.22 |
| Light: muted on bg / field | 6.79 / 5.94 |
| Light: link on bg / field | 7.35 / 6.43 |
| chalk on ultramarine (panel text) | 7.30 |
| midnight on amber / mint / rose / blue (text and blocks on tiles) | 11.05 / 10.61 / 7.40 / 7.53 |
| amber / mint / rose / blue blocks on the dark board field | 9.42 / 9.04 / 6.31 / 6.42 |
| amber / mint / rose blocks on ultramarine (panel brick meter, graphics) | 5.38 / 5.16 / 3.60 |
| ultramarine highlight bar on amber / mint / rose / blue (graphics) | 5.38 / 5.16 / 3.60 / 3.66 |
| chalk on midnight (slab button) | 15.01 |

Rules of use: hue is never the only signal (the topic name is always written next to it). Hues are used as fills, never as text color in the light theme. No gradients, no opacity-made shades, no fifth hue. Theme follows `prefers-color-scheme` only; no toggle, no script.

## 2. Type

Bricolage Grotesque 700 for heading and display. Hanken Grotesk 400 and 700 for the rest. Four sizes.

| Step | Size | Line height | Tracking | Used for |
|---|---|---|---|---|
| body | `1rem` | 1.6 | 0 | Paragraphs, summaries, meta, buttons, footer |
| lead | `1.25rem` | 1.4 | 0 | Nav, card titles, writing titles, intro, role line |
| heading | `2rem` | 1.1 | -0.01em | Name, section headings, h2 on project pages |
| display | `clamp(3rem, 1.5rem + 5.5vw, 6rem)` | 0.95 | -0.03em | Home statement, page titles, slab sentence |

Display and heading use `text-wrap: balance`. Dates and counts use tabular numerals. Nothing under 1rem, no italics, no monospace, no all-caps labels.

## 3. Layout

Grid and breakpoints are unchanged (panel `22.5rem`, sticky, from 1024px; stacked header below; content column max 60rem). Radius is 0 on everything. Spacing scale (rem): `0.25, 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 9`. Sections 9 apart from 1024px, 6 below. Content is left aligned throughout.

```
1280 home, first screen
+----------------+--------------------------------------------+
| [S][J] blocks  |  +--------------------------------------+  |
| Shreyas        |  | I design data and                    |  |
| Jejurkar       |  | AI products. AI          [] []       |  |
|                |  | agents build them.     [][]   []     |  |
| Projects       |  |                           [][][]     |  |
| Writing        |  |        []                            |  |
| About          |  |  []   [][]      [][]        []  [][] |  |
| Resume         |  | [][][][][][] [][][][][] [][][][][][] |  |
|                |  +--------------------------------------+  |
| [Message me]   |  4,813 contributions in the last year      |
| GitHub LinkedIn|                                            |
| X Substack IG  |  Intro paragraph ...                       |
| [][]  bricks   |                                            |
| [][][][]       |  Projects 9                   All projects |
+----------------+--------------------------------------------+
```

## 4. The art: one tiling engine, three places

All art is inline SVG made of `<rect>` cells, generated at build time in Astro. No JS reaches the browser. A cell is 10 units with a 2 unit gap, no stroke, no rounding.

**Engine: `src/lib/blocks.ts`.**
- `tile(filled: boolean[][], seed: number)`: covers the filled cells with rectangular bricks and returns, per cell, a brick id and a hue index (0 blue, 1 rose, 2 amber, 3 mint). The only brick sizes are 2x2, 1x3, 3x1, 1x2, 2x1 and 1x1 (width by height in cells). Greedy: scan bottom row first, left to right; at each uncovered cell try the sizes largest first, with sizes of equal area in a seeded shuffled order, and take the first that lies wholly on uncovered filled cells; 1x1 always fits. Give each brick the hue least used among already-placed neighbours, so touching bricks differ.
- Bricks are axis-aligned rectangles only. No L, J, S, Z or T shapes and no brick four cells long, anywhere on the site. This keeps the art our own and not a copy of an existing game's look. Use a small seeded PRNG (mulberry32) so builds are identical.
- No randomness at runtime, and no hand-drawn shapes.

**4a. The hero board (home).** The single bold element of the site.
- A block the full width of the content column: board background, padding 2.5rem (1.5rem under 768px). The display statement sits at its top left in chalk (dark theme: ink). Under it, the board SVG, 52 columns by 12 rows.
- Data: `src/data/activity.json` (already in the repo). Sum each week's contributions. Column height = `round(weekTotal / maxWeekTotal * 8)`, at least 1 for any week with contributions. That region is tiled by the engine. The skyline is real data; piece colors are decoration.
- Six loose bricks (from the same six sizes, at least one 2x2 and one 3x1) float in rows 0 to 3, at seeded columns, one of each hue at least. For each, compute at build time how many rows it can fall before touching the stack and write it as `--drop` on the brick.
- Under the board, body size, muted: "[total] contributions in the last year".
- Accessibility: `role="img"`, `aria-label` "Stacked blocks showing weekly GitHub activity over the last year, [total] contributions in all".
- This board is where the post-v1 game will run. v1 ships the art only.

**4b. The panel brick meter.** A scroll meter drawn as a brick column: a fully tiled region 6 columns wide by 9 rows, tiled with seed 2, sitting at the bottom of the panel, left aligned, cells 24px so it is about 9rem wide and 13.5rem tall (rows are cut from the top if the panel is short). It has no frame and no empty playfield around it. `aria-hidden`. Below 1024px it is replaced by a two-row tiled strip across the bottom edge of the header.

**4c. The monogram.** "SJ" built from cells on a 5 by 5 grid each, one cell column between the letters. S is amber, J is mint. Shown at the top of the panel above the name (cell 10px), and used as the favicon on midnight.

```
S: #####   J: #####
   #....      ...#.
   #####      ...#.
   ....#      #..#.
   #####      .##..
```

## 5. Components

Hover and focus are instant. Focus everywhere: `outline: 2px solid var(--link); outline-offset: 2px` (on the panel and on hue tiles the outline is chalk and midnight respectively).

**Outside links.** `target="_blank" rel="noopener noreferrer"` plus visually hidden "(opens in a new tab)". No arrow glyph, no visible helper text.

**Panel.** `--ultramarine` in both themes, chalk text, 2.5rem padding, full height. Order: monogram, name (heading), role line (lead, chalk; omitted on home), nav, contact button, the five socials on one wrapping line (body, chalk, no underline, underline on hover), then the brick meter. Must fit 1280x720: the meter gives up rows first.

**Nav link.** Lead, chalk. Current page: bold, with a single amber cell (0.75rem square) before the label, `aria-current="page"`. Hover: underline.

**Button.** On the panel: chalk fill, midnight bold text. On the page: `--link` fill with `--bg` text. On the slab: midnight fill, chalk text. Padding `0.75rem 1.25rem`, min height 44px, radius 0. Hover: fill and text swap.

**Primary contact action.** Logic unchanged: "Email me" when `email` is set, "Message me on LinkedIn" while it is blank, one slot, config driven. A cal.com "Book a call" link takes the slot later.

**Prose link.** `--link`, 1px underline. Hover: 2px underline.

**Topic hue.** `AI tooling` rose, `Finance and markets` amber, `Health and personal data` mint. One map in `src/site.config.ts`. Anything without a topic uses blue.

**Project card.** One `<a>`, no box. Top: a 16:9 tile filled with the topic hue, holding only the block chart in midnight, anchored bottom left with 1.5rem padding. No caption on the tile (the caption stays in the `aria-label` and on the project page). Below: title (lead, bold, ink), summary (body, muted), meta line (body, muted): a 0.75rem square in the topic hue, then status if set, topic, year. Hover and focus: title takes `--link`, the tile's blocks switch to ultramarine.

**Block chart.** Frontmatter `plate: { kind: 'bars' | 'units', values, caption, highlight? }`.
- `bars`: as v2 (24 by 8 grid, quantized bar heights, 4 rows either side of a baseline when a value is negative).
- `units`: `values: [filled, total]`, drawn as a grid of `total` cells (scaled so the grid is at most 24 by 8) with `filled` of them midnight and the rest ultramarine at the same size. Use it when the fact is "n of m" (violations caught, tests passed, recall per hundred).
- Bars are midnight; the `highlight` bar is ultramarine.

**Experiment card.** Same parts sideways: a 7.5rem square tile in the topic hue on the left, text on the right. Two columns from 1280px.

**Writing row.** Title left (lead, ink), full date right (body, muted, "Aug 14, 2026"). Hover and focus: `--field` fill, title takes `--link`. Opens Substack in a new tab.

**Section header.** h2 (heading) followed by the real count in muted at the same size. Optional link at the right end.

**Closing slab.** Full content width, amber fill, padding 4rem 2.5rem. One sentence at display size in midnight, then the midnight button. Its bottom edge carries a two-row tiled strip in midnight cells.

**Footer.** One wrapping line of socials, body, muted, underline on hover.

**Project page header.** A band in the topic hue, padding 4rem 2.5rem: meta line, h1 (display), summary (lead), all midnight; then the block chart at 3:1 with its caption above it at body size. Body copy below on the page background, max 65ch. Figures: at most two simple charts per page, each on a `--field` mat with 1.5rem padding; `invert` flag flips white-background charts in the dark theme.

**Site config and Writing data.** Unchanged from v2.

## 6. Scroll moments

Two, both CSS only, inside `@supports (animation-timeline: scroll())` and `@media (prefers-reduced-motion: no-preference)`. Without support or with reduced motion the art is static and complete.

| Moment | Behaviour | Static state |
|---|---|---|
| Bricks land (hero board) | Each loose brick moves down by its own `--drop` rows, `transform: translateY(calc(var(--drop) * 12px))` in SVG units, `animation-timeline: scroll(root)`, range 0 to 60vh, `steps(var(--drop))` so it falls a row at a time. Bricks get staggered ranges (0 to 30vh, 10 to 40vh, and so on) so they land one after another | Bricks in the air, as drawn |
| Meter builds (panel, 1024px and up) | The brick meter is revealed bottom to top with `clip-path`, `scroll(root)` over the whole page, `steps(9)`. At the top of the page two rows show; at the end all nine | Bottom three rows visible |

Nothing else moves. No per-card entrances, no hover transitions, no smooth scroll, no pinned scenes.

## 7. Pages

**Home.** Hero board with the statement inside it (4a), activity line, intro paragraph (lead, max 60ch), Projects (count, "All projects", featured cards in two columns by `order`), Experiments, Writing (three newest), closing slab, footer.

**`/projects`.** h1 at display. Per topic: a section header with the topic's hue square before the name and the count after, cards, then that topic's experiment cards.

**`/projects/[slug]`.** Hue band header, body, closing slab.

**`/writing`, `/about`, `/resume`, `/404`.** h1 at display on the page background. The 404 page shows a small tiled board with one rectangle brick that does not fit its gap.

## 8. Borrowed from

| Idea | Reference |
|---|---|
| Pixel and dither art as the site's face; a game living in the activity data | sumitsharma (dither band, pixel portrait, snake on the contribution grid) |
| Blocks that stack along the bottom, as an idea only (our bricks are plain rectangles) | qray (footer "blocks" mode) |
| Activity graph high on the home page with the yearly count | kushchaudhary, falakgala, sumitsharma |
| A saturated blue field as the dominant color, not black | maximeheckel (blue blueprint page), shubhu (electric blue hero) |
| Scroll position driving the picture | maximeheckel |
| Bright, differently colored project tiles in a grid | shubhu (lime and coral cards), ysuria, elaya |
| One oversized sentence that says what the person does | ysuria, cindyly |
| A fixed panel with identity and contact | elaya, tomjohn |
| A playful object as the hero | cindyly (the toy), shubhu (pixel Mona Lisa) |
| Dark screen with bright signal colors, a counter and a grid | bricelab |

## 9. Not doing

Grey or near-black page; gradients, glows, shadows; borders and dividers; rounded corners; photos or notebook plots on cards; captions on card tiles; arrow glyphs on links; pills, badges, icon sets, tech logos; all-caps labels; text under 1rem; a fifth type size; weights other than 400 and 700; italics; monospace or pixel fonts; a theme toggle; any shipped JS; hover transitions or timed animation; em dashes; pulsebuilt.net or demo links.

## 10. Build checks

- Screenshots at 375, 768, 1280, 1920, dark and light: home top, home scrolled twice, `/projects`, one project page of each topic hue. No horizontal scroll at 375. Panel fits 1280x720.
- Two builds in a row produce byte-identical art (seeded).
- Board skyline matches the weekly sums in `activity.json` (spot check three columns).
- Reduced motion and no-support cases show the static states in section 6.
- Built CSS: no `transition`, no `border-radius` above 0, no `border` beyond resets, `animation` only inside the guards. Built HTML: no `<script>`.
- Every outside link has the new-tab attributes and hidden text. Every card has a plate.
- Lighthouse 95+ in all four categories, CLS 0. Check contrast of every text pair against section 1.

## 11. Open questions for SJ

None block the build. Topic colors (pink for AI tooling, yellow for finance, green for health and personal data) are my assignment and trivial to swap.
