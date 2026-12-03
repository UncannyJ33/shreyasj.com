# Plan 10: the SJ logo

Branch: `feat/sj-logo` off `main`, in a worktree. Pull `main` first, because the daily bot commits there. Run `npm ci` in the worktree, which has no `node_modules`. Merging deploys production, so the merge waits for SJ's OK.

## Inputs

SJ designed two logo images in nano banana, both 512x512 PNG:
- **Shadow version:** marigold slab-serif "SJ" with a hard vermilion offset copy, on blue. In the image the copy sits **down and to the right** of the letters, about 18px right and 21px down. Scratchpad `images/20.png`.
- **Flat version:** the same letters without the shadow. Scratchpad `images/21.png`.

The scratchpad is `/private/tmp/claude-501/-Volumes-Dock-Storage-Projects-portfolio-website/647d752d-0587-461e-af97-4d03dae4cac1/`.

Measured in review (2026-12-03):
- The letters are the same pixels in both images (103 edge pixels differ out of 44,452). One trace serves both versions.
- The vermilion is a flat offset copy of the letters, not an extrusion. One translation explains it to within 1 or 2px of edge slop.
- The flat image is clean. Its luminance histogram has two peaks (background about 47, letters about 175, on 0 to 255). The letter mask has exactly two components, S and J, with no specks and no enclosed counters. Letter bounding box: 368x244 at x 76, y 119.

The colors in the images are close to the palette, not exact. The build uses the palette inks only:
- background about #3220C5 / #2C1CC6 (palette ultramarine #3420CC)
- letters about #E8A828 (marigold #F2AB33)
- shadow about #C83818 (vermilion #D8321E)

## Decisions (Opus)

1. **The serif SJ replaces the block monogram as the site's one mark** everywhere the monogram appears today: the panel (sidebar and compact header), `favicon.svg` and `favicon.ico`. A new `apple-touch-icon.png` also uses it.
   - Why: the header mark and the tab icon should be the same mark.
   - The block motif stays in the brick strip, the board and the game.
2. **Which version goes where:**
   - The **shadow version** goes in the panel and the touch icon.
   - The **flat version** goes in the favicons. This is plan 05's ruling: at 16 and 32px the offset copy only blurs the letters.
3. **Unchanged:** the OG image and the resume PDF.
4. **No wordmark.** The panel already sets the name in type next to the mark.
5. **The shadow falls down and to the left**, the mirror of SJ's image. (Added in review.)
   - Why: brief section 1 says the hard shadow is "always down and to the left" (display type, buttons, tiles), and the mark sits next to that type.
   - Open item for SJ, asked at the end of the build: his image has it down and to the right. Flipping it is one sign in `LOGO_SHADOW`.
6. **The shadow is a moved copy of the traced letters, not a second trace.** (Added in review.)
   - Why: the letters match in both images and the shadow is a flat offset copy (see Inputs). A copy keeps the letters identical in both versions and lets decision 5 flip the direction.
   - It also avoids a fringe. With a nearest-color mask, the letter-on-blue edge pixels classify as vermilion, so a traced silhouette would put a vermilion hairline on edges that have no shadow.
   - The old monogram and the display type already draw the shadow this way.
7. **The logo geometry lives in `src/lib/logo.ts` as constants, not as SVG files under `src/`.** (Added in review.)
   - Why: `src/lib/inks.ts` and `global.css` say their hex values are the only ones in `src/`, and the contrast script asserts it. SVG files with hex fills would break that.
   - It also matches today's pattern (`monogram.ts`, `Monogram.astro`, the favicon routes), so there is no `?raw` import, no `set:html` and no attribute injection.
   - Standalone SVGs for use outside the site go in `docs/design/logo/`, which is neither served nor scanned by Tailwind.

## Steps

1. **Keep the originals.** Copy them to `docs/design/logo/sj-shadow-original.png` and `docs/design/logo/sj-flat-original.png`. These are not served. Do this first: a reboot can clear the scratchpad.

2. **Vectorize.** Tooling stays in the scratchpad; nothing is added to `package.json`. Use potrace, either `brew install potrace` or the `potrace` npm package installed in the scratchpad. Scratch scripts can load sharp from the repo's `node_modules`.
   - Trace the **flat** image only.
     - Upscale it 4x with lanczos (sharp), then threshold luminance at the midpoint between background and letters (about 110). Edges then fall at half coverage, and curves follow sub-pixel positions.
     - potrace settings: turdsize drops specks, alphamax about 0.8 to 1 keeps the serif corners sharp, and curve optimization stays on with a modest tolerance.
     - Keep the path data at or under about 6 KB, in 512px units, rounded to one decimal.
   - Measure the shadow offset from `20.png`: the best-fit translation of the letter mask onto the non-background mask. Review measured about (+18, +21). Mirror x per decision 5, which gives about (-18, +21).
   - Write the results into `src/lib/logo.ts` as one generated block, marked as generated:
     - `LOGO_PATH`: the letters' `d`
     - `LOGO_BOX`: the letters' x, y, width and height
     - `LOGO_SHADOW`: dx and dy
   - Write two standalone SVGs from the same data. Each has a viewBox cropped tight to what it draws (for the shadow version, the letters plus the shadow) and no background:
     - `docs/design/logo/sj-shadow.svg`: the letter path filled `#D8321E` and moved by the offset, then the letter path filled `#F2AB33`
     - `docs/design/logo/sj-flat.svg`: the letter path filled `#F2AB33`
   - → verify: render both SVGs at 512 over #3420CC with sharp, next to the originals, into one comparison PNG in the scratchpad.
     - The letters match the originals. The shadow version differs from `20.png` only in the shadow's direction.
     - No wobble on straight stems or serifs, and the serif corners stay sharp.
     - The S apertures and the J hook are intact.
     - No specks.

3. **Wire the site.**
   - `src/lib/logo.ts` replaces `src/lib/monogram.ts`. Besides the constants, it exports two functions, both built from `inks` the way today's favicon is:
     - `faviconSvg()`: a #3420CC square with the flat letters centered, glyph width about 90% of the canvas. The old monogram filled 93%, and every pixel counts at 16px.
     - `touchIconSvg()`: a 180 square, #3420CC full bleed, with the shadow version centered and about 15% padding. Its root `<svg>` carries `width="180" height="180"`. sharp rasterizes an SVG at its intrinsic size, so a viewBox-only SVG smaller than the output would be upscaled and blur.
   - `src/components/Logo.astro` replaces `Monogram.astro` and is built the same way:
     - Its root element is the `<svg>`, with no wrapper. Otherwise Panel's `max-lg:[&>svg]:h-6 max-lg:[&>svg]:w-auto` rule silently stops matching.
     - It draws `<path class="fill-vermilion" transform="translate(dx dy)">` first, then `<path class="fill-marigold">`, both with `d={LOGO_PATH}`. It uses the classes, never hex.
     - The viewBox spans the letters plus the shadow.
     - `aria-hidden="true"` and `class="block shrink-0"`. It is decorative, because the name follows.
     - On desktop it is 61px tall, the old monogram's height: 5 rows at a 12px pitch, minus the 2px gap, plus the 3-unit offset. The old monogram was 133px wide; the new mark is then about 89px wide. Set the `width` and `height` attributes, so there is no layout shift.
     - Below `lg`, Panel's existing rule makes it 1.5rem tall. In `Panel.astro`, change only the import and the tag name.
     - The `<svg>` box's left edge, which is the shadow's edge, sits on the panel's content edge, as the old monogram's did. No negative margin.
   - `src/pages/favicon.svg.ts` and `src/pages/favicon.ico.ts` import `faviconSvg()` from `../lib/logo`. Keep the existing ICO wrapper code, and change its comment from "of the monogram" to "of the logo".
   - New `src/pages/apple-touch-icon.png.ts`: renders `touchIconSvg()` to a 180x180 PNG with sharp (already a dependency).
     - In `BaseLayout.astro`, add `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`.
   - In the `src/lib/inks.ts` header comment, add the touch icon to the list of code that cannot read CSS.
   - Delete `src/lib/monogram.ts` and `src/components/Monogram.astro` once a grep shows no other importer. Review found only `Panel.astro` and the two favicon routes; the OG image and `tests/` do not use it. Don't touch `src/lib/blocks.ts`: `BlockChart` and `RankBars` still use `cellsPath`, `PITCH` and `GAP`.

4. **Social exports.** Render `docs/design/logo/sj-shadow-1024.png` and `docs/design/logo/sj-flat-1024.png` with sharp from the step 2 SVGs in `docs/design/logo/`:
   - #3420CC full bleed, letters centered
   - padded so a circle crop (GitHub and cal.com avatars) clips nothing: the glyph's bounding box fits inside the inscribed circle with margin
   - rasterized at 1024 (set the root size or sharp's `density`), not upscaled from a smaller render

5. **Docs.**
   - `docs/design/brief.md`:
     - Section 1, the hard-shadow list: replace the Monogram bullet with the logo. The letters are drawn twice, a vermilion copy offset down and to the left (about 7% of the letter height) under the marigold letters.
     - Section 3 (the layout paragraph) and section 5 ("Panel, compact" and "Panel"): change "monogram" to "logo".
     - Section 4 covers cell art only ("All art is inline SVG made of `<rect>` cells", "no hand-drawn shapes"), so the logo leaves it. Remove 4c and its letter grid, and change "three places" in the title to "two places".
     - Add a **Logo** entry to section 5:
       - SJ's serif SJ, traced from his image. It is the one artwork the engine does not draw.
       - The geometry lives in `src/lib/logo.ts`. The originals, the standalone SVGs and the 1024 exports live in `docs/design/logo/`.
       - The shadow version goes in the panel and the touch icon; the flat version goes in the favicons.
     - Leave section 0's table and section 9 as they are. Section 0 is history, and section 9 counts four shadow uses, which is still true.
   - `docs/design/ideation.md`: add a dated entry.
   - `CLAUDE.md` Project layout: in the `lib/` line, change "monogram" to "logo".
   - American English spelling. No em dashes in site copy.

## Verify

- `npm test` and `npm run build` (astro check) pass with zero errors.
- `grep -rni monogram src` returns nothing. `grep -rnoE '#[0-9a-fA-F]{6}\b' src` finds hex only in `inks.ts` and `global.css`.
- Playwright screenshots (the scratchpad `pw` folder):
  - the panel at 1280x800 and 375x667, in dark and light schemes; at 375 the shadow still reads at 1.5rem
  - `favicon.ico` decoded to 32px, and `favicon.svg` rendered at 16px; both read as "SJ"
- `/apple-touch-icon.png` returns 200 with `image/png`, 180x180.
- No layout shift from the panel mark. Lighthouse on the home page stays at 95 or above in every category.
- Push the branch and report the preview URL `https://feat-sj-logo-shreyasj-com.shreyas-jejurkar.workers.dev`.

## Review notes (Opus)

1. **Shadow direction corrected in Inputs.** Measured in `20.png`, the copy sits down and to the right (+18, +21), not down and to the left. Added the other measurements too: the letters are identical in both images, the shadow is a flat copy, the flat image is clean, and the bounding box.
2. **New decision 5: build the shadow down and to the left.** Brief section 1 says it is "always down and to the left". SJ's image disagrees, so it goes to him as an end-of-build question. Flipping it is one sign.
3. **New decision 6: one trace, and the shadow is a moved copy.** Dropped the three-color masks. Letter-on-blue edge blends classify as vermilion, so a traced silhouette would leave a vermilion hairline on edges with no shadow. Added the tracing method: 4x upscale, a midpoint luminance threshold, and alphamax tuned for serif corners.
4. **New decision 7: geometry as constants in `src/lib/logo.ts`, not SVG files in `src/assets/brand/`.** Hex in `src/` outside `inks.ts` and `global.css` breaks a stated invariant that the contrast script checks. `Logo.astro` copies the `Monogram.astro` pattern with `fill-*` classes. The standalone SVGs move to `docs/design/logo/`. On the import question: `?raw` works in both `.astro` and `.ts` in Astro 7.4.13. Astro's SVG import gives a component, not markup, so it cannot feed the favicon routes. Constants need neither.
5. **Desktop height: 53px became 61px.** The pitch is 12 (10px cell plus 2px gap), so 5×12−2+3 = 61. The new mark is about 89px wide.
6. **The root of `Logo.astro` must be the `<svg>`,** or Panel's `[&>svg]` rule silently stops matching. The left edge is the svg box (the shadow's edge), with no negative margin, as before.
7. **Touch icon and 1024 exports render at output size.** sharp rasterizes at intrinsic size, so a small viewBox would be upscaled and blur.
8. **Favicon glyph width: 80% became 90%** (the old monogram filled 93%), for legibility at 16px.
9. **Added references the plan missed:**
   - the ICO route comment
   - the `inks.ts` comment
   - the `CLAUDE.md` `lib/` line
   - the monogram bullet in brief section 1
   - brief section 4 is cell-only, so 4c becomes a section 5 Logo entry and the title becomes "two places"
   - Dropped the `src/assets/brand/` line from `CLAUDE.md`. Confirmed that the OG image and the tests don't import the monogram.
10. **Branch: added `npm ci` in the worktree.** Verify: added greps for "monogram" and for stray hex in `src/`, plus a check that the shadow reads at 375.
SJ decision (2026-12-03): keep the shadow down and to the left, matching the site.
