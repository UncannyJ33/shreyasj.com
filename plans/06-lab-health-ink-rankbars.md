# Plan 06: health ink, SHAP RankBars, /lab/ type comparison

Branch: `feat/home-page`. Spec: `docs/design/brief.md` as updated 2026-12-02 (round after v4). The relevant sections:
- section 1: the sixth ink, peacock teal, for Health and personal data
- section 2: the four display-face candidates, and what changes if one wins
- section 5: RankBars
- section 7: `/lab/`
- section 10: delete `/lab/` before launch

Hard rules: `CLAUDE.md` "Design rules (anti-slop)". The brief wins on design, this plan wins on scope.

Context: SJ asked to (1) try display faces that suit the poster scheme, (2) give Health a colour that stands out, and (3) redraw the credit SHAP chart in site style. The Bricolage display face stays live until SJ picks from `/lab/`.

Out of scope: switching the live display face, launch, analytics.

Order: Step 0, then 1, then 2 and 3 in either order. Step 3's Health cards depend on Step 1 (they re-colour the real `bg-teal` tile). Step 2 depends on nothing.

Repo gotchas that apply to every step (from plan 05's review):
- Tailwind drops unknown classes silently. The spacing scale is only 0, 1, 2, 3, 4, 6, 10, 16, 24, 36, so `w-56`, `gap-8`, `p-8`, `mb-12` and similar compile to nothing. Use the scale or an arbitrary value (`w-[14rem]`). There is no `sm` breakpoint: use `min-[30rem]:` as ExperimentCard does.
- An SVG shape with no fill class that exists in the built CSS renders black. After each build, grep the built CSS for every new class.
- Tailwind scans all of `src/` except `src/content`. Plain words in `.astro` and `.ts` files emit classes ("transition", "italic", "border"). Keep such words out of new comments and copy. Classes written in MDX are never generated.

## Step 0: commit the spec

The brief and ideation edits and this plan are uncommitted. Commit `docs/design/brief.md`, `docs/design/ideation.md` and this plan first, so the code follows a spec that is in history.

## Step 1: health ink

1. Add the sixth ink, peacock teal `#00857A`, per brief section 1:
   - `src/styles/global.css`: `--teal: #00857a;` with the other inks in `:root` (update the "five inks" comment), and `--color-teal: var(--teal);` in `@theme inline`.
   - A `.on-teal` context class with the same four rules as `.on-vermilion` (white text, white focus ring, white `.link`, `--shadow-ink: var(--midnight)`). Group the selectors (`.on-vermilion, .on-teal`) rather than copying the blocks, and update the focus-style comment.
   - `src/site.config.ts`, `topicInks['Health and personal data']`, per the brief's teal row: `bg: 'bg-teal'`, `field: 'bg-teal on-teal'`, `text: 'text-white'`, `display: 'text-white'`, `block: 'fill-white'`, `shadow: 'fill-midnight'`, and `hover` marigold (copy the Finance string exactly; brief section 1, "marigold on vermilion and teal tiles"). Update the comment above `topicInks` that says the hover is marigold "on vermilion".
   - Do **not** touch `HUE_CLASS` / `HUE_INK` in `src/lib/blocks.ts`. They are the brick hues for the hero board, meter and Open Graph image (marigold, chalk, vermilion), not topic hues. The brief says teal is used for Health "nowhere else".
   - Do **not** add teal to `src/lib/inks.ts`. That file is for code that cannot read CSS (favicon, Open Graph, theme-color), and none of them draws a topic hue.
2. Every Health surface reads `topicInk()`, so the map change reaches all of them. Grep confirms the only consumers are ProjectCard, ExperimentCard, BlockChart (card, square and band variants, including the highlight copy), `[slug].astro` (band) and `projects/index.astro` (SectionHeader square). Nothing else hard-codes ultramarine for Health. After the build:
   - the built CSS has `.bg-teal{` and `.on-teal`
   - the three Health pages (`garmin-whoop-dashboard`, `medicare-utilization-anomalies`, `spotify-trend-analysis`) have `bg-teal on-teal` on the band and no `bg-ultramarine` in `<article>`
   - `grep -n ultramarine src/site.config.ts` shows only the AI tooling display and block entries
3. Contrast script, `/private/tmp/claude-501/-Volumes-Dock-Storage-Projects-portfolio-website/647d752d-0587-461e-af97-4d03dae4cac1/scratchpad/contrast4.mjs`. It is stale and currently crashes: it still asserts `themeInks` blocks and the `midnight` and `white` keys that commit 5958c82 removed from `inks.ts`. Fix it first:
   - Assert only the keys `inks.ts` actually has against the CSS.
   - Read teal from the CSS.
   - Hold to the minimum: white on teal (text, 4.5; it is 4.53, so a one-digit hex change fails it), teal tile on the dark and the light page (3.0), midnight on teal (highlight copy, 3.0), white focus ring on teal (3.0).
   - Report only: teal against vermilion (1.05). The two lab alternates: white on `#D0207F` and on `#0B8448`, and each against the dark page and against cream. These should match the brief's 5.01 / 3.36 / 4.08 and 4.76 / 3.53 / 3.89.
   - Drop the "blue tiles" wording and the ultramarine-tile report lines, which no longer exist.
   - Exit non-zero on any miss.
4. Verify:
   - build
   - screenshots in dark and light at 1280 and 375 of `/`, `/projects`, the garmin-whoop-dashboard page, and the medicare-utilization-anomalies experiment card, plus one Health card and one Health band link hovered or focused (marigold tile shadow, white focus ring, midnight display shadow)
   - every teal tile still has its topic name written beside it (`cardMeta` and the band meta line both include `data.topic`; don't remove it, because teal and vermilion differ by hue alone)

## Step 2: RankBars and the credit page

1. Create `src/components/RankBars.astro` per brief section 5. The props are the brief's: `caption: string`, `unit: string`, `items: { label: string; value: number }[]`.
   - Draw the items in the order given; don't sort them, and don't hard-code ten.
   - Markup: a `<figure>` on a `--field` mat (`mb-4 max-w-[43rem] bg-field p-6`, the same mat as ContentImage). The `<figcaption>` comes first, body size, ink. It reads `{caption}`, then the unit in the same line (for example "Top 10 features, mean absolute SHAP value"). The unit is written once, never per row, so no micro text appears under the chart.
   - Then an `<ol>` with one `<li>` per item:
     - label: body, ink, `w-[14rem] shrink-0` from 480px up, stacked above the bar below 480px (`min-[30rem]:flex-row`)
     - bar: an `aria-hidden` inline SVG
     - value: body, `text-muted`, `tabular-nums`, `value.toFixed(2)`
     - Use `<span>`s, not `<p>`: `.prose p` would add a margin and a 65ch cap.
   - Cells: reuse `cellsPath`, `PITCH` and `GAP` from `src/lib/blocks.ts`, one row of cells (`row: 0`, `col: 0..n-1`). The cell count is `max(1, round(value / max * 20))`.
     - Every row's SVG gets the same viewBox, the full 20-cell track (`0 0 ${20 * PITCH - GAP} ${PITCH - GAP}`), so cells are the same size in every row and the values line up.
     - The SVG is `block h-auto w-full overflow-visible` inside a `min-w-0 flex-1` track, so at 375 it shrinks instead of overflowing.
     - Set `width` and `height` attributes, as BlockChart does.
   - Ink: cells `fill-link`. The first row also gets a `fill-vermilion` copy of its cells, `translate(-2 2)`, drawn before the bar. `overflow-visible` is what lets that copy show outside the viewBox.
   - `.prose` collision: RankBars renders inside `.prose`, and `.prose ol` (`list-decimal pl-6 text-muted mb-4 max-w-[65ch]`) and `.prose li + li` (`mt-2`) are unlayered rules in `global.css`, so they beat any Tailwind utility on the list. Add one unlayered rule right after `.prose ol`: `.prose .rank-bars { list-style: none; padding-left: 0; margin-bottom: 0; max-width: none; color: var(--ink); }` (specificity 0,2,0 beats 0,1,1). Put `class="rank-bars"` on the `<ol>`. The inherited `mt-2` between rows can stay as the row gap.
   - Accessibility: the list text carries each label and value, the SVGs are `aria-hidden`, and the figcaption names the figure. Nothing depends on colour: length and number carry the data, and the vermilion copy is decoration.
   - Zero client JS.
2. Data: these are exact values, mean |SHAP| over 15,000 samples, from `notebooks/NB06_shap_interpretability.ipynb` in the credit-risk-analysis repo. Only the plain-words label is rendered. The code name in brackets is for reference and never appears on the page (brief section 5):

   | Label | Value |
   |---|---|
   | Loan sub-grade (`sub_grade_numeric`) | 0.4089 |
   | Debt-to-income times loan-to-income (`dti_x_loan_to_income`) | 0.1472 |
   | Long-term loan (`long_term_loan`) | 0.1220 |
   | Annual income (`annual_inc`) | 0.0792 |
   | Total current balance (`tot_cur_bal`) | 0.0787 |
   | Open accounts (`open_acc`) | 0.0616 |
   | Total accounts (`total_acc`) | 0.0584 |
   | Loan-to-income ratio (`loan_to_income_ratio`) | 0.0581 |
   | Total revolving credit limit (`total_rev_hi_lim`) | 0.0576 |
   | Debt-to-income (`dti`) | 0.0474 |

   - Pass the four-decimal values. Show them to two decimals; four rows read 0.06, which is honest, since they are effectively tied.
   - Labels may wrap inside the 14rem column. Shorten one only if it breaks the layout, and keep its meaning.
   - The `unit` is "mean absolute SHAP value". Don't claim a probability or log-odds unit (see the review note).
3. In `src/content/projects/credit-risk-analysis.mdx`:
   - Replace the `ContentImage` of `shap-bar-top10.png` with `<RankBars ... />`, keeping the surrounding sentence. The page copy says "about 0.41 against 0.15", which matches the data.
   - Import RankBars there.
   - Remove the `ContentImage` and `chart` imports.
   - `grep -rn shap-bar-top10 src` must be empty. Then delete the PNG and its now-empty folder.
4. After this, `ContentImage`'s `invert` prop and `.invert-dark` have no users. Report that. Don't delete them: brief section 5 still specifies the `invert` flag. `ContentImage` itself stays, as the MDX `img` override.
5. Verify:
   - build
   - the built CSS has `.fill-link{` and `.fill-vermilion{`, and every `<path>` in the figure has a fill class
   - element screenshots of the chart in dark and light at 1280 and 375: no list markers, no left indent, cells the same size in every row, the vermilion copy visible on the first bar
   - no horizontal scroll at 375 (`document.documentElement.scrollWidth <= innerWidth`)

## Step 3: /lab/

1. `src/pages/lab.astro` per brief section 7, on `BaseLayout` with `panel="compact"`.
   - The page gets one `<h1 class="sr-only">Lab</h1>`. Each block below gets an `<h2>` with SectionHeader's h2 classes (`mb-10 font-heading text-heading font-bold`). SectionHeader itself requires a count, which means nothing here, so don't change it.
   - Display faces, one block per face: Bricolage Grotesque first (the baseline), then Alfa Slab One, Rye, Rozha One, Shrikhand. The h2 is the face name. Then three samples at the display step, with the real three-step vermilion shadow:
     - `site.role` in marigold on an ultramarine field (`on-ultramarine bg-ultramarine p-6 md:p-10`, as HeroBoard)
     - "About" on the page background, with no colour class, so `.text-display` gives the page's display ink in each theme
     - the closing-slab sentence in ultramarine on a marigold field, with ClosingSlab's classes including `max-w-[18ch]`. Copy the sentence; don't refactor ClosingSlab for a temporary page.
   - Every sample keeps `font-heading text-display`. The `.font-heading` rule carries `hyphens`, `overflow-wrap` and `text-wrap: balance`, which is what stops long words overflowing at 375.
   - The Bricolage samples are exactly production (`font-bold`).
   - Each candidate sample adds `font-normal` and an inline `style` of `font-family: var(--font-<face>); letter-spacing: 0; line-height: 1.05`.
     - `font-normal` matters: these faces ship 400 only, so `font-bold` would make the browser fake a bold.
     - Tracking 0 and line height 1.05 are how brief section 2 says a winner ships.
     - Use inline styles, not arbitrary classes, so nothing lab-only lands in the shared site CSS.
   - Health colours: a block with the h2 "Health colors" and three real `ProjectCard`s side by side (stacked at 375). All three are fed the same real Health entry: `garmin-whoop-dashboard` from `getPublishedProjects()`. Throw if it is missing; no fallback.
     - Override only the title, to the brief's title plus the name and hex: "Health and personal data, teal #00857A", "Health and personal data, rani pink #D0207F", "Health and personal data, emerald #0B8448". Write the override as `{ ...entry, data: { ...entry.data, title } }`.
     - The pink and emerald cards sit in a `<div style="--teal: #d0207f">` (or `#0b8448`). `bg-teal` compiles to `var(--teal)`, so the tile, the meta square and the chart re-colour with no change to any component and no new token.
   - Lab copy is only the face names, the hex values and the reused sample strings. No notes under samples (no micro text, and no stray words for Tailwind to scan).
2. Fonts load on `/lab/` only. This uses the Astro Fonts API, not the `@fontsource` CSS imports that brief section 7 describes (see the review note). Checked against `node_modules/astro` 7.4.13:
   - `<Font>` writes its `@font-face` and `:root` variable CSS inline, wherever it renders.
   - Every configured family's files are copied to `dist/_astro/fonts`, but a page only requests the files its own `<Font>` CSS names. So other pages carry no extra bytes; only the deploy grows by four small files.
   - In `astro.config.mjs`, add four `fonts` entries, the same shape as the existing two: `fontProviders.fontsource()`, `weights: [400]`, `styles: ['normal']`, `subsets: ['latin']`. The `cssVariable`s are `--font-alfa-slab-one`, `--font-rye`, `--font-rozha-one` and `--font-shrikhand`.
   - BaseLayout has no head hook today. Add `<slot name="head" />` at the end of its `<head>`; this is the only BaseLayout change. In `lab.astro`, `<Fragment slot="head">` holds the robots meta and the four `<Font cssVariable="..." />` tags.
   - No preload.
3. The lab page:
   - carries `<meta name="robots" content="noindex">` (through the head slot)
   - is excluded from the sitemap. The `@astrojs/sitemap` 3.7.6 `filter` gets the full URL with a trailing slash, so: `sitemap({ filter: (page) => new URL(page).pathname !== '/lab/' })`. Leave `robots.txt` alone: a Disallow would stop crawlers from ever seeing the noindex.
   - is linked from nowhere
   - The pink and emerald alternates exist only as inline styles in `lab.astro`. They are not tokens and are not in the global CSS.
4. Verify:
   - build. The log says "Copying fonts (7 files)", and `dist/_astro/fonts` has 7 files. More means the subsets are wrong.
   - `dist/sitemap-0.xml` has no `/lab/`. `dist/lab/index.html` has the noindex meta and all four `--font-*` variables.
   - No other `dist/**/*.html`, and no `dist/_astro/*.css`, mentions the four `--font-*` variables, the four family names, or the four lab-only `.woff2` file names (take the names from `dist/lab/index.html`). This is the built-output form of brief section 10's "requested on `/lab/` only".
   - full-page screenshots of `/lab/` at 1280 and 375 in dark and light
     - Wait for `document.fonts.ready` before each shot. With no preload and `font-display: swap`, an early shot shows the fallback face.
     - Then assert that each of the four families has a `FontFace` with status `loaded`.
   - look at every face at 375 for overflow, since long words at display size can break out on mobile. Fix any overflow on the lab page only.

## Finish

- Run `/simplify`, then `/code-review --fix` over this plan's diff. Then build, commit per step, and push.
- Run the contrast script: it must pass.
- Lighthouse from the scratchpad (`lh`, as in plan 05 Phase E), mobile and desktop, against `npx astro preview`: `/`, `/projects/`, `/projects/credit-risk-analysis/`, `/projects/garmin-whoop-dashboard/`. All four categories must stay at 100.
  - Lighthouse audits the light theme only; dark is covered by the contrast script.
  - Don't run Lighthouse SEO on `/lab/`: its noindex fails "Page is blocked from indexing" by design. Don't remove the noindex to make it pass.
- Check that the Workers Builds check run for the pushed head succeeds (`gh api repos/UncannyJ33/shreyasj.com/commits/<sha>/check-runs`, polling up to 20 minutes).
- Curl `https://feat-home-page-shreyasj-com.shreyas-jejurkar.workers.dev/lab/`: status 200, and the body contains `noindex`.

## Review notes (Opus)

Reviewed 2026-12-02 against the uncommitted brief diff, `src/`, the built `dist/`, `node_modules/astro` 7.4.13 and `@astrojs/sitemap` 3.7.6. No source file was touched and no build was run.

Dependencies and ordering
- Added Step 0: the brief, the ideation notes and this plan were uncommitted.
- Stated the order. Step 3's Health cards need Step 1's `bg-teal`; Step 2 is independent.
- Step 1 pointed at the wrong code. `HUE_CLASS` / `HUE_INK` are the brick hues (hero, meter, Open Graph), so adding teal there would put it in the bricks against the brief's "nowhere else". The topic map is `topicInks` in `src/site.config.ts`. Spelled out all seven fields from the brief's teal row.
- Added the missing `.on-teal` context class. Without it, the band's links and focus ring stay page-coloured on teal, and the display shadow stays vermilion instead of midnight.
- Cut "add teal to the shared inks const": `inks.ts` has no consumer for a topic hue.
- Grep confirms every Health surface goes through `topicInk()`, so nothing else needs changing.
- The contrast script is stale (it crashes on the `themeInks` blocks removed in 5958c82). Said what to fix, and gave its full path.
- Fonts API, verified in source:
  - `<Font>` emits its CSS inline only where it renders.
  - All configured families' files are copied to `dist`, but only referenced from `/lab/`. No page bloat, four small files of deploy weight.
- Kept the Fonts API over the brief's `@fontsource` CSS imports, for three reasons. It is the pipeline the site already uses. A winner then needs only its `<Font>` moved to BaseLayout. And the lab shows the hashed families and fallback metrics production would get.
- BaseLayout needs a head hook, and there is none. A named `head` slot is the smallest change and also carries the noindex meta, so no `noindex` prop is needed.
- Sitemap: confirmed `filter(page: string)` receives the full URL with a trailing slash in 3.7.6, and gave the exact call.

Fidelity to the brief
- Added RankBars' `unit` prop (brief section 5) and a ruling on where it shows: once, in the caption line. The brief does not say; the design lead can overrule.
- "Inline SVG or HTML/CSS" resolved to inline SVG, since the brief reuses the `blocks.ts` cell geometry and says the SVGs are `aria-hidden`. The plan's "ten rows" became "the items given".
- Lab Health cards: the brief asks for the title "Health and personal data" plus name and hex in the title line. Specified real ProjectCards, re-coloured by overriding `--teal` on a wrapper. No component change, and the alternates never become tokens.
- Lab candidates use tracking 0 and line height 1.05, as brief section 2 says a winner ships, so SJ compares what he would get.
- Brief wording to update (design lead): section 7 "font imports live in that page file only" and section 10 "font packages ... uninstalled". With the Fonts API these become "`<Font>` tags in that page only" and "remove the losing families from the `fonts` config".

Edge cases added
- Faux bold: the candidates are 400 only, so lab samples must be `font-normal`, or the browser fakes a bold and the comparison is wrong.
- 375 overflow: samples keep `.font-heading`, whose hyphenation and wrapping rules are the existing overflow guard. RankBars uses one viewBox per row inside a shrinkable track.
- `.prose ol` is unlayered, so its markers, 1.5rem indent, 65ch cap and muted colour would beat any utility on the RankBars list. Added one targeted override rule.
- Light theme: the "About" sample takes `--display` with no colour class. RankBars' `fill-link` is ultramarine on the light field (6.79) with no extra token.
- Teal and vermilion are near-equal in lightness (1.05). Confirmed the topic name is written beside every tile (`cardMeta`, band meta, `/projects` headers), and added a check that keeps it there.
- Screenshots wait for `document.fonts.ready` and assert each family loaded, since unpreloaded swap faces can be shot as the fallback.
- Lighthouse was missing. Added a run that must stay at 100, with `/lab/` SEO excluded because noindex fails it by design.
- Leaks: lab-only values (alternate hexes, font families) are inline styles, not arbitrary classes, so nothing lands in the shared CSS. Built-output greps prove the fonts appear on `/lab/` only.

Scope
- Cut: teal in `inks.ts`, any SectionHeader change, any ContentImage cleanup, and any ClosingSlab refactor for the lab.
- Not changed, reported: the credit page sentence says SHAP measures effect on "the predicted default probability". XGBoost TreeExplainer reports log-odds by default, and this review could not check NB06. So the RankBars unit avoids the claim, and the sentence is left for SJ.
