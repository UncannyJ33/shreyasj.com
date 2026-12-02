# Plan 05: palette v4, About and Resume, SEO, review nits, quality pass

Branch: `feat/home-page`. Spec: `docs/design/brief.md` (v4 palette, rewritten by the design lead on 2026-12-02; see sections 1, 2, 4, 5 and 7). Hard rules: `CLAUDE.md` "Design rules (anti-slop)". Where this plan and the brief disagree on design, the brief wins; where they disagree on scope, this plan wins. The places where the brief disagrees with itself are settled in "Brief gaps and rulings" below; follow those rulings.

Out of scope: display typeface change (open question 1 for SJ), analytics snippet (SJ enables Web Analytics later; decide then between the dashboard's automatic injection and a snippet), email, certifications content, resume PDF, new social handles, merge to `main`, the "general tile" for entries without a topic (ruling 5), apple-touch-icon and web manifest, any change to the two scroll moments (brief 6 stays as built).

Order: A, then B, then C, then E. D shares no files with A to C and can run at any point before E, as long as commits on the branch are made one at a time.

Commit after each phase with a message that says what changed. Push at the end of each phase. `npm run build` (runs `astro check`) must pass before every commit.

Tools: Playwright and Lighthouse live in the session scratchpad (plan 04 used `$SP/pw` and `$SP/lh`; reinstall there if the folder is gone). Neither is added to `package.json`. Throwaway check scripts go in the scratchpad too.

## Brief gaps and rulings

The builder follows these. Each is also listed for the design lead in the final report.

1. **Shadow on vermilion tiles.** The token table says midnight; the hover bullet says marigold. Both stand, for different things. Inside a vermilion field (display text shadow on the band, the chart highlight copy) the shadow ink is midnight. The hover `box-shadow` of a vermilion tile sits on the page, where midnight is invisible in the dark theme, so it is marigold. Known weak spot: marigold on the light page is 1.61:1. It is decoration (the title color also changes), so it ships and is reported.
2. **Display text on the light page is ultramarine, on the dark page ink.** The token table has no token for that. Add one themed alias, `--display` (dark `--ink`, light `--ultramarine`), exposed as a Tailwind color. It is an alias, not a new ink.
3. **`--board` is gone.** v3 had a themed board background; v4 fills the hero board and the 404 board with ultramarine in both themes. Delete the token and its `bg-board` uses.
4. **Favicon.** At 16 and 32px the 3 unit offset copy is under half a pixel and vermilion on ultramarine is 1.98:1, so it would only blur the letters. The favicon is the marigold monogram on ultramarine with no offset copy. The panel monogram keeps the offset copy.
5. **General tile.** `topic` is required by the content schema, so nothing is without a topic. Do not build the chalk/white general tile. Type the hue map on the topic union and remove the `?? 'bg-blue'` fallback.
6. **404 stuck brick.** The brief gives it no ink. It is the point of the picture, so it must read on ultramarine: chalk (7.70), never vermilion.
7. **Open Graph skyline.** "Full width" and "cells 20px" cannot both hold: 52 columns at a 24px pitch is 1244px. Full width wins. Scale the board so 52 columns span exactly 1200px (cells about 19.3px).
8. **About split, left panel.** The brief says three lines. This plan adds a fourth, the feedback line, so the split cannot be read as a hand-off. It restates the approved paragraph ("I stay in it the whole way, giving feedback and tweaking until it is right") and makes both sides four lines.
9. **Tiling order.** `blocks.ts` keeps its seeded weighted shuffle (the coordinator's earlier override of the brief's largest-first order). Only hues change.
10. **Marigold on the light page** (slab, AI tooling tiles, the page button) has a 1.61:1 edge against cream. All text on it passes. No fix in this plan; reported.

## Phase A: palette v4 tokens and re-ink

0. Commit `docs/design/brief.md`, `docs/design/ideation.md` and this plan first, so the spec the code follows is in history.
1. `src/styles/global.css`: replace the v3 tokens with brief section 1 values.
   - Rename `amber` to `marigold` and `rose` to `vermilion`; delete `blue`, `mint` and `--board`; add `white` and `--display` (rulings 2 and 3).
   - Keep the `--*: initial` whitelist so no stray Tailwind color survives. Consequence to plan for: a leftover class such as `bg-amber` or `fill-mint` is not a build error. It silently emits no CSS, and an SVG shape with no fill renders black. Step 7 checks for this.
   - Shadows are wiped by the whitelist too, so the hard shadows are plain CSS in `global.css` or arbitrary values, not theme shadows.
2. Put the hex values that non-CSS code needs (favicon routes, the Open Graph route, `theme-color`) in one exported const, for example `src/lib/inks.ts`. No hex literal anywhere else in `src/` outside `global.css`. The step 6 script asserts the two sources agree.
3. Field inks. `src/site.config.ts` replaces the `topicHue` class string with one map per topic that returns complete class names (never spliced) for: field fill, small text, display text, block fill, shadow ink for inside the field, hover shadow for the tile (brief section 1 table, ruling 1). Callers to update: ProjectCard, ExperimentCard, SectionHeader (hue square), `projects/index.astro`, `projects/[slug].astro`, BlockChart.
   - `global.css` today has only `.on-panel` (chalk) and `.on-hue` (midnight) for focus outlines and links. v4 needs three field contexts: ultramarine (chalk), marigold (midnight), vermilion (white). The project band on `[slug].astro` hard-codes `on-hue text-midnight`; on a vermilion band every text, link and outline must be white, and on an ultramarine band chalk with a marigold h1.
4. Re-ink every component per brief sections 4 and 5. Grep `src/` with whole-word patterns (`\b(amber|rose|blue|mint|board)\b`; a bare `rose` also matches `prose`) plus raw hex. Known uses, all of which change:
   - `src/lib/blocks.ts`: `HUE_CLASS` goes from four hues to three (0 marigold, 1 chalk, 2 vermilion). Fix everything that assumes four: the `HUES` default, `Math.floor(rand() * 4)` in `looseBricks`, and the hue index arrays `[1, 2, 3]` in BrickMeter (two places), where index 3 would now be `undefined`.
   - `tile()`: a brick that contains the top filled cell of any column it spans is never vermilion (brief 4). Loose bricks are marigold and chalk only (brief 4a).
   - HeroBoard: `bg-ultramarine`, statement in marigold. NotFoundBoard: `bg-ultramarine`, stuck brick chalk (ruling 6).
   - NavLink: the current-page cell is `bg-amber` today; it becomes marigold. (Missing from the first draft's list.)
   - Monogram: both letters marigold over a vermilion copy offset 3 units left and 3 down. Grow the viewBox by 3 on the left and bottom so the copy is not clipped, and keep the marigold letters where they are now.
   - `favicon.svg.ts`: ultramarine canvas, marigold letters, no offset copy (ruling 4). Move the SVG string builder into `src/lib/monogram.ts` so Phase C's `.ico` route reuses it.
   - ClosingSlab: marigold fill, sentence in ultramarine, strip in ultramarine cells, midnight button.
   - Button: panel/page variant is marigold with midnight bold text; slab variant is midnight with chalk text. Both get `box-shadow: -4px 4px 0` vermilion. The old fill-and-text swap on hover is removed.
     - Pressed state on hover and `:focus-visible`: shadow removed, `translate(-4px, 4px)`, no transition. Put the fill, shadow and translate on an inner element and leave the `<a>` in place as the hit box. If the `<a>` itself moves, a pointer on its top or right edge loses hover, the button jumps back, and it flickers.
     - Add a pass-through for the `download` attribute (Phase B needs it).
   - BlockChart:
     - bars and filled units in the field's block ink; remove the `group-hover` fill swaps (v4 hover is the tile shadow and the title color only)
     - `highlight`: same fill, plus a copy behind it in the field's shadow ink, 2 units left and 2 down. Bars stand on the bottom row and can start at column 0, so the copy falls outside the viewBox: set `overflow: visible` on the svg (the tile padding has room) or it is clipped away.
     - `units`: the unfilled cells become 5 unit squares centered in the cell, same ink. Today they are full-size cells in a second fill.
   - ProjectCard and ExperimentCard: the tile gets `box-shadow: -6px 6px 0 S` on hover and focus, nothing at rest.
   - Panel: unchanged structure; check chalk text and the marigold button.
5. Display type (brief sections 1 and 2): line height 1.0, tracking -0.02em, and the three-step hard shadow.
   - Brief 2 says display always carries the shadow. Attach it once, to the display step itself, with a shadow-ink custom property that defaults to vermilion and that the vermilion field sets to midnight. Do not add a class at each call site: seven pages have a display h1 and one will be missed.
   - Display color on the page is `--display` (ruling 2). On fields it comes from the field map.
   - Never on heading, lead or body. Hover changes stay instant.
6. Contrast check:
   - Write a throwaway script in the session scratchpad, not the repo, that computes WCAG 2.x ratios for every pair in the brief section 1 table from the actual token values in `global.css`.
   - Fail on any text pair under 4.5 or graphic pair under 3.0 that the brief marks as text or graphics.
   - Assert the `inks.ts` values equal the CSS values.
   - Report the table. (The reviewer recomputed the brief's table from its hex values and every figure matches.)
7. Verify:
   - `npm run build`
   - old names gone: grep `dist/` HTML and CSS for `(bg|fill|text|outline)-(amber|rose|blue|mint|board)\b`, `--color-(amber|rose|blue|mint|board)` and `undefined` inside a `class` attribute
   - no black art: every `<rect>` and `<path>` in built HTML has a `fill-*` class or a `fill` attribute, and built CSS has a rule for each `fill-*` class used
   - no text in vermilion; nothing but white text on vermilion (brief 10)
   - built CSS: no `transition`, no blur radius in any shadow, no `#000`, no grey
   - screenshot `/`, `/projects`, one project page of each topic hue (three pages, so all three bands are seen) and `/404`, at 375 and 1280, in dark and light (Playwright `colorScheme`); also hover one card of each hue and the panel button
   - look at the screenshots before committing

## Phase B: About and Resume

Depends on Phase A (tokens, the display shadow rule, the Button `download` pass-through).

1. Create `src/data/profile.ts`, typed, exporting `experience`, `education` and `certifications`.
   - All three arrays are empty today.
   - Shape per brief 7: title, organisation, start/end years, optional one-line description; certifications as name, issuer, year.
   - Add a comment that SJ fills these in. No invented entries.
2. One row component for both pages (for example `Row.astro`): left text, right text in body muted tabular, optional `href`, optional one-line description. Without `href` it is not a link and has no hover fill. It serves the profile sections, Elsewhere and Selected projects. Do not write the row markup three times. WritingRow can stay as it is or become a thin wrapper; builder's call.
3. `/about` per brief 7:
   - h1
   - the approved "How I work" paragraph, verbatim from the "Site copy (approved by SJ)" row of `docs/design/ideation.md` (the About, "How I work" quote), at lead, max 60ch
   - the 50/50 split, stacked under 768px. Left ultramarine with chalk text, "I decide". Right marigold with midnight text, "Agents build", as an `<ol>`. Both headings are h2 at the heading step.
   - Experience / Education / Certifications, each rendering nothing while empty: no heading, no wrapper, no spacing
   - "Elsewhere" social rows: name left, handle right. Add a `handle` to each entry of `socials` in `src/site.config.ts`; handles stay in that file only and are not parsed out of URLs in a component.
   - closing slab
   - Split copy must only restate the approved paragraph. Left ("I decide") also carries the feedback line ("give feedback the whole way until it is right"), because SJ is in the loop throughout, not a hands-off loop (ruling 8). No line may say or imply that SJ writes or reviews code.
   - Reuse SectionHeader and ClosingSlab.
4. `/resume` per brief 7:
   - h1 plus role line
   - "Download PDF": the page Button with `download`, rendered only when `public/resume.pdf` exists at build time. Use `fs.existsSync(path.resolve('public/resume.pdf'))`. The cwd is the Astro root here (no `root` in the config, and neither `npm run build` nor Workers Builds passes `--root`). Do not resolve from `import.meta.url`: at build the page runs from a bundled chunk under the output folder, so that path is wrong. When absent, the button and its spacing are absent.
   - `public/` holds no tracked file today, so on a fresh clone the folder does not exist until Phase C adds `robots.txt`. `existsSync` returns false for that, which is the right answer.
   - the three profile sections
   - Selected projects (featured, from `getFeaturedProjects` in `src/lib/content.ts`; six today): title as a link left, topic and year right. Guard on length like the home page does.
   - closing slab
   - `@media print` in `global.css`:
     - hide the panel, brick art, slab, footer, skip link and the download button
     - reset the theme tokens inside the print block (`--bg` white, `--ink` and `--display` midnight, `--muted` and `--link` to their light values). Without this a visitor whose system is in dark mode prints cream text on white paper.
     - no text-shadow, no box-shadow
     - `body` back to block layout so the hidden panel's grid column does not leave a blank strip
5. `description` props on `/about` and `/resume` get real one-sentence copy (no em dashes, same role framing as above).
6. Verify:
   - build
   - screenshots of both pages at 375/768/1280, in dark and light, with the profile arrays empty: no empty headings, no stray gaps
   - then add two sample rows per section, one with a description and one without, screenshot again, and delete the samples before commit (brief 10). With the arrays empty this is the only time the row code is exercised.
   - temporarily drop a dummy `public/resume.pdf`, build, confirm the button appears, then delete the dummy, rebuild and confirm it is gone. `git status` shows no PDF before commit.
   - print: Playwright `emulateMedia({ media: 'print', colorScheme: 'dark' })` and again with `light`, screenshot `/resume`: dark text on white in both, nothing hidden that should print

## Phase C: SEO, Open Graph, robots, favicon

Depends on Phase A (inks, monogram SVG builder).

1. New dependencies, all in `dependencies`: `satori` (0.64.x on the registry today), `@fontsource/bricolage-grotesque`, `@fontsource/hanken-grotesk`, and `sharp`.
   - None of the first three is installed. The site's own fonts come through Astro's font provider, which caches WOFF2 only, and satori cannot read WOFF2. Both Fontsource packages ship `files/<family>-latin-<weight>-normal.woff` (checked for 400 and 700).
   - `sharp` 0.35.6 is installed but only as a dependency of `astro`. Add it explicitly at a range that dedupes with Astro's copy (`^0.35.6`); `npm ls sharp` must show one hoisted version. The lockfile already carries the Linux binaries and Workers Builds already runs sharp for the content images, so the platform is covered.
   - `package-lock.json` is committed with the change.
2. Shared activity loading. HeroBoard's frontmatter loads and validates `activity.json` and computes the skyline. Move that into `src/lib/` and use it from both HeroBoard and the Open Graph route, so the two never show different skylines. Keep today's behaviour: missing file warns and renders without bricks; malformed file fails the build.
3. Open Graph image per brief 7:
   - `src/pages/og.png.ts`, 1200x630 PNG, prerendered at build.
   - satori takes plain objects (`{ type, props }`), so the route stays a `.ts` file with no JSX.
   - Read the three WOFF files with `fs.readFileSync(path.resolve('node_modules/@fontsource/...'))` (cwd as in Phase B). A missing file throws and fails the build, which is wanted. Do not import them with `?url`: that would copy font files into the deployed site.
   - satori embeds glyphs as paths, so the rasterizer needs no fonts on the build machine.
   - Name shadow: try `textShadow` with the three steps; if satori drops any step, stack offset copies of the name instead.
   - Skyline: build the brick `<rect>` string directly from the engine (as `favicon.svg.ts` builds its SVG), no loose bricks, scaled to span 1200px (ruling 7). Place it with a data-URI `<img>` in the satori tree or with `sharp().composite()`. The skyline-top rule from Phase A applies.
   - Return `new Response(new Uint8Array(buffer), …)`. A Node `Buffer` passed straight to `Response` fails `astro check` under the TypeScript version in this repo.
   - Open the PNG and look at it: 1200 by 630, name in Bricolage, role line in Hanken.
4. `BaseLayout` meta, built from the existing `title` and `description` props:
   - `og:title`, `og:description`, `og:url` (canonical), `og:type` `website`, `og:image` (absolute URL from `Astro.site`), `og:image:width`/`height`/`alt`
   - `twitter:card` summary_large_image
   - `theme-color`: one tag, ultramarine. The top of every page under 1024px is the ultramarine header in both themes, and that is the edge the browser bar meets. (The first draft used the page background per scheme.)
   - `og:image` points at `https://shreyasj.com/og.png`, which does not exist until launch. On the preview, check the file itself.
5. `public/robots.txt`: allow all, with a `Sitemap: https://shreyasj.com/sitemap-index.xml` line. The sitemap integration already emits `sitemap-index.xml` and lists pages only (no endpoints, no 404); confirm `/about/` and `/resume/` are in it and `og.png` and `favicon.ico` are not.
6. `/favicon.ico` 404 fix: `src/pages/favicon.ico.ts` returning a valid ICO that wraps one 32x32 PNG of the monogram.
   - ICO with an embedded PNG: a 6-byte header plus a 16-byte directory entry plus the PNG bytes.
   - Render with sharp from the shared SVG builder in `src/lib/monogram.ts`.
   - Nothing conflicts: `public/` has no `favicon.ico`, and Astro writes the route to `dist/favicon.ico` the same way it writes `favicon.svg`. Never add a `public/favicon.ico` later, or the two collide.
   - In `BaseLayout`, add `<link rel="icon" href="/favicon.ico" sizes="32x32">` before the SVG icon link.
7. Verify:
   - build, twice; `og.png` and `favicon.ico` are byte-identical across the two builds
   - `curl -sI` each of `/og.png`, `/favicon.ico`, `/robots.txt`, `/sitemap-index.xml` against `npx astro preview` and check status 200
   - `file dist/favicon.ico` reports an icon; `file dist/og.png` reports 1200 x 630
   - built HTML still has no `<script>`, and `dist/` holds no `.woff` file

## Phase D: review nits from plan 04

Independent of A to C.

1. `src/lib/links.ts` `isExternal`: treat protocol-relative `//host/...` as external unless the host is internal. `new URL('//host/x')` throws without a base, so parse every href against the site origin (`new URL(href, 'https://shreyasj.com')`) and call it external when the protocol is http or https and the host is not internal. Mailto, tel, anchors and relative paths stay internal.
2. ProseLink: throw a build error when `href` is missing or empty, instead of rendering a dead link. The component cannot see the MDX file name, so the message names `Astro.url.pathname`.
3. `src/content.config.ts` writing loader: when an item's URL fails to parse, throw an error that includes the item title and the bad value, not a bare "Invalid URL". Keep the existing fail-loud / dev fail-open behaviour exactly as it is.
4. The "contributions in the last year" line is body size, not micro text. No change.
5. Verify: build. For item 1, add a tiny assertion run (node one-liner in the scratchpad) covering `//shreyasj.com/x`, `//github.com/x`, `/about`, `#top`, `https://github.com`, `https://shreyasj.com/about`, `mailto:`.

## Phase E: accessibility and Lighthouse

Runs after A to D are pushed.

1. `npx astro build && npx astro preview`.
2. Run Lighthouse from the scratchpad against `/`, `/projects`, one project page, `/about`, `/resume`, `/writing`, `/404`, on mobile and desktop presets.
   - Target is 95+ on all four categories, CLS 0. Report the scores.
   - Lighthouse audits the light theme (headless Chrome's default). Dark-theme contrast is covered by the Phase A script.
   - `/404` is requested at its own URL. Reached through a missing URL it returns status 404 and fails the SEO status audit by design; that is not a defect.
   - If Performance is under 95 on the local preview only, re-run that page against the Workers preview URL before changing code: the local server has no compression.
3. Keyboard pass on `/`, `/about` and one vermilion project page:
   - tab order
   - visible focus on every link and button in both themes, on each field (chalk on ultramarine, midnight on marigold, white on vermilion)
   - skip link works
4. Screenshots at 375/768/1280/1920 for `/`, `/about` and `/resume`.
   - Check no horizontal scroll at 375 (Playwright: `document.documentElement.scrollWidth <= innerWidth`). The hard shadows extend left, so check with a card hovered too.
   - Panel fits 1280x720.
5. Built-output checks from brief 10, on the final build: no `<script>` in HTML; no `transition`, no `border-radius` above 0, `animation` only inside the two guards; reduced motion shows the static states.
6. Fix what fails. Re-run the failing checks.

## Finish

- Update `CLAUDE.md` only where it is now wrong:
  - mention `src/data/` (`profile.ts`, `activity.json`) under Project layout
  - the palette rule should point at "brief v4 palette"
- Run `/simplify`, then `/code-review --fix`, then build, commit, push.
- Confirm the Workers Builds preview check run succeeds on the pushed head (`gh api repos/UncannyJ33/shreyasj.com/commits/<sha>/check-runs`). The preview URL is `https://feat-home-page-shreyasj-com.shreyas-jejurkar.workers.dev`.
- On the preview URL, `curl -sI` `/og.png`, `/favicon.ico` and `/robots.txt`: status 200 and content types `image/png`, an icon type, `text/plain`. Workers sets the type from the file extension, not from the route's header, so this is the check that counts.
- Final report lists the ten rulings above for the design lead, with rulings 1, 4, 8 and 10 marked as the ones most likely to be overruled.

## Review notes (Fable)

Reviewed 2026-12-02 against the brief diff, every file under `src/`, `node_modules` and the npm registry. No source file was touched and no build was run.

Dependencies and ordering
- Added step A0: the brief, ideation notes and this plan were uncommitted, so the code would have followed a spec that was not in history.
- Stated the order (A, B, C, E; D free) and what B and C each need from A.
- Token renames: the draft's list missed NavLink (`bg-amber`), the `--board` token (HeroBoard, NotFoundBoard) and the four-hue assumptions in `blocks.ts` and BrickMeter (`rand() * 4`, index arrays `[1, 2, 3]`). Because the Tailwind whitelist drops unknown classes silently and an unfilled SVG shape is black, added explicit built-output checks. Content MDX uses no color names, so nothing breaks there.
- The draft's grep for `rose` matches `prose`; replaced with whole-word and class-shaped patterns.
- Open Graph route: `satori` and both `@fontsource/*` packages are not installed (the Astro font cache is WOFF2 only); the registry has satori 0.64.3 and the WOFF files for both families. sharp is present only through `astro`; kept the instruction to add it, at a deduping range. Linux sharp binaries are in the lockfile. Added the `.ts` object-syntax note, the `Uint8Array` body, the font path rule and a fallback for the stacked text shadow.
- `fs.existsSync`: the draft said "from the project root, not the cwd", which cannot be done from page frontmatter (`import.meta.url` points into the build output). Changed to a cwd-relative path, with the reason it is safe here.
- `/favicon.ico`: no conflict today. Added the warning about `public/favicon.ico`, the shared SVG builder and the `<link>` tag.

Approach, against the brief
- Added "Brief gaps and rulings": ten places where the brief contradicts itself or is silent, each with a decision so builders do not guess. My best calls; the design lead can overrule.
- Spelled out what the draft left as "re-ink per section 5": three field contexts for text, links and focus (the vermilion band needs white, today's band hard-codes midnight), the units chart's quarter cells, removal of the chart and button hover swaps, the highlight copy being clipped by the viewBox, the monogram viewBox, and one rule for the display shadow.
- Changed `theme-color` from the page background per scheme to ultramarine, because the top edge of every page on a phone is the ultramarine header.

Edge cases added
- Light theme: display text is ultramarine there (needs the `--display` alias); marigold fields and shadows are low contrast against cream (reported, not fixed).
- Print: token reset so dark-mode visitors do not print cream on white, no shadows, grid reset, and a print check in both schemes.
- Empty profile arrays: the row code is never exercised while they are empty, so the brief's sample-row check is now in Phase B.
- Button pressed state: flicker when the hit box itself moves.
- Workers Builds: nothing new needs `gh`; added content-type checks on the preview URL, since the route's header is not what Workers serves.
- Lighthouse: light theme only, the `/404` status audit, local preview versus Workers for Performance.
- Zero client JS: `<script>` check after Phase C and in Phase E.

Scope
- Cut: the general tile and its fallback (unreachable), the favicon offset copy, per-scheme `theme-color`.
- Added: one shared row component in place of three copies, `handle` in `socials`, a shared inks const, shared activity loading for the hero and the Open Graph image, brief section 10's built-output checks.
- Kept Phase D item 4 as a recorded no-change decision.
