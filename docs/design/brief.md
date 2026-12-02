# Design brief v4: Bricks, in poster inks

**For SJ, in plain language.** The site becomes a board of colored bricks printed in the inks of the campaign posters you sent: a violet-leaning blue, marigold, vermilion and cream. The page is deep blue, not black, and there is no black anywhere. The side panel is a bright blue column with a block-built "SJ" at the top and a brick column at the bottom that builds up as you scroll down the page. The home page opens with your sentence in very large type sitting on a game-like board: a stack of colored bricks whose skyline is your real GitHub activity week by week, with a few bricks in the air that drop into place as you scroll. Each project is a solid color tile (marigold for AI tooling, vermilion for finance, teal for health and personal data) with a simple block chart on it. The biggest type gets a hard vermilion drop shadow, like the poster lettering. Corners are square everywhere, so the whole site reads as blocks. The game you want later is played on that opening board.

Status: layout, art and components are v3, approved by SJ on 2026-12-01 ("a huge step up", "doesn't look vibecoded"). The palette is v4, rebuilt on 2026-12-02 from three campaign posters SJ supplied (hex values are the coordinator's estimates from those images). v2 and the v3 palette are in git history. SJ on v2: "a better starting point", "still a bit too plain", wants "more art", "more color", "pop". Rules in force: `CLAUDE.md` design rules, with two relaxations from SJ: more than two colors is allowed, and scroll-driven CSS motion is allowed. Square blocks are confirmed fine.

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
| Four pastel-bright hues of equal weight (v3 palette) | SJ: "the color palette needs more work". It had no hierarchy and no source | Palette v4: five poster inks with a hierarchy. Blue is the dark, marigold is the voice, vermilion is the punch, cream and white are the paper. Hard offset shadows on display type, the button, the monogram and hovered tiles |
| Health tiles in poster blue (v4 first pass) | SJ: they blend into the dark page | Health and personal data gets its own ink, peacock teal `#00857A`, with two alternates on the lab page |
| Display face unquestioned | SJ agreed to try faces that suit the poster scheme | Four candidates specified in section 2, compared on a temporary `/lab/` page. Bricolage stays until SJ picks |
| (new in this revision) Piece shapes | The art must be our own, not a copy of an existing game's look | Every piece is a plain rectangle brick: 1x1, 1x2, 2x1, 2x2, 1x3, 3x1. No L, J, S, Z or T shapes, no four-in-a-row piece, and the panel element is a brick meter, not a playfield |

## 1. Color (v4, poster inks)

Six inks. Five are taken from the posters: blue, marigold, vermilion, cream, white. The sixth, peacock teal, was added on 2026-12-02 for the Health topic after blue tiles disappeared on the blue page. Blue also does the job of the dark color, in a deep and a bright strength. There is no black and no grey.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#160F5A` | `#F8E7BA` | Page |
| `--field` | `#231A86` | `#F0D99C` | Row hover, figure mats |
| `--ink` | `#F8E7BA` | `#160F5A` | Text |
| `--muted` | `#BDB3E3` | `#4B4391` | Summaries, dates, meta, footer |
| `--link` | `#F2AB33` | `#3420CC` | Prose links, focus outline |
| `--midnight` | `#160F5A` | same | Deep blue. Text and blocks on marigold, slab button, shadow on vermilion tiles |
| `--chalk` | `#F8E7BA` | same | Cream. Text on the panel and on blue, bricks |
| `--white` | `#FFFFFF` | same | Text and blocks on vermilion only. General tile in the light theme |
| `--ultramarine` | `#3420CC` | same | Poster blue. Panel, hero board, display text and blocks on marigold |
| `--teal` | `#00857A` | same | Topic hue for Health and personal data. Nowhere else |
| `--marigold` | `#F2AB33` | same | Topic hue for AI tooling. Hero statement, closing slab, panel button, bricks |
| `--vermilion` | `#D8321E` | same | Topic hue for Finance and markets. Every hard shadow. Bricks |

Renames from v3 for the builder: `--amber` becomes `--marigold`, `--rose` becomes `--vermilion`, `--ultramarine` keeps its name with a new value, `--blue` and `--mint` are deleted, `--white` is new.

Topic hues: `AI tooling` marigold, `Finance and markets` vermilion, `Health and personal data` teal. Alternates for Health, shown on the lab page so SJ can overrule: rani pink `#D0207F` (white text 5.01; against the dark page 3.36, against cream 4.08) and emerald `#0B8448` (white text 4.76; 3.53 and 3.89). Anything without a topic uses chalk in the dark theme and white in the light theme.

What sits on each field:

| Field | Small text | Display text | Blocks | Hard shadow |
|---|---|---|---|---|
| ultramarine (panel, board) | chalk | marigold | marigold | vermilion |
| marigold (tiles, slab) | midnight | ultramarine | ultramarine | vermilion |
| vermilion (tiles) | white | white | white | midnight |
| teal (tiles) | white | white | white | midnight |
| chalk or white (general tile) | midnight | ultramarine | ultramarine | vermilion |
| page, dark | ink (cream) | ink | n/a | vermilion |
| page, light | ink (deep blue) | ultramarine | n/a | vermilion |

Contrast (WCAG 2.x, computed). Text needs 4.5, large text and graphics 3.0.

| Pair | Ratio |
|---|---|
| Dark: ink on bg / field | 13.70 / 10.96 |
| Dark: muted on bg / field | 8.58 / 6.86 |
| Dark: link on bg / field | 8.52 / 6.81 |
| Light: ink on bg / field | 13.70 / 12.09 |
| Light: muted on bg / field | 6.82 / 6.02 |
| Light: link on bg / field | 7.70 / 6.79 |
| chalk on ultramarine (panel text) | 7.70 |
| marigold on ultramarine (hero statement, blocks) | 4.79 |
| midnight on marigold (text) | 8.52 |
| ultramarine on marigold (display text, blocks) | 4.79 |
| white on vermilion (text, blocks) | 4.78 |
| ultramarine on chalk / white (blocks on the general tile) | 7.70 / 9.44 |
| chalk on midnight (slab button) | 13.70 |
| vermilion on dark page / light page (tile edge, shadow) | 3.52 / 3.90 |
| white on teal (text, blocks) | 4.53 |
| teal on dark page / light page (tile edge) | 3.71 / 3.70 |
| midnight on teal (shadow, graphics) | 3.71 |

Vermilion is the difficult ink. It sits in the middle of the lightness range, so only white passes on it for text (cream is 3.90, deep blue 3.52, both large-text only), and it is too close to both blue (1.98) and marigold (2.42) to carry information against them. So:
- Text on vermilion is always white. Nothing else.
- Vermilion is never a text color anywhere.
- Vermilion as a shadow or as a brick on blue or marigold is decoration. It never encodes data on those fields.
- Where vermilion must be read as a shape (tiles on the page), it passes 3.0 against both page colors.
- Teal and vermilion have almost the same lightness (1.05 against each other), so Finance and Health tiles differ by hue alone. That is acceptable only because the topic name is always written beside the tile; never rely on the two colors to tell topics apart.

Rules of use: hue is never the only signal (the topic name is always written beside it). Flat fills only: no gradients, no opacity-made shades, no blur, no seventh ink, no black, no grey. Theme follows `prefers-color-scheme` only; no toggle, no script.

**Hard shadow (the poster extrude).** Always solid, no blur, always down and to the left.
- Display type only (never heading, lead or body): `text-shadow: -0.02em 0.02em 0 S, -0.04em 0.04em 0 S, -0.06em 0.06em 0 S`, where S is the shadow ink from the table above. Three stacked steps make one solid extrude. In px that is 0.96 / 1.92 / 2.88 at the 3rem minimum and 1.92 / 3.84 / 5.76 at the 6rem maximum.
- Buttons: `box-shadow: -4px 4px 0 S`. On hover and focus the shadow is removed and the button moves `translate(-4px, 4px)`, instantly, so it reads as pressed.
- Card tiles on hover and focus: `box-shadow: -6px 6px 0 S` (S is vermilion, or marigold on vermilion and teal tiles so it shows on the dark page). No shadow at rest.
- Monogram: each letter's cells are drawn twice, a vermilion copy offset 3 units left and 3 down under a marigold copy.
- Nothing else gets a shadow. No shadows on rows, the panel, the board or the slab block itself.

## 2. Type

Bricolage Grotesque 700 for heading and display. Hanken Grotesk 400 and 700 for the rest. Four sizes.

**Display face under trial.** SJ agreed to try a poster face for the display step only (home statement, page titles, slab sentence). Heading, lead and body do not change. Bricolage stays in the build until he picks from the lab page (section 7). All four candidates were confirmed on the Fontsource API on 2026-12-02; each ships a single 400 weight, which counts as Regular under the weight rule. Notes on legibility and shadow are expectations from the letterforms, to be confirmed on the lab page, not measurements.

| Candidate (`@fontsource/...`) | Why it suits the posters | Risk at 3rem on a phone | How the three-step shadow sits |
|---|---|---|---|
| Alfa Slab One (`alfa-slab-one`) | Fat slab, the sturdy end of poster lettering | Low. Wide letters, so the nine-word statement runs to more lines | Cleanly. Blunt slabs and open counters leave room for it |
| Rye (`rye`) | Western Tuscan with spurs, the closest match to the poster wordmark | High. The spurs and inner detail clog at small sizes and tire over a full sentence | Poorly on long text: the shadow fills the notches. Fine on one word |
| Rozha One (`rozha-one`) | Fat face with hairline contrast from an Indian foundry, with Devanagari in the family. Fits "bollywood coded" | Medium. Hairlines get thin, and thinner than the shadow itself | The shadow can outweigh the hairlines. Thick stems carry it well |
| Shrikhand (`shrikhand`) | Heavy slanted sign-painter letter, the most film-poster of the four | Low to medium. Strokes are uniformly heavy; the slant slows reading of a long line | Well. Note the design is slanted by nature, which sits close to the "no italics" rule, so SJ should choose it knowingly |

If a candidate wins: load only its latin 400 file, set display tracking to 0 and line height to 1.05 (these faces are wider and taller than Bricolage), keep the same clamp, and drop Bricolage from the display step (it stays for the heading step).

| Step | Size | Line height | Tracking | Used for |
|---|---|---|---|---|
| body | `1rem` | 1.6 | 0 | Paragraphs, summaries, meta, buttons, footer |
| lead | `1.25rem` | 1.4 | 0 | Nav, card titles, writing titles, intro, role line |
| heading | `2rem` | 1.1 | -0.01em | Name, section headings, h2 on project pages |
| display | `clamp(3rem, 1.5rem + 5.5vw, 6rem)` | 1.0 | -0.02em | Home statement, page titles, slab sentence. Always carries the hard shadow (section 1) |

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
- `tile(filled: boolean[][], seed: number)`: covers the filled cells with rectangular bricks and returns, per cell, a brick id and a hue index (0 marigold, 1 chalk, 2 vermilion). The only brick sizes are 2x2, 1x3, 3x1, 1x2, 2x1 and 1x1 (width by height in cells). Greedy: scan bottom row first, left to right; at each uncovered cell try the sizes largest first, with sizes of equal area in a seeded shuffled order, and take the first that lies wholly on uncovered filled cells; 1x1 always fits. Give each brick the hue least used among already-placed neighbours, so touching bricks differ where three hues allow. A brick that contains the top cell of any column is never vermilion, so the skyline, which is the data, is always drawn in marigold or chalk against the blue.
- Bricks are axis-aligned rectangles only. No L, J, S, Z or T shapes and no brick four cells long, anywhere on the site. This keeps the art our own and not a copy of an existing game's look. Use a small seeded PRNG (mulberry32) so builds are identical.
- No randomness at runtime, and no hand-drawn shapes.

**4a. The hero board (home).** The single bold element of the site.
- A block the full width of the content column, filled `--ultramarine` in both themes, padding 2.5rem (1.5rem under 768px). The display statement sits at its top left in marigold with the vermilion hard shadow, as on the poster. Under it, the board SVG, 52 columns by 12 rows.
- Data: `src/data/activity.json` (already in the repo). Sum each week's contributions. Column height = `round(weekTotal / maxWeekTotal * 8)`, at least 1 for any week with contributions. That region is tiled by the engine. The skyline is real data; piece colors are decoration.
- Six loose bricks (from the same six sizes, at least one 2x2 and one 3x1) float in rows 0 to 3, at seeded columns, in marigold and chalk only. For each, compute at build time how many rows it can fall before touching the stack and write it as `--drop` on the brick.
- Under the board, body size, muted: "[total] contributions in the last year".
- Accessibility: `role="img"`, `aria-label` "Stacked blocks showing weekly GitHub activity over the last year, [total] contributions in all".
- This board is where the post-v1 game will run. v1 ships the art only.

**4b. The panel brick meter.** A scroll meter drawn as a brick column: a fully tiled region 6 columns wide by 9 rows, tiled with seed 2 in marigold, chalk and vermilion (decorative, so vermilion on blue is fine here), sitting at the bottom of the panel, left aligned, cells 24px so it is about 9rem wide and 13.5rem tall (rows are cut from the top if the panel is short). It has no frame and no empty playfield around it. `aria-hidden`. Below 1024px it is replaced by a two-row tiled strip across the bottom edge of the header.

**4c. The monogram.** "SJ" built from cells on a 5 by 5 grid each, one cell column between the letters. Both letters are marigold with the vermilion offset copy (section 1). Shown at the top of the panel above the name (cell 10px). The favicon is the same monogram on ultramarine without the offset copy.

```
S: #####   J: #####
   #....      ...#.
   #####      ...#.
   ....#      #..#.
   #####      .##..
```

## 5. Components

Hover and focus are instant. Focus everywhere: `outline: 2px solid var(--link); outline-offset: 2px` (on ultramarine fields the outline is chalk, on marigold midnight, on vermilion white).

**Outside links.** `target="_blank" rel="noopener noreferrer"` plus visually hidden "(opens in a new tab)". No arrow glyph, no visible helper text.

**Panel.** `--ultramarine` in both themes, chalk text, 2.5rem padding, full height. Order: monogram, name (heading), role line (lead, chalk; omitted on home), nav, contact button, the five socials on one wrapping line (body, chalk, no underline, underline on hover), then the brick meter. Must fit 1280x720: the meter gives up rows first.

**Nav link.** Lead, chalk. Current page: bold, with a single marigold cell (0.75rem square) before the label, `aria-current="page"`. Hover: underline.

**Button.** On the panel and on the page: marigold fill, midnight bold text (8.52), vermilion hard shadow. On the slab: midnight fill, chalk text, vermilion hard shadow. Padding `0.75rem 1.25rem`, min height 44px, radius 0. Hover and focus: pressed state (section 1).

**Primary contact action.** Logic unchanged: "Email me" when `email` is set, "Message me on LinkedIn" while it is blank, one slot, config driven. A cal.com "Book a call" link takes the slot later.

**Prose link.** `--link`, 1px underline. Hover: 2px underline.

**Topic hue.** `AI tooling` marigold, `Finance and markets` vermilion, `Health and personal data` teal. One map in `src/site.config.ts`, which also gives each hue its text, block and shadow ink from the table in section 1.

**Project card.** One `<a>`, no box. Top: a 16:9 tile filled with the topic hue, holding only the block chart in that field's block ink (section 1), anchored bottom left with 1.5rem padding. No caption on the tile (the caption stays in the `aria-label` and on the project page). Below: title (lead, bold, ink), summary (body, muted), meta line (body, muted): a 0.75rem square in the topic hue, then status if set, topic, year. Hover and focus: title takes `--link` and the tile gets its hard shadow (section 1).

**Block chart.** Frontmatter `plate: { kind: 'bars' | 'units', values, caption, highlight? }`.
- `bars`: as v2 (24 by 8 grid, quantized bar heights, 4 rows either side of a baseline when a value is negative).
- `units`: `values: [filled, total]`, drawn as a grid of `total` cells (scaled so the grid is at most 24 by 8) with `filled` of them in the block ink at full size and the rest as quarter-size cells in the same ink (a 5 unit square centered in the cell). Use it when the fact is "n of m" (violations caught, tests passed, recall per hundred).
- Bars use the field's block ink. The `highlight` bar keeps the same fill and gets an offset copy behind it in the field's shadow ink, 2 units left and 2 down. The highlight is an emphasis, not the only carrier of the fact: the values are in the caption and the `aria-label`.

**Experiment card.** Same parts sideways: a 7.5rem square tile in the topic hue on the left, text on the right. Two columns from 1280px.

**Writing row.** Title left (lead, ink), full date right (body, muted, "Aug 14, 2026"). Hover and focus: `--field` fill, title takes `--link`. Opens Substack in a new tab.

**Section header.** h2 (heading) followed by the real count in muted at the same size. Optional link at the right end.

**Closing slab.** Full content width, marigold fill, padding 4rem 2.5rem. One sentence at display size in ultramarine with the vermilion hard shadow, then the midnight button. Its bottom edge carries a two-row tiled strip in ultramarine cells.

**Footer.** One wrapping line of socials, body, muted, underline on hover.

**Project page header.** A band in the topic hue, padding 4rem 2.5rem: meta line, h1 (display, with the hard shadow), summary (lead), in that field's text inks (section 1); then the block chart at 3:1 with its caption above it at body size. Body copy below on the page background, max 65ch. Figures: a figure never repeats what the band chart already shows (so the earnings quartile figure is dropped). At most two simple charts per page, each on a `--field` mat with 1.5rem padding; `invert` flag flips white-background charts in the dark theme.

**Ranked bars (`RankBars.astro`).** A new small component for a labelled ranking, first used for the top ten features of the credit risk model in place of the notebook image. It is not an extension of BlockChart: BlockChart is an unlabelled picture on a tile, this is a readable chart in the body. It reuses the cell geometry (10 unit cells, 2 unit gap) from `src/lib/blocks.ts`.
- Use in MDX: `<RankBars caption="..." unit="..." items={[{ label, value }, ...]} />`. Items are drawn in the order given, largest first. Labels are plain words written for a reader ("Loan sub-grade", not `sub_grade_numeric`); the code name does not appear. Values are the exact figures from the repo.
- Layout: a `<figure>` on a `--field` mat with 1.5rem padding, caption above at body size in ink. Inside, an ordered list, one row per item: label on the left in body ink in a 14rem column, then a horizontal bar of square cells, then the value in body muted with tabular numerals. Bar length is `max(1, round(value / maxValue * 20))` cells. Under 480px the label sits above its bar.
- Ink: cells use `--link`, so they are marigold on the dark field (6.81) and ultramarine on the light field (6.79) with no extra tokens. The first bar gets the vermilion offset copy, 2 units left and 2 down, as decoration. No other colors.
- Accessibility: the list text carries label and value, the cell SVGs are `aria-hidden`.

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

**`/writing`, `/404`.** h1 at display on the page background. The 404 page shows a small tiled board with one rectangle brick that does not fit its gap.

**`/about`.** Content comes from one typed file, `src/data/profile.ts` (`experience`, `education`, `certifications`, each an array, all empty today). A section whose array is empty renders nothing at all: no heading, no placeholder. The page is complete without them.
1. h1 "About" at display.
2. The approved "How I work" paragraph at lead size, max 60ch.
3. The split: two flat panels side by side with no gap, a hard 50/50 cut as on the posters (stacked under 768px). Left, ultramarine, chalk text: heading "I decide", then three short lines: what problem to work on, what the product should do, the calls only I can make. Right, marigold, midnight text: heading "Agents build", then an ordered list of four steps, since this one really is a sequence: write the plan, review the plan, write the code and tests, review the result. Padding 2.5rem. Every line restates the approved paragraph and adds no new claim.
4. Experience, Education, Certifications: each a section header with its count, then rows in the Writing row pattern without the link: left, title in lead bold with the organisation after a comma in regular; right, dates in body muted, tabular ("2024 to 2026"). An optional one-line description sits under the title in body muted.
5. Elsewhere: the five socials as rows, name left, handle right in muted, read from site config. GitHub, X, Instagram and Substack show `@handle`. LinkedIn shows its plain profile slug with no @. Instagram belongs here.
6. Closing slab.

**`/resume`.** Same data file, so the two pages never disagree.
1. h1 "Resume" at display, then the role line at lead.
2. Download action: the page button labelled "Download PDF", linking to `/resume.pdf` with the `download` attribute. It is rendered only when `public/resume.pdf` exists at build time (check with `fs.existsSync` in the page frontmatter). When the file is absent the button and its spacing are absent too.
3. Experience, Education, Certifications sections as on About (each hidden while empty).
4. Selected projects: the featured projects as rows, title left as a link, topic and year right in muted. This section always has content, so the page is never bare.
5. Closing slab.
6. Print: `@media print` hides the panel, brick art, slab and footer, and prints ink on white.

**Open Graph image.** One site-wide image, 1200 by 630 PNG, generated at build time and referenced from every page (`og:image`, `twitter:card` summary_large_image). Layout: ultramarine field. Name at 96px Bricolage 700 in marigold with a 6px three-step vermilion hard shadow, 64px from the top and left. Role line under it at 40px Hanken 400 in chalk. Along the bottom edge, full width, the hero board's brick skyline from the same engine and the same activity data, cells 20px, no loose bricks. Build: an Astro endpoint (`src/pages/og.png.ts`) that composes the picture and rasterizes it. The fonts must come from the repo's Fontsource files, not from system fonts, because the build machine has none of ours. A layout-to-SVG library fed those font files, followed by an SVG rasterizer, is the expected route; the builder verifies the PNG by opening it. Nothing from this ships to the browser.

**`/lab/` (temporary).** A comparison page for SJ, removed before launch. Not linked from anywhere, `<meta name="robots" content="noindex">`, filtered out of the sitemap. Its font imports live in that page file only, so no other page loads them. Uses the normal layout so everything is seen in context. Content, in order:
1. Display faces. One block per face, Bricolage first as the baseline, then Alfa Slab One, Rye, Rozha One, Shrikhand. Each block has the face name as a section header and three samples at the display step with the real hard shadow: the home statement in marigold on an ultramarine field; the word "About" on the page background in the page's display ink; the closing-slab sentence in ultramarine on a marigold field.
2. Health colors. Three project cards side by side using the same sample block chart and the title "Health and personal data": teal `#00857A`, rani pink `#D0207F`, emerald `#0B8448`, each labelled with its name and hex in the card title line.
SJ checks it in both themes by switching his system setting, and at phone width.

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

Black or grey anywhere; gradients, glows, blurred shadows; hard shadows beyond the four uses in section 1; a sixth ink; vermilion as a text color; borders and dividers; rounded corners; photos or notebook plots on cards; captions on card tiles; arrow glyphs on links; pills, badges, icon sets, tech logos; all-caps labels; text under 1rem; a fifth type size; weights other than 400 and 700; italics; monospace or pixel fonts; a theme toggle; any shipped JS; hover transitions or timed animation; em dashes; pulsebuilt.net or demo links.

## 10. Build checks

- Screenshots at 375, 768, 1280, 1920, dark and light: home top, home scrolled twice, `/projects`, one project page of each topic hue. No horizontal scroll at 375. Panel fits 1280x720.
- Two builds in a row produce byte-identical art (seeded).
- Board skyline matches the weekly sums in `activity.json` (spot check three columns).
- Reduced motion and no-support cases show the static states in section 6.
- Built CSS: no `transition`, no `border-radius` above 0, no `border` beyond resets, `animation` only inside the guards. Built HTML: no `<script>`.
- Every outside link has the new-tab attributes and hidden text. Every card has a plate.
- Lighthouse 95+ in all four categories, CLS 0. Check contrast of every text pair against section 1.
- Before launch: `/lab/` is deleted, absent from `dist/` and the sitemap, and the font packages for the faces SJ did not choose are uninstalled.
- `/lab/` fonts are requested on `/lab/` only (check the network panel on the home page).
- No text is set in vermilion, and no text other than white sits on vermilion. No `#000`, no grey, no blur radius in built CSS.
- `/about` and `/resume` are screenshotted with the profile data empty and with two sample rows per section (samples deleted before commit). `/resume` is built once with and once without `public/resume.pdf`.
- The Open Graph PNG is 1200 by 630, opens, and shows the name in Bricolage.

## 11. Open questions for SJ

None block the build.

1. Display typeface: pick one of the five on `/lab/` (Bricolage as it is, Alfa Slab One, Rye, Rozha One, Shrikhand). My lean is Alfa Slab One for the sentence-length headline, since it is the only poster face I expect to stay easy to read at phone size. Shrikhand is the boldest choice and is slanted by design.
2. Health color: teal is my pick. Rani pink and emerald are on the same page if you prefer one.
3. The other two topic colors (marigold for AI tooling, vermilion for finance) are my assignment and trivial to swap.
