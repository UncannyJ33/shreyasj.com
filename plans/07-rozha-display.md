# Plan 07: Rozha One display face, remove /lab/

Branch: `feat/home-page`. Spec: `docs/design/brief.md`, updated 2026-12-02 for Rozha One (sections 2, 7 and 10, plus the dated entry in `docs/design/ideation.md`). Hard rules: `CLAUDE.md` "Design rules (anti-slop)". Use American English spelling in all copy, comments and docs.

SJ chose Rozha One for the display step, with Bricolage Grotesque as the fallback. Health stays teal. `/lab/` has done its job.

Order: Step 0, then Step 1 (remove `/lab/`) before Step 2 (display face). `lab.astro`'s `<Font>` tags type-check against the font config, so `astro check` fails if the lab families leave the config while the page still exists. Step 3 (Open Graph) does not depend on Step 2. Commit at the end of each step, once its checks pass.

Tools: Playwright and Lighthouse live in the session scratchpad (`pw` and `lh` folders; reinstall there if they are gone). Neither goes in `package.json`. Throwaway check scripts go in the scratchpad too.

## Step 0: commit the spec

Commit `docs/design/brief.md`, `docs/design/ideation.md`, `docs/design/references.md` (its American-spelling pass is part of the same design-lead change) and this plan, by explicit path.

## Step 1: remove /lab/

1. Delete `src/pages/lab.astro`. In `astro.config.mjs`, call `sitemap()` with no filter, and delete the Alfa Slab One, Rye and Shrikhand entries from `fonts`. Keep the Rozha One entry; Step 2 changes it.
2. Remove `<slot name="head" />` from `src/layouts/BaseLayout.astro`. The lab was its only user.
3. Leave `ContentImage`'s `invert` prop and `.invert-dark` alone. Plan 06 kept them because brief section 5 still specifies the flag, and the lab never used them.
4. There are no packages to uninstall. The three lab faces came from the Fonts API's Fontsource provider, never from npm. Only `@fontsource/bricolage-grotesque` and `@fontsource/hanken-grotesk` are installed, and only the Open Graph route reads them. Removing the config entries meets brief section 10.
5. Grep and expect no hits: `grep -rniE "/lab\b|lab\.astro|alfa|\brye\b|shrikhand|d0207f|0b8448" src astro.config.mjs`. A bare `lab` would match "label", "available" and so on.
6. Verify:
   - `npm run build` passes.
   - `dist/lab` does not exist, and `dist/sitemap-0.xml` has no `/lab`.
   - `dist/_astro/fonts` holds four files: Hanken 400 and 700, Bricolage 700, Rozha 400.

## Step 2: display face

1. Font config (`astro.config.mjs`). Give the Rozha One entry `fallbacks: []`, and replace the "Lab-only display candidates" comment with one line saying why.
   - Why: the Fonts API names each family with a hash (`"Rozha One-7797e92e2b090af5"`). By default it also adds a metric-adjusted Arial and `sans-serif` to the CSS variable.
   - The brief's literal stack (`"Rozha One", "Bricolage Grotesque", …`) would therefore match no `@font-face` and render in system-ui.
   - With `fallbacks: []`, `--font-rozha-one` holds only the hashed family, so it can sit in front of `--font-bricolage`. Checked in `node_modules/astro` 7.4.13 (`optimize-fallbacks.js`, `collect-component-data.js`).
2. `src/styles/global.css`:
   - Display tokens: `--text-display: clamp(2.25rem, 1rem + 5vw, 5.5rem)`, `--text-display--line-height: 1.05`, `--text-display--letter-spacing: 0`.
   - After the `@theme` blocks, unlayered: `@supports (font-size: 1cqi) { :root { --text-display: clamp(2.25rem, 13cqi, 5.5rem); } }`. The `text-display` utility reads `var(--text-display)`. An unregistered custom property resolves `cqi` on the element that uses it, so the size follows that element's query container, not `:root`.
   - `main { container-type: inline-size; }`. BaseLayout's `main` is the only `main` and is the content column. Use plain CSS rather than Tailwind's `@container` class, so a missing utility cannot drop it silently. Nothing positioned lives inside `main` (the only `absolute` elements are in the panel), so the layout containment this brings moves nothing.
   - Make the `.text-display` rule in `@layer components` the single home of the display step:
     - Add `font-family: var(--font-rozha-one), var(--font-bricolage); font-weight: 400; font-synthesis: none; hyphens: none; word-break: normal; overflow-wrap: break-word; text-wrap: balance;`.
     - Change the shadow to the brief's two steps: `-0.015em 0.015em 0 S, -0.03em 0.03em 0 S`, where S is `var(--shadow-ink, var(--vermilion))`.
     - Update its comment: two steps, Rozha.
     - The resolved stack is Rozha, then Bricolage, then Bricolage's metric-adjusted Arial Bold, then `sans-serif`. The 400 request falls to the only Bricolage face (700), unsynthesized.
   - Fix the `.font-heading` comment. It cites "Adversarially" at display size, and display elements will no longer carry that class.
3. The eight display call sites drop `font-heading` and `font-bold` and keep `text-display`:
   - `src/components/HeroBoard.astro`, `src/components/ClosingSlab.astro`
   - `src/pages/about.astro`, `src/pages/projects/index.astro`, `src/pages/projects/[slug].astro`, `src/pages/resume.astro`, `src/pages/writing.astro`, `src/pages/404.astro`

   Both classes must go. They are utilities, so they beat the components layer, and the unlayered `.font-heading` rule's `hyphens: auto` beats it too. No `font-normal` is needed, because the rule sets 400. Don't add `font-display`, `tracking-*` or `leading-*` classes: no such tokens exist under `--*: initial`, and Tailwind drops unknown classes silently. The panel name, section headers and project h2s stay Bricolage 700 (`font-heading text-heading font-bold`), unchanged.
4. Font loading (`BaseLayout.astro`), per brief section 2 ("Preload Hanken 400 and Rozha 400"):
   - Add `<Font cssVariable="--font-rozha-one" preload />` after Hanken's. Every page has display type, so it belongs in the layout.
   - Keep Bricolage's `<Font>`, but drop its `preload`. A preloaded Bricolage competes with Rozha, and if it lands first the display text paints in Bricolage and then swaps.
5. Keep the words "container" and "transition" out of comments in `.astro` and `.ts` files. Tailwind scans those files and emits the matching utilities.
6. Verify:
   - `npm run build` passes.
   - In the built output:
     - The CSS in `dist/_astro` has `container-type:inline-size` and the `@supports` block with `13cqi`, with no `.container{` rule and no `transition`.
     - Every page's head preloads the Rozha file and the Hanken 400 file, and not the Bricolage file.
     - `grep -rn text-display src | grep -E "font-heading|font-bold"` has no hits.
   - Playwright against `npx astro preview`:
     - Setup: wait for `document.fonts.ready`. Then assert that the `FontFace` whose family starts with `Rozha One-` has status `loaded`, and that CDP `CSS.getPlatformFontsForNode` on a display element reports `Rozha One`. The computed `font-family` shows only the stack, not the face in use.
     - Overflow sweep, in the dark theme only, since layout does not depend on theme. Cover every built page (each `dist/**/index.html`, plus `/404`) at 320, 375, 768, 1024 and 1280. Brief section 10 includes 320. On each, check:
       - `scrollWidth <= clientWidth` for the document and for each `.text-display` element.
       - No word in a display element splits across lines. Split the text on whitespace and after hyphens, since the brief allows breaks at existing hyphens ("mm-harness"). Make a `Range` per word and require exactly one client rect of nonzero width.
       - Don't compare rect heights with the line height. Rozha's content area (ascent plus descent, well over 1.3em) is taller than the 1.05 line, so every word would fail.
     - Expected margins for "Adversarially" (6.33em) on `/projects/research-claim-checker/`, from the real paddings (`main` `px-4` and `xl:px-[3rem]`; hero board, slab and project band 24px, then 40px from `md`):

       | Width | Type size | Word width | Room |
       |---|---|---|---|
       | 320 | 37.4px | 237px | 240px |
       | 375 | 44.6px | 282px | 295px |
       | 768 | 88px | 557px | 656px |
       | 1024 | 82.2px | 520px | 552px |
       | 1280 | 88px | 557px | 744px |

       At 320 the word is only 3px from breaking. If any check on the primary face fails, stop and report the word width and box width. The 13cqi coefficient and the paddings are the design lead's call.
     - Fallback pass: block the Rozha file request (its URL is in the `"Rozha One-…"` `@font-face` in the page head). Run `/` and `/projects/research-claim-checker/` at the five widths. Expect CDP to report `Bricolage Grotesque` and no overflow. At 320, "Adversarially" in Bricolage (6.47em) is 242px in 240px, so `overflow-wrap` breaks it there. Report that; don't fail on it.
     - Screenshots: `/`, `/projects/research-claim-checker/` and `/404` at 320, 375 and 1280, in dark and light. Look at least at `/` and the research page at 375 and 1280.

## Step 3: Open Graph image

1. `npm install @fontsource/rozha-one`. Version 5.3.0 is on the registry and ships `files/rozha-one-latin-400-normal.woff`. satori needs WOFF or TTF, not WOFF2.
2. In `src/pages/og.png.ts`:
   - Set the name in Rozha One 400 with `textShadow: -1.44px 1.44px 0 vermilion, -2.88px 2.88px 0 vermilion`. That is brief section 7's two-step rule at 96px.
   - Replace the satori Bricolage font entry with the Rozha WOFF, read through the existing `font()` helper.
   - The role line stays Hanken.
3. After that, nothing uses `@fontsource/bricolage-grotesque`: the site's Bricolage comes from the Fonts API provider, not the package. Run `npm uninstall @fontsource/bricolage-grotesque`.
4. Verify: build, then open `dist/og.png` and look at it.
   - Rozha has a deep descent, so check that the "j" in "Jejurkar" clears the role line at the current `lineHeight: 1` and `marginTop: 24`.
   - If the "j" crowds the role line, raise `marginTop` to 40, the next step on the spacing scale.

## Finish

- Lighthouse (scratchpad `lh`), mobile and desktop, on `/`, `/about` and `/projects/research-claim-checker/`, against `npx astro preview`. Target 100 in all four categories, CLS 0.
  - The Fonts API can only make metric-matched fallbacks from local system fonts, not from Bricolage, so a late Rozha swap can shift text.
  - If CLS is above 0, read the `layout-shifts` audit. If display text shifted, confirm the Rozha preload is in the head and re-run.
  - If the shift persists, stop and report. Don't change `font-display`: it decides what a visitor sees on a cold load, which is a design call.
- Run `/simplify`, then `/code-review --fix`, over this plan's diff from the Step 0 commit. Commit their fixes on their own, build, and push.
- Check that the Workers Builds check run for the pushed head succeeds (`gh api repos/UncannyJ33/shreyasj.com/commits/<sha>/check-runs`, polling every 60s for up to 20 minutes).
- On the preview, `https://feat-home-page-shreyasj-com.shreyas-jejurkar.workers.dev/lab/` returns 404, and `/` preloads the Rozha file.

## Review notes (Opus)

Reviewed 2026-12-02 against the uncommitted brief diff, `src/`, the built `dist/`, `node_modules/astro` 7.4.13 and the npm registry. No source file was touched and no build was run.

Dependencies and ordering
- Moved "remove /lab/" ahead of the display work. The old Step 1 removed the lab families from the font config while `lab.astro` still rendered `<Font cssVariable="--font-alfa-slab-one">` and the rest, so Step 1's build would fail `astro check`, and its commit would be broken.
- Added `docs/design/references.md` to Step 0. It is modified (American spelling) and belongs to the same design-lead change.
- `@fontsource/*`: only `bricolage-grotesque` and `hanken-grotesk` are installed, and only `og.png.ts` reads them. The lab faces were never npm packages, so there is nothing to uninstall. After Step 3, `bricolage-grotesque` has no user and comes out. Confirmed that `@fontsource/rozha-one` 5.3.0 ships the latin 400 WOFF.
- Container sizing: `main` has no `container-type` today; the plan adds it.
  - Nothing positioned lives in `main`, so layout containment moves nothing.
  - Inline-size containment only stops content from widening the grid track.
  - Every display element (hero, slab, eight h1s) is inside `main`, so no `cqi` falls back to the viewport.
- Arithmetic: computed from the real classes; see the table in Step 2. 375 and 1280 match the brief.
- Display rule placement: the call sites carry `font-heading font-bold`. Those utilities beat a components-layer font, and the unlayered `.font-heading { hyphens: auto }` beats `hyphens: none`. Without removing both classes, the step would ship Bricolage with hyphenation and no error. Replaced "add `font-normal`" with that removal.
- CLS: the Fonts API cannot make metric fallbacks for a Bricolage fallback. Lab runs on a local preview with Rozha preloaded should still show CLS 0. The Finish step now says what to do if they don't.

Fidelity to the brief
- Font stack: the brief's literal family names cannot match, because the Fonts API hashes them (seen in `dist/lab/index.html`). Specified `fallbacks: []` on Rozha plus `var(--font-rozha-one), var(--font-bricolage)`. That keeps the brief's intent (Rozha, then the loaded Bricolage 700), but `system-ui` drops out in favor of Bricolage's metric-adjusted Arial Bold and `sans-serif`.
- Preloads: the brief says Hanken 400 and Rozha 400. The plan had made the Bricolage preload a Lighthouse experiment; it now follows the brief.
- Widths: added 320, which brief section 10 lists. Named the widest-word page, `/projects/research-claim-checker/`.
- Brief items for the design lead to fix (not edited here):
  - Section 2's literal stack (see above).
  - Section 2's 768 and 1024 figures. It says 624px of room and 78px type; the real figures are 656px, and 82.2px with 552px of room.
  - Section 2's "Bricolage fallback fits at every width" fails at 320 (242px in 240px).
  - Section 10's "uninstalls" for packages that were never installed.

Edge cases added
- Word-split check: the old test compared word rect height with line height. Rozha's content area is taller than a 1.05 line, so every word would fail. Changed to one client rect per word, with hyphen-joined parts counted separately.
- Face check: computed style cannot show which face rendered. Use the `FontFace` status and CDP `getPlatformFontsForNode`, including a pass with Rozha blocked.
- Built-output greps for the `@supports` block, the container rule, the preloads, a stray `.container` or `transition` utility, and the four font files.
- Open Graph: a check that Rozha's deep "j" clears the role line.
- Checked, no step needed:
  - Light theme: `--display` and the shadow inks are unchanged.
  - Print: the existing rule removes all text shadows, and `main` stays the container, so the clamp resolves against the printed column.
  - 404: the board has no text, and its h1 is covered by the sweep.

Scope
- Resolved the conditionals: the head slot goes (lab was its only user), and `invert` stays (plan 06's ruling). Removed the "find it" step.
- Narrowed screenshots from 56 to 18 (3 pages, 3 widths, 2 themes). Moved the overflow checks, which do not depend on theme, to every built page at five widths.
- Commits now happen per step as the work goes, and the `/simplify` and `/code-review` fixes get their own commit.
