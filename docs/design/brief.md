# Design brief v4: Bricks, in poster inks

**For SJ, in plain language.** The site becomes a board of colored bricks printed in the inks of the campaign posters you sent: a violet-leaning blue, marigold, vermilion and cream. The page is deep blue, not black, and there is no black anywhere. The side panel is a bright blue column with a block-built "SJ" at the top and a brick column at the bottom that builds up as you scroll down the page. The home page opens with your sentence in very large type sitting on a game-like board: a stack of colored bricks whose skyline is your real GitHub activity week by week, with a few bricks in the air that drop into place as you scroll. Each project is a solid color tile (marigold for AI tooling, vermilion for finance, teal for health and personal data) with a simple block chart on it. The biggest type is set in Rozha One, a fat poster face, with a hard vermilion drop shadow like the poster lettering. Corners are square everywhere, so the whole site reads as blocks. The game you want later is played on that opening board.

Status: layout, art and components are v3, approved by SJ on 2026-12-01 ("a huge step up", "doesn't look vibecoded"). The palette is v4, rebuilt on 2026-12-02 from three campaign posters SJ supplied (hex values are the coordinator's estimates from those images). v2 and the v3 palette are in git history. SJ on v2: "a better starting point", "still a bit too plain", wants "more art", "more color", "pop". Rules in force: `CLAUDE.md` design rules, with two relaxations from SJ: more than two colors is allowed, and scroll-driven CSS motion is allowed. Square blocks are confirmed fine.

## 0. What changed from v2 and why

I reviewed the live page at 1280 and 375 in both themes. What I saw, and the fix:

| v2 as rendered | Problem | v3 |
|---|---|---|
| Near-black page, one periwinkle accent | The most common generated-site look there is. Color existed in one hue only | Deep blue page, bright blue panel, four block hues. Color carries meaning: each topic owns a hue |
| Every plate the same indigo with the same bar chart | Eleven near-identical tiles. Data, but not art | Plates are solid topic-color tiles with dark blocks. Two chart kinds. Captions leave the cards |
| Activity grid as a thin strip under the intro | The best idea on the page was the smallest thing on it | It becomes the hero: a board of stacked colored bricks with the weekly activity as its skyline |
| Panel: a large empty slab with twelve gray squares | Dead space. The scroll effect was barely visible | A brick column in the panel that builds up as the page scrolls. A block-built "SJ" on top |
| Headline large but inert | Type was only delivering copy | Headline grows to the full display size (section 2) and sits inside the board with the pieces |
| Arrow glyph after every outside link | Template chrome, and noisy in the panel | Removed. New-tab links are announced to screen readers only |
| Stacking animation on every card, shrinking headline | Scattered effects | Two scroll moments only, both about bricks landing |
| 6px rounded corners | Fought the block motif | Radius 0 everywhere |
| Four pastel-bright hues of equal weight (v3 palette) | SJ: "the color palette needs more work". It had no hierarchy and no source | Palette v4: five poster inks with a hierarchy. Blue is the dark, marigold is the voice, vermilion is the punch, cream and white are the paper. Hard offset shadows on display type, the button, the monogram and hovered tiles |
| Health tiles in poster blue (v4 first pass) | SJ: they blend into the dark page | Health and personal data gets its own ink, peacock teal `#00857A`. SJ confirmed teal |
| Display face unquestioned | SJ agreed to try faces that suit the poster scheme | Five faces were compared on a temporary `/lab/` page. SJ chose Rozha One, with Bricolage Grotesque as the fallback. The lab page is deleted |
| (new in this revision) Piece shapes | The art must be our own, not a copy of an existing game's look | Every piece is a plain rectangle brick: 1x1, 1x2, 2x1, 2x2, 1x3, 3x1. No L, J, S, Z or T shapes, no four-in-a-row piece, and the panel element is a brick meter, not a playfield |

## 1. Color (v4, poster inks)

Six inks. Five are taken from the posters: blue, marigold, vermilion, cream, white. The sixth, peacock teal, was added on 2026-12-02 for the Health topic after blue tiles disappeared on the blue page. Blue also does the job of the dark color, in a deep and a bright strength. There is no black and no gray.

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

Topic hues: `AI tooling` marigold, `Finance and markets` vermilion, `Health and personal data` teal. Anything without a topic uses chalk in the dark theme and white in the light theme.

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

Rules of use: hue is never the only signal (the topic name is always written beside it). Flat fills only: no gradients, no opacity-made shades, no blur, no seventh ink, no black, no gray. Theme follows `prefers-color-scheme` only; no toggle, no script.

**Hard shadow (the poster extrude).** Always solid, no blur, always down and to the left.
- Display type only (never heading, lead or body): `text-shadow: -0.015em 0.015em 0 S, -0.03em 0.03em 0 S`, where S is the shadow ink from the table above. Two stacked steps make one solid extrude of 0.03em, half the depth used for Bricolage, because Rozha One has hairlines and a deeper shadow would be thicker than the strokes it sits behind. In px that is 0.54 / 1.08 at the 2.25rem minimum and 1.32 / 2.64 at the 5.5rem maximum.
- Buttons: `box-shadow: -4px 4px 0 S`. On hover and focus the shadow is removed and the button moves `translate(-4px, 4px)`, instantly, so it reads as pressed.
- Card tiles on hover and focus: `box-shadow: -6px 6px 0 S` (S is vermilion, or marigold on vermilion and teal tiles so it shows on the dark page). No shadow at rest.
- Logo: the letters are drawn twice, a vermilion copy offset down and to the left (about 7% of the letter height) under the marigold letters.
- Nothing else gets a shadow. No shadows on rows, the panel, the board or the slab block itself.

## 2. Type

Rozha One 400 for display. Bricolage Grotesque 700 for heading. Hanken Grotesk 400 and 700 for the rest. Four sizes.

**Display face: Rozha One 400** (`@fontsource/rozha-one`, latin subset), chosen by SJ on 2026-12-02, with Bricolage Grotesque as the fallback.
- Stack for the display step: `font-family: "Rozha One", "Bricolage Grotesque", system-ui, sans-serif; font-weight: 400; font-synthesis: none`. If Rozha fails to load, the already-loaded Bricolage 700 file renders the text.
- Rozha One is used at the display step only: the home statement, page titles (h1) and the closing-slab sentence, plus the name on the Open Graph image, which is the same kind of poster line. Everything at the heading step stays Bricolage Grotesque 700: the name in the panel, section headers such as "Projects 9", and h2 on project pages. Hanken Grotesk is unchanged.
- Four font files in total now (Hanken 400 and 700, Bricolage 700, Rozha 400). Preload Hanken 400 and Rozha 400.

**No broken words.** Measured in Rozha One on the preview, the widest word in any current title is "Adversarially" at 6.33em ("Experiments" 5.97em, "mm-harness" 5.95em, "products." 4.42em). The display size is therefore tied to the width of the content column, not the viewport, so that word always fits inside a padded block:
- `main` (the content column) gets `container-type: inline-size`.
- Display size: `clamp(2.25rem, 1rem + 5vw, 5.5rem)` as the base, overridden inside `@supports (font-size: 1cqi)` by `clamp(2.25rem, 12.6cqi, 5.5rem)`.
- Resulting sizes and the room for the widest word: 375px wide, 43.2px type, word 274px in 295px; 768px, 88px, 557px in 656px; 1024px, 79.6px, 504px in 552px; 1280px, 88px, 557px in 744px. The Bricolage fallback (6.47em for the same word) also fits at every width.
- On display text: `hyphens: none; word-break: normal; overflow-wrap: break-word; text-wrap: balance`. Words wrap only at spaces and existing hyphens; `overflow-wrap` is a last resort for a future word longer than 13 characters and should never trigger with current content.

| Step | Size | Line height | Tracking | Used for |
|---|---|---|---|---|
| body | `1rem` | 1.6 | 0 | Paragraphs, summaries, meta, buttons, footer |
| lead | `1.25rem` | 1.4 | 0 | Nav, card titles, writing titles, intro, role line |
| heading | `2rem` | 1.1 | -0.01em | Name, section headings, h2 on project pages |
| display | `clamp(2.25rem, 12.6cqi, 5.5rem)` (see above) | 1.05 | 0 | Rozha One 400. Home statement, page titles, slab sentence. Always carries the hard shadow (section 1) |

Display and heading use `text-wrap: balance`. Dates and counts use tabular numerals. Nothing under 1rem, no italics, no monospace, no all-caps labels.

## 3. Layout

Grid and breakpoints are unchanged (panel `22.5rem`, sticky, from 1024px; stacked header below; content column max 60rem). The stacked header below 1024px is the compact panel (every page, home included): logo (1.5rem tall) and name on one row, the nav row, the "Email me" button, then the brick strip. The hello@ line and the social links row are hidden there (they stay in the footer, the closing slab and About "Elsewhere"); the sidebar from 1024px is unchanged. On a 375x667 phone the first content sits at about 270px, not below the fold. Every link is a tap target of at least 44x44 CSS px (padding or min size, type size unchanged), with at least 0.5rem between neighbors that wrap. Radius is 0 on everything. Spacing scale (rem): `0.25, 0.5, 0.75, 1, 1.5, 2.5, 4, 6, 9`. Sections 9 apart from 1024px, 6 below. Content is left aligned throughout.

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

## 4. The art: one tiling engine, two places

All art is inline SVG made of `<rect>` cells, generated at build time in Astro. No JS reaches the browser. A cell is 10 units with a 2 unit gap, no stroke, no rounding.

**Engine: `src/lib/blocks.ts`.**
- `tile(filled: boolean[][], seed: number)`: covers the filled cells with rectangular bricks and returns, per cell, a brick id and a hue index (0 marigold, 1 chalk, 2 vermilion). The only brick sizes are 2x2, 1x3, 3x1, 1x2, 2x1 and 1x1 (width by height in cells). Greedy: scan bottom row first, left to right; at each uncovered cell try the sizes largest first, with sizes of equal area in a seeded shuffled order, and take the first that lies wholly on uncovered filled cells; 1x1 always fits. Give each brick the hue least used among already-placed neighbors, so touching bricks differ where three hues allow. A brick that contains the top cell of any column is never vermilion, so the skyline, which is the data, is always drawn in marigold or chalk against the blue.
- Bricks are axis-aligned rectangles only. No L, J, S, Z or T shapes and no brick four cells long, anywhere on the site. This keeps the art our own and not a copy of an existing game's look. Use a small seeded PRNG (mulberry32) so builds are identical.
- No randomness at runtime, and no hand-drawn shapes.

**4a. The hero board (home).** The single bold element of the site.
- A block the full width of the content column, filled `--ultramarine` in both themes, padding 2.5rem (1.5rem under 768px). The display statement sits at its top left in marigold with the vermilion hard shadow, as on the poster. Under it, the board SVG, 52 columns by 12 rows.
- Data: `src/data/activity.json` (already in the repo). Sum each week's contributions. Column height = `round(weekTotal / maxWeekTotal * 8)`, at least 1 for any week with contributions. That region is tiled by the engine. The skyline is real data; piece colors are decoration.
- Six loose bricks (from the same six sizes, at least one 2x2 and one 3x1) float in rows 0 to 3, at seeded columns, in marigold and chalk only. For each, compute at build time how many rows it can fall before touching the stack and write it as `--drop` on the brick.
- Under the board, body size, muted: "[total] contributions in the last year".
- Accessibility: `role="img"`, `aria-label` "Stacked blocks showing weekly GitHub activity over the last year, [total] contributions in all".
- This board is the playfield of the game, Backfill (section 12). Until the visitor presses Play it is static art.

**4b. The panel brick meter.** A scroll meter drawn as a brick column: a fully tiled region 6 columns wide by 9 rows, tiled with seed 2 in marigold, chalk and vermilion (decorative, so vermilion on blue is fine here), sitting at the bottom of the panel, left aligned, cells 24px so it is about 9rem wide and 13.5rem tall (rows are cut from the top if the panel is short). It has no frame and no empty playfield around it. `aria-hidden`. Below 1024px it is replaced by a two-row tiled strip across the bottom edge of the header.

## 5. Components

Hover and focus are instant. Focus everywhere: `outline: 2px solid var(--link); outline-offset: 2px` (on ultramarine fields the outline is chalk, on marigold midnight, on vermilion white).

**Outside links.** `target="_blank" rel="noopener noreferrer"` plus visually hidden "(opens in a new tab)". No arrow glyph, no visible helper text.

**Logo.** SJ's serif "SJ", traced from his image. It is the one artwork the engine does not draw. The geometry lives in `src/lib/logo.ts`. The originals, the standalone SVGs and the 1024px exports live in `docs/design/logo/`. The shadow version (marigold letters over the vermilion copy, section 1) goes in the panel, 61px tall from 1024px and 1.5rem tall below, and in the apple touch icon. The flat version goes in the favicons, on ultramarine at 90% of the canvas width, because at 16 and 32px the offset copy only blurs the letters. The 1024px exports pad the letters to sit well inside a circle crop (GitHub and cal.com avatars).

**Panel, compact (below 1024px).** One flex-wrapping block, 1.5rem vertical and 1rem side padding. Rows: logo (1.5rem tall) and name; nav (4 links, 1rem apart, wrapping with 0.5rem between rows); the "Email me" button; the two-row brick strip across the bottom edge. No role line, no hello@ text, no social links, no meter. Same markup on every page, so home and inner pages match.

**Panel.** `--ultramarine` in both themes, chalk text, 2.5rem padding, full height. From 1024px only. Order: logo, name (heading), role line (lead, chalk; omitted on home), nav, contact button, the five socials on one wrapping line (body, chalk, no underline, underline on hover), then the brick meter. Must fit 1280x720: the meter gives up rows first.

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

**Ranked bars (`RankBars.astro`).** A new small component for a labeled ranking, first used for the top ten features of the credit risk model in place of the notebook image. It is not an extension of BlockChart: BlockChart is an unlabeled picture on a tile, this is a readable chart in the body. It reuses the cell geometry (10 unit cells, 2 unit gap) from `src/lib/blocks.ts`.
- Use in MDX: `<RankBars caption="..." unit="..." items={[{ label, value }, ...]} />`. Items are drawn in the order given, largest first. Labels are plain words written for a reader ("Loan sub-grade", not `sub_grade_numeric`); the code name does not appear. Values are the exact figures from the repo.
- Layout: a `<figure>` on a `--field` mat with 1.5rem padding, caption above at body size in ink. Inside, an ordered list, one row per item: label on the left in body ink in a 14rem column, then a horizontal bar of square cells, then the value in body muted with tabular numerals. Bar length is `max(1, round(value / maxValue * 20))` cells. Under 480px the label sits above its bar.
- Ink: cells use `--link`, so they are marigold on the dark field (6.81) and ultramarine on the light field (6.79) with no extra tokens. The first bar gets the vermilion offset copy, 2 units left and 2 down, as decoration. No other colors.
- Accessibility: the list text carries label and value, the cell SVGs are `aria-hidden`.

**Site config and Writing data.** Unchanged from v2.

## 6. Scroll moments

Two, both CSS only, inside `@supports (animation-timeline: scroll())` and `@media (prefers-reduced-motion: no-preference)`. Without support or with reduced motion the art is static and complete.

| Moment | Behavior | Static state |
|---|---|---|
| Bricks land (hero board) | Each loose brick moves down by its own `--drop` rows, `transform: translateY(calc(var(--drop) * 12px))` in SVG units, `animation-timeline: scroll(root)`, range 0 to 60vh, `steps(var(--drop))` so it falls a row at a time. Bricks get staggered ranges (0 to 30vh, 10 to 40vh, and so on) so they land one after another | Bricks in the air, as drawn |
| Meter builds (panel, 1024px and up) | The brick meter is revealed bottom to top with `clip-path`, `scroll(root)` over the whole page, `steps(9)`. At the top of the page two rows show; at the end all nine | Bottom three rows visible |

Nothing else moves. No per-card entrances, no hover transitions, no smooth scroll, no pinned scenes.

## 7. Pages

**Home.** Hero board with the statement inside it (4a), activity line with the "Play: fill my quiet weeks" button at its right end (section 12), intro paragraph (lead, max 60ch), Projects (count, "All projects", featured cards in two columns by `order`), Experiments, Writing (three newest), closing slab, footer.

**`/projects`.** h1 at display. Per topic: a section header with the topic's hue square before the name and the count after, cards, then that topic's experiment cards.

**`/projects/[slug]`.** Hue band header, body, closing slab.

**`/writing`, `/404`.** h1 at display on the page background. The 404 page shows a small tiled board with one rectangle brick that does not fit its gap.

**`/about`.** Content comes from one typed file, `src/data/profile.ts` (`experience`, `education`, `certifications`, each an array, all empty today). A section whose array is empty renders nothing at all: no heading, no placeholder. The page is complete without them.
1. h1 "About" at display.
2. The approved "How I work" paragraph at lead size, max 60ch.
3. The split: two flat panels side by side with no gap, a hard 50/50 cut as on the posters (stacked under 768px). Left, ultramarine, chalk text: heading "I decide", then three short lines: what problem to work on, what the product should do, the calls only I can make. Right, marigold, midnight text: heading "Agents build", then an ordered list of four steps, since this one really is a sequence: write the plan, review the plan, write the code and tests, review the result. Padding 2.5rem. Every line restates the approved paragraph and adds no new claim.
4. Experience, Education, Certifications: each a section header with its count, then rows in the Writing row pattern without the link: left, title in lead bold with the organization after a comma in regular; right, dates in body muted, tabular ("2024 to 2026"). An optional one-line description sits under the title in body muted.
5. Elsewhere: the five socials as rows, name left, handle right in muted, read from site config. GitHub, X, Instagram and Substack show `@handle`. LinkedIn shows its plain profile slug with no @. Instagram belongs here.
6. Closing slab.

**`/resume`.** Same data file, so the two pages never disagree.
1. h1 "Resume" at display, then the role line at lead.
2. Download action: the page button labeled "Download PDF", linking to `/resume.pdf` with the `download` attribute. It is rendered only when `public/resume.pdf` exists at build time (check with `fs.existsSync` in the page frontmatter). When the file is absent the button and its spacing are absent too.
3. Experience, Education, Certifications sections as on About (each hidden while empty).
4. Selected projects: the featured projects as rows, title left as a link, topic and year right in muted. This section always has content, so the page is never bare.
5. Closing slab.
6. Print: `@media print` hides the panel, brick art, slab and footer, and prints ink on white.

**Open Graph image.** One site-wide image, 1200 by 630 PNG, generated at build time and referenced from every page (`og:image`, `twitter:card` summary_large_image). Layout: ultramarine field. Name at 96px Rozha One 400 in marigold with the two-step vermilion hard shadow (1.44px and 2.88px, down and left), 64px from the top and left. Role line under it at 40px Hanken 400 in chalk. Along the bottom edge, full width, the hero board's brick skyline from the same engine and the same activity data, cells 20px, no loose bricks. Build: an Astro endpoint (`src/pages/og.png.ts`) that composes the picture and rasterizes it. The fonts must come from the repo's Fontsource files, not from system fonts, because the build machine has none of ours. A layout-to-SVG library fed those font files, followed by an SVG rasterizer, is the expected route; the builder verifies the PNG by opening it. Nothing from this ships to the browser.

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

Black or gray anywhere; gradients, glows, blurred shadows; hard shadows beyond the four uses in section 1; a sixth ink; vermilion as a text color; borders and dividers; rounded corners; photos or notebook plots on cards; captions on card tiles; arrow glyphs on links; pills, badges, icon sets, tech logos; all-caps labels; text under 1rem; a fifth type size; weights other than 400 and 700; italics; monospace or pixel fonts; a theme toggle; any shipped JS other than the analytics beacon and the game module after a click on Play; hover transitions or timed animation; em dashes; pulsebuilt.net or demo links.

## 10. Build checks

- Screenshots at 375, 768, 1280, 1920, dark and light: home top, home scrolled twice, `/projects`, one project page of each topic hue. No horizontal scroll at 375. Panel fits 1280x720.
- Two builds in a row produce byte-identical art (seeded).
- Board skyline matches the weekly sums in `activity.json` (spot check three columns).
- Reduced motion and no-support cases show the static states in section 6.
- Built CSS: no `transition`, no `border-radius` above 0, no `border` beyond resets, `animation` only inside the guards. Built HTML: no `<script>`, except the Cloudflare Web Analytics beacon, which is present only when the token is set.
- Every outside link has the new-tab attributes and hidden text. Every card has a plate.
- Lighthouse 95+ in all four categories, CLS 0. Check contrast of every text pair against section 1.
- The `/lab/` comparison page has done its job: the builder deletes the page and uninstalls the three unused faces (`@fontsource/alfa-slab-one`, `@fontsource/rye`, `@fontsource/shrikhand`). `/lab/` is absent from `dist/` and the sitemap, and no page requests those fonts.
- No display heading breaks inside a word or overflows its block at 320, 375, 768, 1024 and 1280 wide, checked on the home page, `/projects`, the longest-titled project page and `/about`.
- Display text renders in Rozha One (computed style), and with that font blocked it falls back to Bricolage Grotesque without overflow.
- No text is set in vermilion, and no text other than white sits on vermilion. No `#000`, no gray, no blur radius in built CSS.
- `/about` and `/resume` are screenshotted with the profile data empty and with two sample rows per section (samples deleted before commit). `/resume` is built once with and once without `public/resume.pdf`.
- The Open Graph PNG is 1200 by 630, opens, and shows the name in Rozha One.

- Game: with the Play button never pressed, the home page requests no script other than the analytics beacon (check the network panel). `public/game/backfill.js` is under 10 KB gzipped. The game can be started, played, paused and quit with the keyboard alone, Tab leaves it freely, and focus returns to the Play button on quit. With reduced motion set, no brick moves on its own.

## 11. Open questions for SJ

None block the build.

The other two topic colors (marigold for AI tooling, vermilion for finance) are my assignment and trivial to swap.

Game name: "Backfill" is my pick (section 12). Say so if you want another.

## 12. The game: Backfill

**Clarity pass (2026-12-02).** SJ played the first build and asked "what even is it supposed to be?" Nothing on screen said the columns were his weeks, the goal was not drawn, and small chalk dots were the only cue. The fix is five small things, all specified below: a drawn goal line, a one-sentence framing line on Play, dots that read as targets and change when filled, a Play button whose label says what the game is, and results in plain words. A visitor who has never heard the word backfill should understand the game within about three seconds of pressing Play.

**Name and idea.** Backfill, a data term for filling in missing history. The hero board already shows SJ's year as a skyline of bricks, tall for busy weeks and low for quiet ones. In the game the visitor drops rectangle bricks into the quiet weeks to bring them up to the goal line, a typical week. It is his real data, and the job is one a data person actually does.

**Why it is not a Tetris clone.** Nothing is ever cleared: there are no completed rows, no lines, no levels. The field is a wide, short strip of real terrain (52 by 12), not a tall empty well. The pieces are plain rectangles, never four-cell L, J, S, Z, T or I shapes. The run is finite and can be finished: the goal is to pack a fixed set of gaps, and the score is the share of gaps filled. It ends on wasted bricks, not on a stack reaching the top. No music, no borrowed names or terms.

**Core loop.** A brick appears at the top. Move it sideways, turn it, drop it. It comes to rest on the terrain or on earlier bricks. Each gap cell it covers counts as filled. Repeat until the gaps are closed or three bricks have been wasted.

**Playfield.**
- The same grid as the hero board: 52 columns (weeks, oldest left) by 12 rows, column heights from `activity.json` exactly as drawn (0 to 8).
- Target line: the median height of the full 52-week year, at least 3, at every width, so "the line" always means a typical week of the year. Gap cells are the empty cells below the target line. Columns taller than the line stand as walls and split the field into basins.
- Gap cells are drawn as targets: a 6 unit marigold square centered in the cell (2 units in from each side). When a landed brick covers a gap cell the marker stays, drawn on top of the brick in ultramarine. So an empty target is a marigold dot on blue (4.79) and a filled one is a blue dot on a chalk brick (7.70). The filled dots are the visible tally of progress and set landed bricks apart from the terrain.
- The goal line is drawn. It is a dashed marigold line made of one dash per column: a rect 10 units wide and 2 units tall sitting exactly in the gutter above the top row of gap cells, so it lines up with the cells and touches none of them. Dashes are drawn only over columns whose terrain is at or below the line; taller columns interrupt it, as walls should. It is the same ink as the empty dots, so "dots" and "line" read as one instruction. Being cell-width dashes in the brick grid, it reads as a chart's goal line and not as a page divider. It appears only while the game is open.
- In the 16-week crop the goal line and dots scale with the cells (a dash is about 22px by 4px, a dot about 13px), so both get stronger, not weaker. Under 768px the game shows only 16 weeks, by cropping the SVG `viewBox` to those columns, so cells are large enough to see and tap. The window is the span of contiguous columns, snapped outward to whole-brick boundaries (16 to 18 columns), that holds the most gap cells against the full-year target; ties go to the most recent window. The target is not recomputed from the columns shown.

**Bricks and spawn.**
- Four kinds: single (1x1), double (1x2), triple (1x3), square (2x2). Turning swaps a double or triple between flat and upright, which gives the six allowed rectangles. Nothing else exists.
- Sequence: a seeded PRNG (mulberry32), seed = ISO year and week, so everyone gets the same run in a given week. Weights: single 15, double 30, triple 30, square 25. The next brick is shown in the status line as a small drawing with its name in the `aria-label`.
- A brick spawns flat in rows 0 and 1, above the column where the last one landed (centered on first spawn), clamped to the field.
- The falling brick is marigold with the vermilion offset copy. Landed bricks are chalk and carry the blue filled dots described above. Terrain keeps its art colors.

**Rules.**
- A brick may move sideways or turn only into free cells, including sliding under an overhang while it falls.
- It lands when any cell below it is occupied or it reaches the floor.
- If any cell of a landed brick is above the target line, the brick is wasted: it is removed at once and the wasted count goes up by one.
- A gap cell roofed over by a brick stays unfilled and counts against the result.
- The run ends when no gap cell is reachable, or at three wasted bricks. A gap cell is reachable when a 1x1 brick could get to it: a search over free cells that starts from the free cells of row 0 and moves left, right and down, so a gap under an overhang still counts while a brick can slide in.

**Scoring, speed, end.**
- One number, shown as "Dots filled 41 of 96". Wasted bricks show as "Wasted 1 of 3". The result is a sentence in plain words: "You filled 87% of my quiet weeks." The same sentence is used at every width.
- Fall interval: 800ms per row at the start, shortening in a straight line to 350ms as Filled approaches the total. Drop is always instant.
- Best result is kept in `localStorage` under `backfill.best.52` or `backfill.best.16`. The narrow key keeps its name even when the crop shows 17 or 18 columns. Access is wrapped in try and catch; if storage is blocked the game logs a warning and simply shows no best. Nothing else is stored.

**Reduced motion.** With `prefers-reduced-motion: reduce` the game is turn-based: bricks do not fall on their own, and the visitor moves, turns and drops at their own pace. All movement in both modes is whole-cell jumps, never tweened. Buttons and focus states stay instant everywhere.

**Placement and idle state.** The game lives in the hero board at the top of the home page. Idle is the board exactly as it ships today, which is why it already looks finished before any script exists. The only addition is a button labeled "Play: fill my quiet weeks" (the label itself says what the game is, so no hint line is added beside it and nothing new needs hiding when scripts are off; "Backfill" remains the game's name in the section label) (page button style) at the right end of the "[total] contributions in the last year" line, under the board (below the line under 480px). Inside a `<noscript>` a style rule hides that button, so it never appears where it cannot work.

**States.**

| State | Board | Status line under the board | Controls shown |
|---|---|---|---|
| Idle | Static art, loose bricks, scroll effect | "[total] contributions in the last year" | "Play: fill my quiet weeks" |
| Playing | Loose bricks and the scroll effect removed. Goal line, target dots, falling brick, landed bricks with filled dots | Framing line (below), then "Dots filled 41 of 96", "Wasted 1 of 3", next brick | "Pause", "Quit", "Left", "Right", "Turn", "Drop" |
| Paused | Frozen | "Paused" | "Resume", "Quit" |
| Over | Final board | "You filled 87% of my quiet weeks. Best 91%." at lead size | "Play again", "Close" |

Quit and Close put the original art back (the module keeps the board's original markup and restores it) and return focus to the Play button. The opening statement stays in place above the board in every state. Status text is body size, ink, tabular numerals. All controls are the standard button with word labels.

**Controls.**
- Keyboard: Left and Right or A and D move; Up or W turns; Down or S steps one row; Space drops; P pauses and resumes; Escape quits.
- Buttons: the four word buttons (Left, Right, Turn, Drop) always show, for every pointer type, in a row under the status line, each at least 44px tall. A mouse-only visitor and a reduced-motion player need them. Tapping a column on the board moves the brick over it; while playing, a drag on the board does not scroll the page, and the board is capped so it, the status line and the Drop button fit the screen (the script also scrolls them into view on start, on resize and rotation, and again when the run ends, so Play again and Close are in view).
- Keys are handled only while focus is inside the game region, and only those keys are captured, so Tab and everything else behave normally and the page never traps focus. If focus leaves the region the game pauses.

**Accessibility.**
- The game region is a `<section aria-label="Backfill game">` with `tabindex="-1"`. On Play, focus moves to it. On Quit or Close, focus returns to the Play button.
- A `role="status"` (`aria-live="polite"`) element announces: on start, "Each column is a week of my GitHub year. Fill the dots up to the line. Three wasted bricks end the run."; on each wasted brick, "Wasted. That brick ended above the line. 1 of 3."; every tenth filled dot, "Dots filled 40 of 96."; "Paused" and "Resumed"; and the final result sentence.
- How to play, as text, in two elements that are both present in the static HTML, hidden until Play, and both linked to the Play button with `aria-describedby`. Because the copy lives in the HTML it costs the module nothing. (1) The framing line, lead size, ink, directly under the board and above the status line, visible for the whole game: "Each column is a week of my GitHub year. Fill the dots up to the line." (2) The rules and keys, body size, muted, under the controls: "A brick that ends above the line is wasted. Three wasted bricks end the run. Arrow keys move and turn, Space drops, P pauses, Escape quits."
- Falling and landed bricks differ by more than color: the falling brick has the offset copy.

**Rendering: SVG, not canvas.** The board is already inline SVG in the brick language, so the game edits the same `<rect>` elements and adds a few. It inherits both themes through the CSS variables with no code, stays sharp at any size, needs no pixel-ratio or resize handling, and at most about 600 small rects is no load. Canvas would mean redrawing the art in script and duplicating the palette.

**Module boundary.**
- File: `public/game/backfill.js`, one hand-written ES module with `// @ts-check` and JSDoc types, no framework, no dependencies, no build step. Budget: under 10 KB gzipped (hard ceiling 15 KB).
- It exports `start(button)` and a frozen `_test` object of pure functions that `npm test` imports. Everything else is private.
- Import: the Play button carries the only hook, an inline handler: `onclick="import('/game/backfill.js?v=BUILD').then(m => m.start(this))"`, where `BUILD` is a build-time stamp for cache busting. There is no `<script>` element for the game, and nothing is fetched or run until that click. A failed import is caught and reported in the status element ("The game could not load.").
- The static HTML provides everything the module needs: on the board container, `data-heights` (the 52 column heights) and `data-total`; the board SVG; the status line element; the empty `role="status"` element; the how-to-play paragraph; the Play button. The module adds its own controls and removes them on exit.
- All game styles live in the site stylesheet under a `.is-playing` class on the board container, so the module carries no CSS.

