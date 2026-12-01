# Design references: reconnaissance notes

Facts only. "(inferred)" marks anything not directly measured or seen. Screenshots live in
`/private/tmp/claude-501/-Volumes-Dock-Storage-Projects-portfolio-website/647d752d-0587-461e-af97-4d03dae4cac1/scratchpad/refs/`
as `<n>-<name>-desktop.png` (1440x900) and `-mobile.png` (390x844). Downloaded HTML/CSS/JS are in `refs/site<n>/`.

## Method notes and caveats
- Screenshots: headless Chrome, `--virtual-time-budget=15000`, throwaway profile. Static frame at load, so anything that needs scroll, hover, or longer than 15s is not captured.
- Byte counts are from `curl` without `--compressed`, so they are uncompressed sizes. Only assets linked from the initial HTML were summed; lazy chunks loaded later (routes, 3D scenes, models, textures, images, fonts) are NOT included. Real transfer weight is higher for the WebGL sites.
- "Doc time" is `curl -w %{time_total}` for the HTML document only, from this machine. It is not page load time.
- Font and color lists are grep counts of the CSS, which includes unused presets (Framer sites especially). Treat them as "present in CSS", not "visible on screen".
- Site 5 (shubhu.site) returned HTTP 429 plus a Vercel Security Checkpoint page to curl. Its HTML came from Chrome `--dump-dom` instead; its CSS and JS bytes could NOT be measured.
- Sites 7 (bruno-simon) and 8 (bricelab) did not render a usable frame headless; see their sections.
- SJ's rules (shorthand "R"): never Inter, Instrument Serif, Geist; no monospace; no em dashes; no pills; no borders everywhere; no animation; no complex line art; no micro text below UI components; weights Regular+Bold only; max 4 type sizes; max 2 colors and 3 shades; no dividers.

---

## 1. Cindy Ly
**URL and SJ's take:** https://www.cindyly.design. "likes the simplicity and how things are clearly categorized."

**First screen:** Off-white grid-paper background. Top bar: logo mark + "CINDY LY" left, "LINKEDIN / EMAIL / RESUME" right. Center: a glossy 3D-looking Tamagotchi keychain with the name "Cindy" on it (rendered; no WebGL string found in assets, so probably image or video, inferred). Headline "I craft for *emotion.*" wraps around it (sans + pixel italic serif). Under it "product designer" and "currently: design @recharge" (blue link). A macOS-dock-style bar at bottom with three icons: works, quests, profile. Footer corner: "LAST UPDATED 11/26".

**IA and navigation:** Single landing screen acting as a desktop/OS metaphor. Three labelled destinations (works, quests, profile) in a bottom dock, plus top-bar external links. Categories are the three dock items (inferred that each opens a section or window; I did not click). Mobile keeps the same layout; headline stacks and the top nav is clipped at the right edge ("EMAIL" cut off).

**Projects presentation:** Behind the "works" dock folder (not visited). Not visible on the first screen.

**Outreach/contact:** Top-bar EMAIL (mailto:cindykimly@gmail.com), LinkedIn, Resume. No scheduling.

**Type:** DM Sans (headline/body), DM Mono (labels, nav, subtext), "EditorialNew" (pixel-rendered italic serif for the accent word). Weights in CSS: 300/400/500/600/700, mostly 400. Sizes in CSS: roughly 10+ distinct (13,14,15,16,18,21,30,36,48,64px).

**Color:** Off-white (#fafafa/#e9e9e9), charcoal (#2d2d2d), slate gray (#4a4d55), one blue link color; green #22c55e and amber #fbbf24 appear in CSS (status dots, inferred). On-screen: neutral plus 1 blue accent; the dock icons and toy add pastel pink/blue/yellow. About 2 UI hues + imagery.

**Motion/interaction:** Interactive dock and toy (inferred: Tamagotchi screen is animated; pixel goldfish). Page ships 5 Astro script modules.

**Weight and speed:** HTML 182,470 B; 17 `<script>` tags (5 linked + inline); linked JS 43,821 B; CSS 99,606 B; doc time 0.13s. WebGL/three: none found. Astro static site (inferred fast).

**Rule violations vs SJ's rules:** Monospace (DM Mono) heavily used; uppercase micro labels ("LAST UPDATED 11/26") below UI size; more than 4 sizes; pixel serif is decorative; animated toy; glossy illustration is complex art; more than 2 colors; dock is a bordered/shadowed card. Wide letterspaced caps nav.

**Borrow / Avoid:**
- Borrow: tiny set of clearly named destinations (works, quests, profile) visible on first screen, which maps to SJ's "clearly categorized".
- Borrow: one-line identity ("product designer", "currently: ...") right under the headline.
- Borrow: top-right plain text links for Email / LinkedIn / Resume.
- Avoid: mono labels and the OS-dock metaphor chrome; clipped nav on mobile.

---

## 2. Tom John
**URL and SJ's take:** https://www.tomjohn.design/?sidebar=about&at=10.75,0.75,59&camera=0.53,45,35.3,12.03,1.49. "likes the side panel, hates how slow it is; open-world concept is dope but no point implementing it."

**First screen:** Headless desktop frame is black with a narrow left rail (~64px) and a side panel: small avatar, "I'm Tom, I'm a product designer living on the road. I design at Vercel." with a pixel-art glyph at the end. The 3D world behind did not render (black). Mobile frame is near-empty (2.7KB image), failed to show content.

**IA and navigation:** An open-world 3D scene (camera position encoded in the URL query string: `sidebar`, `at`, `camera`) with a left side panel for text content ("about" is one value of `sidebar`). Navigation is by moving the camera through the world plus panel sections (inferred).

**Projects presentation:** Not visible in capture; presumably points in the 3D world surfaced in the side panel (inferred).

**Outreach/contact:** Cal.com link found in bundle: `cal.com/tomjohn/ditherface` (appears to be a product page link, not necessarily a booking CTA, inferred). No mailto found.

**Type:** Geist (sans), Geist Mono, Geist Pixel Square (pixel glyph in text). Weights in CSS: 100, 400, 500 (most), 600. Sizes: 9,10,12,13,16,18,22,34,68px (about 9).

**Color:** Pure black, white, #ededed, warm browns/oranges in CSS (#dcae90, #3a2a1f, #0e0a09) and a cold blue-gray (#2b3342), probably for the 3D scene (inferred). On-screen: black + white.

**Motion/interaction:** 3D open world, camera animation, pixel/dither effects. Heavy. SJ states it is slow.

**Weight and speed:** HTML 1,328,972 B (1.3MB document); 386 `<script>` tags; linked JS 2,628,915 B across ~28 files; CSS 275,972 B; doc time 1.22s. Next.js + Turbopack. WebGL (three-style renderer string found).

**Rule violations vs SJ's rules:** Geist and Geist Mono (both banned); monospace; heavy animation; 9+ sizes; pills (border-radius 999px used 39 times in CSS); 3D open world.

**Borrow / Avoid:**
- Borrow: persistent left side panel holding the person's text content next to the main stage ("likes the side panel").
- Borrow: shareable state in the URL (panel + position).
- Avoid: 1.3MB HTML and 386 script tags; anything that makes the panel wait on a 3D scene ("hates how slow").
- Avoid: building the open world at all (SJ: no point).

---

## 3. Melike Turgut
**URL and SJ's take:** https://meliketurgut.com. "clicking through the elements is cool but too confusing, navigation unclear."

**First screen:** Warm light gray (#eaece5) full-bleed. Small caps-ish corner text: "MELIKE TURGUT" top-left, "PRODUCT DESIGNER / NEW YORK" top-right. Center line: "me [8 glossy 3D balloon icons: bow, flower, bean, pretzel, zigzag, heart, swirl, clover] like" in large dark olive (#3e4310-ish, inferred from screenshot). Bottom-left blurb: "I spent the last 15 years designing products people love ... Along the way were these 8 chapters." Bottom-right: EMAIL, LinkedIn, X.

**IA and navigation:** The 8 balloon icons are the nav: each is a "chapter" (inferred: click opens a project/chapter transition, CSS names `trick-transition`, `plot-slider`, `secret-note`). The icons have no labels on screen, which is the likely source of SJ's confusion. On mobile the sentence overflows horizontally (only "me" + bow visible) so the nav is effectively broken at 390px.

**Projects presentation:** Via the 8 icon chapters (not opened). Count of 8 is stated in copy.

**Outreach/contact:** Plain text links bottom-right: Email, LinkedIn, X. No scheduling.

**Type:** Agrandir and AgrandirTight (sans, main), PP Editorial New (serif, accent), Belmonte Ballpoint (handwriting, probably the secret note). Weights: 400 (9), 200 (2). Sizes: 14,16,18,20,28,32,68, clamp(96-124px) display (about 7-8).

**Color:** Pale warm gray bg, dark olive text, mid-gray secondary (#999c96), white; plus the multicolor 3D icons. UI is roughly 1 hue (olive); imagery adds ~7 hues.

**Motion/interaction:** WebGL (three.js `WebGLRenderer` appears 38 times) for the balloon icons; page transitions; custom slider. Heavy for a landing page.

**Weight and speed:** HTML 13,879 B; 4 `<script>` tags; linked JS 704,157 B (runtime chunks); CSS 47,539 B; doc time 0.09s. WebGL: yes.

**Rule violations vs SJ's rules:** Light weight (200) used; more than 4 sizes; tiny uppercase corner text; animated; complex 3D art; 8 hues from icons.

**Borrow / Avoid:**
- Borrow: one-sentence identity and a clean corner-anchored layout with lots of whitespace.
- Avoid: unlabeled icon navigation (SJ: "navigation unclear"). Every nav target needs a visible text label.
- Avoid: a headline that doubles as the menu and overflows on phones.

---

## 4. Yogi Suria
**URL and SJ's take:** https://ysuriadesign.com. "best one so far; still kinda complex but works much better than others; likes all the interactive elements and that you can schedule calls directly (wants to build that later)."

**First screen:** Thin bright-blue bar at the top. Wordmark "Yogi Suria" top-left; X and Telegram icons top-right. H1 "Design partner for Web3 and AI builders." A floating card (photo, "Talk to Yogi", blue "Mail me" button) right-middle. A horizontal strip of project thumbnails (dashboards, device mockups) across the lower third, with a scrolling ticker of tweet-style testimonials at the bottom. Light gray (#dfdfdf-ish) background.

**IA and navigation:** Essentially a single page: value-proposition headline, always-visible contact card, thumbnail strip as the project index (horizontal), social proof ticker. No traditional nav bar found on first screen. Mobile keeps headline, strip, and ticker (card appears hidden on first mobile screen, inferred).

**Projects presentation:** Horizontal row of large image tiles with cut corners (clipped corner shape); clicking opens a case (inferred; not clicked). Testimonial ticker doubles as proof.

**Outreach/contact:** "Talk to Yogi / Mail me" card, always on the first screen. Mailto found: `mailto:reachout@yogindersuria.live?subject=Project%20enquiry`. I found NO Cal.com/Calendly string in the HTML or linked assets, so direct call scheduling that SJ mentions is not confirmed by static analysis; it may live in a later section or external link (not verified).

**Type:** Inter Display and Inter (main, per CSS), plus Gellix, Gilroy/Manrope, FK Raster Sharp in other sections. Weights 400/500/600/700 (and variable). Sizes: 6,11,16,18,20,72,82,100px and more (about 8+).

**Color:** Light gray bg, near-black (#0f0e0e) text, one saturated blue accent (#0052ff). Other hues (#ff642b orange) appear in CSS. On screen: neutral + 1 blue; thumbnails supply others.

**Motion/interaction:** Framer site; Spline 3D viewer script (`spline-viewer.js`) and WebGL renderer in the bundle; marquee ticker; hover states. Heaviest interactive feel of the "simple" group.

**Weight and speed:** HTML 1,102,445 B (inlined Framer data); 15 `<script>` tags; linked JS 3,792,863 B across ~27 files; CSS 53,725 B; doc time 0.20s. WebGL: yes (Spline).

**Rule violations vs SJ's rules:** Inter Display / Inter (banned); many sizes and weights; cut-corner tiles and card with decoration (line-art swirl in contact card); animated marquee; pills/rounded buttons in places; images supply extra colors.

**Borrow / Avoid:**
- Borrow: a persistent, always-visible contact card on the first screen with a single obvious action ("likes ... schedule calls directly", wants "easy outreach" like #5).
- Borrow: a project strip visible without scrolling; one-sentence positioning headline.
- Borrow: social-proof strip, as a plain list rather than a marquee.
- Avoid: Inter, Spline/3D payload (1.1MB HTML + 3.8MB JS), the marquee animation.

---

## 5. Shubhu
**URL and SJ's take:** https://www.shubhu.site. "likes it a lot; simpler, does really well, keeps it simple while allowing easy outreach."

**First screen:** Faint grid-paper background. Top bar: handwriting-style purple logo "Hey! This is Shubhu :)" left; "Home, Playground, Lab, Resume, Contact" right. Hero: a blue pixelated Mona Lisa cutout overlapping a pixel-serif headline typing out "I design, build ...". Below: "Projects" label with filter chips "All / Web / App" (All selected, light blue fill), then a 2-column grid of large project cards (lime-green and coral/sky imagery).

**IA and navigation:** Classic top nav (5 items) over a single scrolling home: hero, then filterable project grid. Filters (All/Web/App) are the categorization. Mobile: logo only visible in top bar (nav collapsed or hidden, inferred), cards stack in one column and are cropped at the right edge.

**Projects presentation:** 2-column card grid on desktop, large cover images with rounded corners, filter chips above. Details on click (not visited).

**Outreach/contact:** "Contact" nav item. Cal.com is embedded (`cal.com/positronx/quick`, `cal.com/embed/embed`) plus `mailto:shubhendukumar125@gmail.com`. So outreach options are email AND an inline booking widget, via one nav click.

**Type:** Could not read CSS (blocked). Visually: a neutral grotesk sans for nav/UI, a pixel-style serif headline, a handwriting script logo. Specific families unconfirmed. Dom CSS shows Vercel's checkpoint styles only (ui-monospace fallback etc.); not usable.

**Color:** Off-white bg, black text, one electric blue (hero, selected chip, Mona Lisa), plus purple logo, plus project-image colors. On-screen: neutral + blue + purple.

**Motion/interaction:** Typewriter/animated headline, pixel Mona Lisa overlap, Cal.com embed. Next.js app (about 10 chunk scripts in DOM, 21 `<script>` tags incl. inline).

**Weight and speed:** MEASUREMENT FAILED for bytes (Vercel checkpoint/429 to curl; doc time 0.15s is for the checkpoint page, not the site). Page rendered fine in headless Chrome within the 15s virtual budget. WebGL: not detected in DOM (assets not retrievable).

**Rule violations vs SJ's rules:** Pills (filter chips are rounded pills, border outlines on the unselected ones); animation; script and pixel decorative faces; more than 2 hues; micro text not observed.

**Borrow / Avoid:**
- Borrow: plain top nav with 5 labelled items, one of which is Contact (SJ: "simple", "easy outreach").
- Borrow: category filters over the project grid (SJ: "clearly categorized" from #1), but as text tabs not pills.
- Borrow: Cal.com embed behind the Contact item (matches SJ's wish to schedule calls).
- Avoid: animated hero, novelty fonts, and outlined rounded chips.

---

## 6. Elaya
**URL and SJ's take:** https://elaya.design/#works. "really cool, much easier to go through things and find info about the person."

**First screen:** Two-column desktop layout. Left: fixed rounded white card containing nav "Works / Pricing / Contact" (Works underlined orange), a "Available for new project" status with orange asterisk, H1 "Helping founders turn ideas into great products", a 3-line paragraph, a gray "Book a call >" button, then Email (elaya.designer@gmail.com), Links (X), and Location (United Arab Emirates, live clock 16:35:11). Right: a scrolling 2-column masonry/grid of project screenshots on a light gray bg.

**IA and navigation:** Fixed left info panel + scrolling right project grid. Anchor-based nav (`#works`). Everything needed to contact or understand the person is visible simultaneously with the work. Mobile: the info panel is not in the first mobile frame (the top is blank gray, then the 2-col project grid starts lower); panel content likely above or collapsed (inferred; mobile frame shows empty top area).

**Projects presentation:** Image-only tiles in a 2-column grid, no visible titles on the first screen, rounded corners. Click opens details (not visited).

**Outreach/contact:** Strongest of all: "Book a call" button (`cal.com/elaya/15min`), visible email text, X link, availability status, timezone clock. All on first screen, no click.

**Type:** Framer site. CSS lists Inter, Geist, Space Grotesk (Space Grotesk appears to be the main face on screen, inferred). Weights present 400/500/600/700/900. Sizes in CSS: 16, 18 plus Framer calc variables; on screen about 4-5 sizes (H1, body, nav, labels).

**Color:** Light gray bg (#ebebeb), white panel, black text, one orange accent (asterisk, underline), gray button. About 1 hue plus neutrals; project images add color.

**Motion/interaction:** Live clock, hover states, Cal.com popup; Framer runtime (react + motion). No WebGL string found.

**Weight and speed:** HTML 299,823 B; 11 `<script>` tags; linked JS 1,249,015 B (from framerusercontent); CSS inline (0 linked); doc time 0.27s. WebGL: no.

**Rule violations vs SJ's rules:** Inter/Geist present in CSS (possibly unused); dividers (dashed rule inside panel, table grid lines in the lower panel area); rounded card with border; gray button with gradient look; labels ("Email", "Links", "Location") are small text; weights up to 900 in CSS.

**Borrow / Avoid:**
- Borrow: a fixed left panel that carries name/pitch/status/contact while the work scrolls on the right. Directly fits SJ's liking for a side panel (#2) without the 3D slowness.
- Borrow: "Book a call" as the primary visible action; email shown as plain text beside it.
- Borrow: status line ("Available for new project").
- Avoid: grid-line dividers in the panel; gradient button; unlabeled image-only project tiles (hard to tell what a project is without hover).

---

## 7. Bruno Simon
**URL and SJ's take:** https://bruno-simon.com. "coolest but insanely overcomplicated; hard to find projects or what he does. Don't complicate to this degree."

**First screen:** FAILED TO RENDER headless. Desktop (with and without `--disable-gpu`) and mobile frames are a solid dark purple gradient (#1e1a24-ish): this is the loading/preloader state, never reaching the scene. No content observed. From knowledge (not measured here): a drivable 3D car world where projects are physical areas (inferred, prior knowledge).

**IA and navigation:** Not observable. HTML is a bare shell (`<div>` root) with 3 `<script>` tags. Page text references three.js Shading Language (TSL) in source.

**Projects presentation:** Not observable.

**Outreach/contact:** Not observable.

**Type:** Fonts in CSS: Pally (Bold/Medium/Regular), Amatic SC, Nunito, Segoe UI fallback; a `--font-mono` variable used 14 times. Weights: 400/500/600/700.

**Color:** CSS palette: #251f2b / #1d1721 (dark purple), #ffceca (pink), #d5ff95 (lime), #ff8641 (orange), white. Multiple hues (about 4-5).

**Motion/interaction:** Full 3D game; WebGPURenderer (57 mentions) with WebGL fallback (3). 

**Weight and speed:** HTML 58,883 B; 3 `<script>` tags; linked JS 4,314,331 B (one huge bundle); CSS 38,958 B; doc time 0.61s. Models, textures, audio are additional and unmeasured. WebGL/WebGPU: yes.

**Rule violations vs SJ's rules:** All the big ones: animation, monospace, many hues, 3D art, rounded fonts and decorative faces.

**Borrow / Avoid:**
- Avoid: any scene that hides the projects (SJ: "hard to find projects or what he does").
- Avoid: a 4.3MB JS bundle for a portfolio.
- Borrow: nothing structural per SJ ("Don't complicate to this degree"). Tone of delight only, if at all.

---

## 8. Brice Lab
**URL and SJ's take:** https://www.bricelab.dev. "likes the futuristic design philosophy, hates the load time (took a full minute)."

**First screen:** First headless run (with `--disable-gpu`): black page with "Something went wrong!" and a "Show Error" button (an error boundary; WebGL/WebGPU unavailable without GPU). Retry without `--disable-gpu`: black loader screen with a faint 3x3 crosshair grid, a dotted wireframe cube, a lime-green hatched progress bar, a large counter at bottom-left (cropped "-926..."), a dot-matrix icon top-right and a vertical label "SESSION 0X7F3A-BD". Site content never appeared in the 20s virtual budget. I could not reproduce or verify SJ's "full minute" figure.

**IA and navigation:** Not observable beyond the loader. Page title: "Brice Deguigne - Interactive 3D Experiences". Lazy chunks named `Scene`, `open`, `about` (suggests a 3D scene plus an "about" view and an "open" state, inferred).

**Projects presentation:** Not observable.

**Outreach/contact:** Meta description says "Available for freelance projects". Contact UI not observed.

**Type:** PP Supply Sans Ultralight (display, loader, preloaded), Geist Mono (preloaded), Space Grotesk, plus CSS variables for display/body/readout/counter. Weights: 100, 300, 500.

**Color:** Black, white, lime/chartreuse progress bar; CSS also has #70b0fa / #9fb6d9 / #a7b2d6 (blues), #ef4343 red, #ea733a orange. On loader: black + white + lime.

**Motion/interaction:** Heavy preloader with animated counter, dotted cube, glowing grid; WebGPURenderer (47 mentions), real-time 3D.

**Weight and speed:** HTML 3,013 B (shell); 1 `<script type=module>`; linked JS 2,041,028 B (main + Scene + open + about, modulepreloaded at low priority); CSS 41,536 B; doc time 0.12s. Textures, models, and further chunks are additional and unmeasured. WebGL/WebGPU: yes.

**Rule violations vs SJ's rules:** Geist Mono and monospace; weight 100/300; heavy animation; many hues; micro text (the vertical session label); line-art cube; a loader at all.

**Borrow / Avoid:**
- Borrow: the black + one lime accent restraint on the loader as a color idea only (2 colors).
- Borrow: nothing in structure; SJ likes only the "futuristic philosophy".
- Avoid: any preloader or gate before content (SJ: "hates the load time"). Ship HTML that is readable immediately.
- Avoid: error-boundary dead ends when GPU is missing; content must not depend on WebGL.

---

## Cross-site comparison

| # | Site | Nav model | Type families | Hue count (UI, inferred) | JS weight (linked, uncompressed) | WebGL | SJ sentiment |
|---|---|---|---|---|---|---|---|
| 1 | Cindy Ly | Top links + bottom OS-style dock (works/quests/profile) | DM Sans, DM Mono, EditorialNew | 2 + imagery | 44 KB | n | Positive: simple, clearly categorized |
| 2 | Tom John | 3D world + left side panel, URL-state | Geist, Geist Mono, Geist Pixel | 1 (b/w) + scene | 2.6 MB (+1.3 MB HTML) | y | Mixed: loves panel, hates slow, 3D "dope" but skip |
| 3 | Melike Turgut | Unlabeled icon chapters + corner links | Agrandir, PP Editorial New, Belmonte Ballpoint | 1 + 8 in icons | 0.7 MB | y | Mixed: cool but confusing nav |
| 4 | Yogi Suria | Single page, contact card, thumbnail strip, marquee | Inter Display, Inter (+Gellix, Gilroy, FK Raster) | 2 (gray + blue) | 3.8 MB (+1.1 MB HTML) | y (Spline) | Best so far; complex but works; likes interactivity and call booking |
| 5 | Shubhu | Top nav (5 items) + filtered project grid | Not measured (sans + pixel serif + script) | 3 (blue, purple, neutral) | not measurable | not detected | Positive: simple, easy outreach |
| 6 | Elaya | Fixed left info panel + scrolling project grid | Space Grotesk (Inter, Geist in CSS) | 2 (orange + neutral) | 1.2 MB | n | Positive: easy to go through, find person info |
| 7 | Bruno Simon | 3D drivable world | Pally, Amatic SC, Nunito | 4-5 | 4.3 MB | y (WebGPU) | Coolest but overcomplicated; projects hard to find |
| 8 | Brice Lab | 3D scene behind a preloader | PP Supply Sans, Geist Mono, Space Grotesk | 2 loader (b/w + lime), more in CSS | 2.0 MB (+ lazy) | y (WebGPU) | Likes philosophy, hates load time |

## Patterns SJ responds to
Derived from his comments plus what was observed.
- **Few, labelled categories visible immediately** (Cindy's dock, Shubhu's nav and All/Web/App filters). The one negative case is Melike's unlabeled icons.
- **A side or fixed panel that carries identity and contact** (Tom's panel, Elaya's left card), as long as it does not wait on heavy assets.
- **Easy outreach on the first screen:** Yogi's contact card, Shubhu's Contact + Cal.com embed, Elaya's Book a call. Yogi and Elaya both put the action next to a plain statement of what the person does.
- **A plain statement of what the person does within the first screen** (Yogi's H1, Elaya's H1, Cindy's tagline). The 3D sites lose him exactly here (Bruno, Brice).
- **Interactivity as seasoning, not the gate:** he likes interactive elements on Yogi but disliked confusion on Melike and Bruno.
- **Speed matters directly:** two of his three negatives are about load time (Tom, Brice). Static/low-JS sites (Cindy 44 KB, Elaya no WebGL) are the ones he calls simple. Caveat: Yogi is 3.8 MB JS and he still rates it best, so interactivity and clarity outweighed weight there; I did not measure his perceived speed of it.
- **Where his reference sites conflict with his own rules:** nearly all use mono, Inter/Geist, pills, animation, or more than 2 hues. His taste (likes) is about structure; the rules are about styling, so structure is borrowable while styling is not.

---

# Round 2

## Round 2 method notes
- Tooling: Playwright with installed Google Chrome (`channel: 'chrome'`, headless), fresh context per variant. Screenshots at 1440x900 and 390x844, `colorScheme` light and dark, plus 5-step desktop scroll (`<n>-<name>-scroll1..5.png`), toggle screenshots (`-toggle-from-light/dark`), and extras (`9-sumitsharma-game-*.png`, `11-heckel-fine1..6.png`, `13-qray-blocks-*.png`, `12-falak-contact.png`). Same `refs/` dir as round 1.
- Perf numbers are measured in the page after `load` + 3s on a warm-network, cache-empty context: `transferSize` sums (compressed, wire bytes; cross-origin resources without Timing-Allow-Origin report 0, so totals can undercount). Lazy content after the first 3s (and anything triggered by scroll) is mostly NOT included. WebGL = a canvas that returned a webgl/webgl2 context.
- Headless Chrome ran with GPU paths that worked for 11 (WebGL scene rendered).
- Scroll-driven tech is grepped from loaded JS/CSS strings; a string hit means "present in bundle", not "drives the visible effect" (inferred where noted).
- Rules shorthand "R" = CLAUDE.md "Design rules (anti-slop)".

## 9. Sumit Sharma
**URL and SJ's take:** https://sumitsharma.pro. "one of my favs, super simple easy to navigate, clear sections for pages, and the little mini-game inside is dope. Would be awesome to be able to integrate some tetris elements... by far the best one I've seen and it seems more developer oriented. works for mobile and web and it adjusts light and dark mode as needed."

**First screen:** Cream background (#faf8f3) with a blue dithered-pixel shader band across the top ~250px (canvas 2880x1280 backing store). Centered 640px column: wordmark "Sumit Sharma" left, "Work / Writing / About / Craft" + GitHub + X icons + moon toggle right. Round avatar (dithered blue portrait, 600x600 canvas), "Hola" (cycles "Hello. Hola. नमस्ते."), name, "Design engineer", a two-line intro with three product links with tiny app icons (Glyph, Glaze, Design Skill), "You can reach me on GitHub, X or by email." Below: "Collections" list: Writing / Craft / About / Résumé, each a label left and a one-line description right.

**IA and navigation:** Top nav of 4 text items (Work -> /projects, Writing -> /blog, About -> /about, Craft -> /craft), all real routes. Home is a long single column of labelled lists: Collections, Projects (All, List/Grid toggle, 6 items with one-line descriptions), Experience (3 rows: Craon, Glyph, Metry AI, each with role and year), Latest writing (4 rows with month), Activity (GitHub contribution graph), footer. Projects are not categorized beyond an "All" link and a List/Grid view switch. Mobile: nav collapses to "Open menu" (hamburger) plus theme toggle, same single column, dither band narrower.

**Projects presentation:** Text rows (title, one-line descriptor, e.g. "Glyph: AI brand identity for your next idea"). Internal case pages for Glyph, Glaze, Slate; Design Skill, Fedup Studio, INeedThis link out to their own sites. A hover "Preview" thumbnail exists (buttons "Preview Glyph" etc., inferred hover preview).

**Outreach/contact:** Footer: "Email" with a copy-to-clipboard icon (mailto:sumitsharma9128@gmail.com), "Book a call" (plain link `https://cal.com/sumit-sharma/15min`, opens cal.com in a new tab, no embed), "Source". Also GitHub, X, Résumé (Google Drive). Intro sentence also links email.

**Type:** Body falls back to a custom face `portfolioSans` (renders on screen; h1/h2 too), Geist Sans / Geist Mono / Manrope are declared in the font stack but showed "unloaded" in `document.fonts` (not used on first screen). Weights seen on screen: 400 (30 text nodes), 500 and 550 (1 each). Distinct font sizes on first screen: 5 (13, 14, 15, 15.5, 20px). h1 is 20px.

**Color:** Light: bg #faf8f3, text #1d1d20, two grays (#39352f, #736d64), one blue (dither band, ~#2f5ee8). Dark: bg #000, text #f1f0ee. GitHub-graph greens in Activity. So about neutral + 1 blue + green only in the graph.

**Motion/interaction:** Animated dither shader band, greeting cycles languages, row hover highlight (soft rounded background), snake game (below). `data-reveal` attributes on sections (scroll reveal, inferred from the attribute name).

**Weight and speed:** Document 14,273 B transferred. DCL 656 ms, load 689 ms. Total 676,452 B across 41 requests; JS 222,334 B transferred (701,439 B decoded). Next.js (app router, CSS modules, Tailwind CSS present). Canvas: 2 (hero shader + avatar), WebGL: yes.

**Rule violations vs SJ's rules:** Animated dither header and rotating greeting (R: no animation); hover row highlight is an animated-state change; 5 sizes (R: max 4); weights 500/550 (R: 400/700 only); Geist declared (R: banned, but not rendered); icons/app logos; contribution graph is line-art-ish data viz with greens (R: colors). No pills, no mono, no dividers, no borders on the first screen. Close to SJ's rules otherwise.

**Borrow / Avoid:**
- Borrow: one narrow centered column, short intro, then labelled lists with a label left and a muted description right. "Collections" as the real site map on the first screen. Directly maps to "clear sections for pages".
- Borrow: footer with Email (copy button) + "Book a call" + Source.
- Borrow: the game-in-the-data idea (below): a developer-native toy built from SJ's own data.
- Borrow: theme handling that follows system preference and has a manual toggle (matches the CLAUDE.md dark-mode standard).
- Avoid: the animated dither shader band (R: no animation; also the only WebGL cost on the page).

### Scroll and motion
Scroll-through (5 steps, page is only ~2044px tall, 1440x900): no pinned or scrubbed sequences. Normal document scroll; the header is sticky/fixed (2 sticky/fixed elements counted); sections have `data-reveal` (IntersectionObserver is present in the layout and page chunks, so reveal-on-scroll is likely, inferred). Row hover shows a soft rounded highlight and a "↗" arrow on external rows. No GSAP, Lenis, CSS scroll timelines or Framer Motion strings found.

### Mini-game (priority)
- **Where:** Home page, "Activity" section near the bottom (also on /craft, /about, /blog, project pages: the same `Quiet_activityBoard` markup appears in the shared chunks). The section is a 53x7 GitHub contribution graph of the real past year (1,413 contributions, labelled "Updated 25 Oct 2026").
- **Idle state (autoplay):** A red/orange snake runs on its own across the graph. It is a BFS pathfinder: each tick it routes to the nearest contribution cell with a non-zero level, "eats" it (cell fades to level 0), and grows (max 64 segments, body tapers in width). When none are left it resets (`data-snake-*` attributes, `activityControls`). Buttons under the graph: "Pause snake" and "Play a round".
- **Trigger:** Click "Play a round". Status line changes to "Use arrow keys or the controls. Edges wrap around." Buttons become "Back to animation" and "Restart round"; four on-screen arrow buttons (up, left, down, right) appear for touch. Board gets a focus ring and takes arrow keys.
- **Manual mechanic:** Classic snake on the contribution grid. A food dot (orange with a red ring) appears on a free cell, you steer with arrows, edges wrap around (modulo on columns and 7 rows), each food collected adds a segment and increments "N collected · length M", self-collision ends the round ("Round over · N collected. Play another round?"; button becomes "Play again"). Tick is ~145 ms. In my headless test I confirmed the mode switch, the food dot and controls, and the status text; I did not play to game over (status text did not change during my 6 timed key presses, so the collected counter was not observed incrementing, treat "N collected" wording as read from source).
- **Tech:** SVG + vanilla JS (no canvas, no library). Game loop is `requestAnimationFrame` with a 145 ms step accumulator, pauses when `document.hidden` and respects `prefers-reduced-motion` (disables autoplay, button reads "Motion reduced"). Cells are SVG `<rect>` (8x8, rx 2) with `data-col/row/level`; snake segments are SVG `<line>` elements with round caps; head is a rotated glyph.
- **JS cost and loading:** The game logic is a ~22 KB (decoded) function in the shared `app/layout-*.js` chunk (it is not a separate chunk), which loads on page load, not lazily. No extra requests fired when "Play a round" was clicked. Cost is effectively 0 extra beyond the ~22 KB inside the layout chunk (compressed size not separately measured).
- **Tetris integration (inferred feasibility):** The grid is plain SVG with data attributes, so a falling-block variant could reuse the same cell grid and the same rAF stepper. Note qray.dev (13) already ships a "blocks" footer mode.

### Light and dark
- Auto: yes. Light (`prefers-color-scheme: light`) = html class `light`, bg rgb(250,248,243); dark = class `dark`, bg rgb(0,0,0). Two `theme-color` metas with media queries. Manual toggle: yes, "Toggle colour theme" button (moon/sun icon) in the header (also on mobile next to the hamburger). Mechanism: next-themes style (inline script sets `class` on `<html>` before paint, stores `theme` in localStorage, e.g. `{"theme":"dark"}` after clicking; default follows the system). No flash observed in screenshots. Tokens are CSS variables (`--green-0..4` etc.).

---

## 10. Kush Chaudhary
**URL and SJ's take:** https://www.kushchaudhary.com/. "very very cool, a bit simpler and I feel like I can probably do better."

**First screen:** White page, a keyboard-hint nav "[h] home  [p] projects  [s] sound  [t] theme" in a ~740px column. "Kush Chaudhary" (24px) with a blue "[Open to work]" link and "Based in India" plus a flag on the right. A dense one-paragraph bio with pipe separators and blue inline links (Snipmatic, CrossPostHub, Voxer, Dev.to, Medium). "you can find me on x, linkedIn, github, peerlist and cal.com". Then a GitHub contribution graph in blues (Dec to Nov, "1,301 contributions in the past 365 days"), then "* experience", "* currently working on", "* projects", "* contributions" blocks.

**IA and navigation:** Two pages (home, /projects) via the keyboard-hint nav; letter hotkeys h, p, s, t (inferred from the bracketed labels). Home is one long scroll with asterisk-prefixed section headings: experience (2 roles with logos and date ranges), currently working on, projects (3 with logos and one-liners), contributions (3 OSS items with bounty/prize notes). Mobile: single column (dark/light screenshots are identical since the site ignores the OS scheme).

**Projects presentation:** Logo + name + one-line description rows; link out to each product.

**Outreach/contact:** Inline link line "x, linkedIn, github, peerlist and cal.com" where cal.com links `https://cal.com/kushchaudhary/15min` (plain link, no embed). "[Open to work]" status tag. No mailto found on the first screen.

**Type:** Inter only (body, h1, h2). Weights on first screen: 400 (63 nodes), 500 (1). Distinct sizes first screen: 3 (14, 16, 24px). 

**Color:** White bg, near-black text, grays, and one bright blue (#0e87fc) for links, status, graph, and asterisks. Dark theme: black bg. About 1 hue.

**Motion/interaction:** Sound toggle ("Disable sound" button, `[s] sound`), theme toggle with keyboard hotkey, hover/tap sounds (inferred from the sound toggle). Spline strings in a chunk (inferred as a library string, canvas count 0 so nothing rendered).

**Weight and speed:** Document 20,953 B. DCL 494 ms, load 494 ms. Total 641,400 B over 40 requests; JS 295,922 B transferred (900,639 B decoded). Next.js + Turbopack, Tailwind. Canvas 0, WebGL no.

**Rule violations vs SJ's rules:** Inter (banned); bracketed hotkey labels read as monospace-style chrome though the font is Inter; asterisk bullets; dense pipe-separated bio; blue + graph colors; sound; icon-logos; the graph is a color-heavy data viz. Otherwise very low on violations: 3 sizes, 400 weight, no pills, no dividers, no animation on first screen (inferred).

**Borrow / Avoid:**
- Borrow: a bio that links the exact products inline and a single "you can find me on ..." line (easy contact in prose).
- Borrow: contribution graph as a developer signal, "N contributions in the past 365 days".
- Borrow: keyboard hotkeys in the nav as a developer touch (but label them as plain text, not brackets).
- Avoid: the pipe-separated paragraph (hard to scan); cal.com hidden at the end of a sentence (SJ wants booking visible).

### Scroll and motion
5 steps on a 1545px page: ordinary document scroll, no pinned/scrubbed sections. 2 sticky/fixed elements appear mid-scroll (nav/UI chrome, inferred). No GSAP, Lenis, scroll timelines or Framer strings found; IntersectionObserver is present in chunks (reveals possible, inferred).

### Light and dark
- Auto: NO. Rendered identically (light) with `prefers-color-scheme: dark`; html class stays `light`, localStorage empty on first load.
- Manual toggle: yes, "Theme Toggle" button / `[t] theme`. Click sets html class `dark`, bg black, localStorage `{"theme":"dark"}`. So manual only, default light.

---

## 11. Maxime Heckel
**URL and SJ's take:** https://maximeheckel.com/. "Really like this one as well with the Apple-style scroll throughs, but I feel like it's more design oriented? Idk, still looks super cool."

**First screen:** Full-viewport WebGL scene (fixed canvas 1440x900). Desktop load frame is a deep blue blueprint: perspective grid, a translucent glass/refraction "M" shape in the middle, small floating coordinate readouts ("x0: -0.84366 ...", "camera: ...", a commit hash). A floating translucent pill nav at top center: logo, "Index / About / Work / Contact". A scroll ruler "0.00 ... 1.00" in the DOM. Headline "THE ONLINE HOME OF MAXIME'S CRAFT" (text in DOM), then a few paragraphs, a handwritten "Max" signature, "New York, NY / May 2024". Mobile: same scene, text below the fold; nav as a floating bar.

**IA and navigation:** One long page (15,920px tall at 1440 wide) with 4 anchors: Index (hero), About, Work, Contact. Floating nav pill is fixed at the top. Work (~11,159px tall, starting at ~3,780px) is a stack of large device-framed project cards, each linked to an R3F demo (`r3f.maximeheckel.com/...`: glass, refraction, caustics, dof-fbo, fluted-glass, pixel-statue, dithered-waves, sdf7, sdf13, solar, drawing, shaking, responsive) or "Read study" to his blog (`blog.maximeheckel.com/posts/...`). The Work blocks have headings like "Shader light effects", "Creative freedom with post-processing". Categorization: by theme/topic sections of long-form copy, with dates (01.2024, 02.2024). No filters.

**Projects presentation:** Big framed screenshots/video of WebGL experiments on colored gradients with title bottom-left and date bottom-right, plus a tech tag ("React Three Fiber"). Heavily visual, which matches SJ's "more design oriented" read.

**Outreach/contact:** Contact section: "Want to get in touch? Or just say Hi?" Email text `hello@maximeheckel.com`, an anti-bot "magic word" line (blurred text revealed on interaction, inferred), Twitter, Bluesky, Github, Resume/CV, blog. No cal.com or other scheduler found.

**Type:** Inter (body, h1, h2; lowercase `inter` family name), iA Writer Quattro (body copy and the mono-like metadata, so effectively a monospace-style face is used for dates and the footer metadata table). Weights: 400 (33 nodes), 510 (3), 560 (2), 500 (1), i.e. variable-font weights. Distinct sizes first screen: 4 (8, 14, 16, 24px), the 8px is micro text.

**Color:** Page bg rgb(0,70,176) blue at load with a near-black transition below; text oklch light blue-gray (0.9366 / 0.7716 / 0.6665 at hue 262), so 1 hue in 3 lightness steps over the scene's own colors. Project cards add orange/purple/blue.

**Motion/interaction:** WebGL (R3F, WebGPURenderer string present, TSL, dithering post-process), glass/refraction and caustics shaders, floating glass nav, scroll-driven camera/scene (below), live clock and Dimensions readout in the footer.

**Weight and speed:** Document 18,935 B. DCL 318 ms, load 320 ms. Total 905,779 B over 26 requests in the first 3s (the 3D assets, textures and the remaining demos stream later); JS 589,480 B transferred (1,948,836 B decoded). Canvas 1, WebGL yes. Next.js + Turbopack.

**Rule violations vs SJ's rules:** Nearly everything animated; Inter (banned); monospace-style iA Writer Quattro for metadata; pills (floating pill nav); 8px micro text; weights 510/560; borders, dashed dividers in the footer; complex line art (blueprint grid, circles, rulers); more than 2 colors in project cards. This is the "anti-rules" end of the set.

**Borrow / Avoid:**
- Borrow (structure only): a single long page with 4 named anchors, one section = one thought with a short heading and a paragraph.
- Borrow: a "Metadata" footer (commit hash, last updated, browser, current time) as a developer signature, if kept plain text.
- Avoid: everything that makes it fast to build and slow to load (WebGL hero, 1.9 MB decoded JS), the floating glass pill nav, scroll-hijacked effects.

### Scroll and motion
What I saw at 5 steps of ~3,000px plus 6 finer steps (500, 1000, 1800, 2500, 8000, 15000):
- Page is one 15,920px document. A fixed full-viewport canvas sits behind all content (fixed elements: header 1440x120, canvas wrapper 1440x900, a 1100x900 content layer). As you scroll, the canvas scene changes: bright blue blueprint with the glass "M" at the top; at ~1,800px (About text) the background is a near-black scene with faint shapes; in Work the canvas goes dark and the device-framed cards scroll over it; at the bottom it is plain near-black with a grid-faded footer.
- The Work section is ~11,159px of tall blocks, each pairing a long text paragraph with a big framed demo. 8 sticky/fixed elements are counted. The floating nav stays fixed at top center throughout.
- Technique (from bundles): no GSAP, no Lenis, no `useScroll`/`useTransform` strings. `scrollY` is read in the R3F chunks (JS-driven scene, inferred: camera/uniforms follow scroll progress, with the "0.00 to 1.00" ruler as the progress readout). The only CSS scroll timeline is `animation-timeline: scroll(root block)` inside `@media (hover:none) and (pointer:coarse)` (touch devices only), so on desktop there are no CSS scroll-driven animations; on phones some elements use the CSS timeline. `IntersectionObserver` strings are present (reveals, inferred). Document animations are plain `CSSAnimation`s on a DocumentTimeline, none on a ScrollTimeline in desktop headless.
- So "Apple-style scroll throughs" here = a scene bound to scroll position behind long, sticky-ish text blocks. I did not capture video; scrubbing behaviour between my sample points is inferred from the frames.

### Light and dark
- Auto: NO, and no toggle. Always a dark/blue scheme (`color-scheme: normal`, bg rgb(0,70,176) in all 4 variants). No theme control in the nav (Index, About, Work, Contact only).

---

## 12. Falak Gala
**URL and SJ's take:** https://falakgala.dev/. "very cool looking."

**First screen:** White, ~720px column. Top bar: "Falak." left; "projects / writing / about / contact / extras (dropdown)" and a sun toggle right. "Hey I'm Falak" then a light-blue "Frontend Engineer" line (rotates through "AI Engineer, Frontend Engineer, and Software Engineer", animated, inferred). Three short copy paragraphs with blue wavy-underlined links ("learnings", "projects") and bold-underlined interests (football, valorant, gym). Two buttons: "Available for work" (blue gradient dot) and "Let's Talk >" (mailto). Then "I love building things" with a list/grid view switch and project rows: name, "Work" tag, description, row of tech logos (Python, OpenAI, Gemini, Supabase, TypeScript, React, Next.js), arrow and GitHub icons. Thin blue scroll progress bar at the very top when scrolled.

**IA and navigation:** Top nav 4 items + extras dropdown (bookmarks, stats, site map, llms.txt in the footer). Routes: /projects, /writing, /about, /contact, /bookmarks, /stats. Home sections: hero, projects (list or grid, 4 featured + "All projects"), writing (3 posts + "View All"), GitHub contribution graph (3,897 in the last year), footer with location "Mumbai, India 04:16 IST", visitor count, social icons, then a full-width illustrated Mumbai skyline with a small boat. Mobile: "Open navigation" menu.

**Projects presentation:** Rows with logo-tag stacks of the tech used; List/Grid (Showcase) switch.

**Outreach/contact:** "Let's Talk" = `mailto:hi@falakgala.dev` on home; /contact page has a "Book a call" link to `https://cal.com/falak` (plain link in rendered DOM, no iframe), plus email, X, GitHub, LinkedIn, RSS in the footer. "Available for work" status pill.

**Type:** Geist Sans (body, h1, h2), Geist Mono declared. Weights: 300 (1), 400 (13), 500 (15), 600 (2). Sizes first screen: 4 (11, 14, 16, 20px).

**Color:** Light: #fff bg, #09090b text, #71717a gray, one sky blue (#5cbeff) for accents. Dark: bg #1a1a1a, text #fafafa. Skyline illustration adds warm colors.

**Motion/interaction:** Rotating role text, hover states, scroll progress bar, interactive footer (a boat you can speed up, "Speed up the boat" button, in a `footer-scene`), view-mode switch, scroll-to-top.

**Weight and speed:** Document 14,112 B. DCL 692 ms, load 787 ms. Total 1,817,079 B over 66 requests (the largest of 9-13; skyline art and logos, inferred); JS 403,866 B transferred (1,320,064 B decoded). Next.js + Turbopack, Tailwind. Canvas 0, WebGL no.

**Rule violations vs SJ's rules:** Geist and Geist Mono (banned); pills/rounded buttons with borders and shadows; dividers between project rows and in the footer; animated role text and boat scene; wavy underline links; tech-logo rows (icons); more than 2 colors in the footer art; weights 300/500/600.

**Borrow / Avoid:**
- Borrow: "Available for work" status + a single "Let's Talk" action right under the intro.
- Borrow: footer with location and local time, plain.
- Borrow: List/Grid view switch for projects (SJ's rules would want it as text links, not an icon pill).
- Avoid: the Geist stack, button pills, and the 1.8 MB page weight for a decorative skyline.

### Scroll and motion
5 steps on a 2606px page: normal scroll. A header with 4 sticky/fixed elements (header, progress bar, scroll-to-top button, others) stays on top; a thin blue progress bar fills as you scroll (inferred from the blue line at the top of the scroll5 frame). Footer scene (skyline + boat) is the only illustrated motion. No GSAP, Lenis or Framer strings found.

### Light and dark
- Auto: yes. `prefers-color-scheme: dark` gives html class `dark` (bg rgb(26,26,26)); light gives `light`. Manual toggle: yes ("Toggle theme", sun icon in the header). Click flips the class and stores `theme` in localStorage (e.g. `{"theme":"dark"}`); toggling from dark returns `light`. Standard next-themes behaviour (inferred from the class and storage key).

---

## 13. Qray
**URL and SJ's take:** https://qray.dev/. "works very well, pretty simple design philosophy."

**First screen:** Warm cream background (#f5f0d5) with a subtle top gradient and a few drifting dots (a fixed canvas 1440x900 draws sparse particles). Top: "about work activity contact" left, "theme: light" right, all as underlined text links. A pixel-font "qray" wordmark (Micro 5), subtitle "software engineer · LLM products in TypeScript, React & Python", a 4-line bio with a footnote mark, "Open to remote roles, with EU and US-East overlap." Then "work" with 4 projects (TabStack, KeyLoom, token-larper, dot-text), each: underlined name, one-line description, tiny mono tech line.

**IA and navigation:** One short page (1,173px tall) with 4 in-page anchors (about, work, activity -> /activity, contact -> `#links`). Only "activity" is a separate route. Footer: "elsewhere" GitHub and Email, "now: building at Data Science Dojo", local time "Karachi", "sound: on" toggle, a "mode:" switch, and a footnote "1. A partial index, not a complete record." Mobile: single column.

**Projects presentation:** Plain text rows: link name, a one-line description, a comma-separated stack line. All link to GitHub repos.

**Outreach/contact:** Email and GitHub in the footer; "Open to remote roles" line near the top. No cal.com, calendly or similar anywhere (home only has the one page plus /activity).

**Type:** Nunito Sans Variable (body, h2), Georgia (h1, serif), Micro 5 (pixel wordmark), `ui-monospace` for the tech line. Weights: 400 (18), 500 (4), 700 (1). Distinct sizes first screen: 7 (10.56, 11.52, 13, 15, 16, 20, 50px).

**Color:** Two colors: cream #f5f0d5 background and dark olive-green #273226 text, plus one lighter olive for secondary text (#5b6651). Dark theme: bg rgb(32,40,28). Exactly a 2-color, 3-shade-ish palette.

**Motion/interaction:** Lenis smooth scroll (`lenis` class on html, library string in bundle), fixed particle canvas, "dot-text" style effects, sound, and the footer game strip (below). Looks like the closest of all 13 to SJ's own rules in palette.

**Weight and speed:** Document 1,492 B (client-rendered shell). DCL 239 ms, load 241 ms. Total 182,766 B over 6 requests (the lightest of 9-13); JS 123,062 B transferred (377,594 B decoded). Vite-style hashed chunks (`index-*.js`). Canvas 2 (particles + footer game), WebGL no (2D canvas).

**Rule violations vs SJ's rules:** Uses monospace for tech lines and a pixel display font; 7 font sizes; weights 500; underlined links everywhere; animated particles, Lenis, footer game; 10-11px micro text under project rows; a bordered "mode" button. Otherwise it is the closest match on palette (2 colors) and no pills or dividers on the page.

**Borrow / Avoid:**
- Borrow: a 2-color palette (cream + olive) with all hierarchy from size and weight; "work" as a plain text list.
- Borrow: "now: building at ..." and local time in the footer, a footnote line "A partial index, not a complete record."
- Borrow: the footer game strip as the playful element (below), contained to the footer.
- Avoid: mono tech lines, micro text, Lenis smooth scroll (hijacks native scroll).

### Scroll and motion
5 steps on a 1,173px page (only ~270px of scroll range at 1440x900): effectively one screen of scroll. Lenis smooth scrolling (class `lenis` on `<html>`, library in bundle) with a fixed full-viewport canvas behind the content. 2 sticky/fixed elements (header, canvas). The footer game strip is revealed at the bottom: a ~30px ground line of 8-bit-style shapes at the very bottom of the viewport.

### Footer game (observed, not requested)
A `mode:` button cycles three modes: asteroids -> invaders -> blocks (aria-label "Switch footer game mode. Current mode: ..."). In "blocks" mode small tetromino-like blocks fall and stack along the bottom of the viewport (screenshots `13-qray-blocks-*.png`); I did not interact with it to confirm it is playable vs. an auto-playing ambient scene (inferred ambient). Relevant to SJ's "tetris elements" wish.

### Light and dark
- Auto: NO. With `prefers-color-scheme: dark` the page still loads light (`data-theme="light"`). Manual toggle: yes, a text link "theme: light" in the header (click flips `data-theme` to `dark`, bg rgb(32,40,28), stores `qray-theme` in localStorage). CSS keys on `[data-theme]`, no `prefers-color-scheme` media query in the stylesheet.

---

## Booking sweep (all 13 sites)
Method: Playwright, rendered DOM `outerHTML` and `innerText` plus iframe srcs plus network requests, regex for cal.com, calendly, savvycal, tidycal, zcal, hubspot meetings, google calendar, and "book/schedule a call" CTAs. Home page plus up to 3 internal contact/about pages per site, falling back to /contact and /about. Caveat: sites 2, 3, 7 and 8 are WebGL/canvas-first (2, 7, 8 did not render usable DOM in round 1); a negative there only means nothing appears in the DOM I could load, not that nothing exists in the 3D UI.

| # | Site | Booking found | Provider | Where |
|---|---|---|---|---|
| 1 | Cindy Ly | n | none | Home and sub-page scanned; only mailto/LinkedIn/Resume |
| 2 | Tom John | n (DOM) | cal.com string in bundle only | Round 1 found `cal.com/tomjohn/ditherface` in JS (looks like a product link); no cal.com request or element in rendered DOM on home, /contact, `?sidebar=contact` |
| 3 | Melike Turgut | n | none | Home, /contact, /about: only Email, LinkedIn, X |
| 4 | Yogi Suria | n (DOM) | none found | "Let's talk" mailto card; no cal.com/calendly string, request, or iframe (framer edit iframe only). SJ remembers "schedule calls directly": not confirmed. Could sit behind the contact card click (not clicked) |
| 5 | Shubhu | y | cal.com | Inline embed iframe `app.cal.com/positronx/quick-chat/embed?layout=month_view&theme=dark` on the home page (section at ~3,057px, `border-t ... py-24` block, Contact section); `cal.com/embed/embed.js` loaded. Round 1 noted `cal.com/positronx/quick` |
| 6 | Elaya | y | cal.com | "Book a call" button -> `cal.com/elaya/15min` in the fixed left panel, plus an inline Cal embed iframe (`app.cal.com/framer-placeholder/default/embed?layout=month_view`, `embed.js`); on home and sub-page |
| 7 | Bruno Simon | n (not observable) | none | Home, /contact, /about scanned; WebGPU scene, no DOM links found |
| 8 | Brice Lab | n (not observable) | none | Home, /contact, /about scanned; preloader/3D shell, no booking in DOM ("Available for freelance projects" is only in meta) |
| 9 | Sumit Sharma | y | cal.com | Footer "Book a call" link -> `cal.com/sumit-sharma/15min` (new tab, no embed), on home and /about |
| 10 | Kush Chaudhary | y | cal.com | Home intro line "... peerlist and cal.com", `cal.com/kushchaudhary/15min` (plain link) |
| 11 | Maxime Heckel | n | none | Contact section is email + Twitter/Bluesky/GitHub; "get in touch" CTA only |
| 12 | Falak Gala | y | cal.com | /contact page, "Book a call" link -> `cal.com/falak` (plain link). Home has only "Let's Talk" (mailto) |
| 13 | Qray | n | none | Home and /activity: GitHub and Email only |

Summary: booking exists on 5, 6, 9, 10, 12 (all cal.com). Embedded inline widgets: 5 and 6. Plain-link booking: 9, 10, 12. Not found in the DOM: 1, 2 (string only), 3, 4, 7, 8, 11, 13. Corrects round 1 for site 4 (Yogi): no scheduler found; the one SJ may be thinking of is likely 5, 6, 9, 10, or 12.

## Cross-site comparison (round 2)

| # | Site | Nav model | Type families | Hue count (UI, inferred) | JS weight (transferred / decoded) | WebGL | Light/dark auto | Toggle | SJ sentiment |
|---|---|---|---|---|---|---|---|---|---|
| 9 | Sumit Sharma | 4 text links + collections list, real routes | portfolioSans (custom), Geist and Manrope declared | 1 (blue) + neutrals, greens only in graph | 222 KB / 701 KB | y (dither hero) | y | y | Favorite; simple, clear sections, mini-game, dev-oriented, mobile + light/dark |
| 10 | Kush Chaudhary | 2-page nav with [h][p][s][t] hotkey labels | Inter | 1 (blue) | 296 KB / 901 KB | n | n | y | Very cool, simpler, "I can do better" |
| 11 | Maxime Heckel | Floating pill nav, 4 anchors, one 15,920px page | Inter, iA Writer Quattro | 1 hue in 3 lightnesses + card art | 589 KB / 1.95 MB | y (R3F, WebGPU strings) | n (always blue/dark) | n | Likes scroll-throughs; seems design oriented; looks cool |
| 12 | Falak Gala | Top nav 4 + extras, project list/grid | Geist Sans, Geist Mono | 1 (sky blue) + neutrals | 404 KB / 1.32 MB | n | y | y | Very cool looking |
| 13 | Qray | 4 text anchors, 1 route, footer game | Nunito Sans, Georgia, Micro 5, ui-monospace | 2 (cream + olive) | 123 KB / 378 KB | n (2D canvas) | n | y | Works well, simple design philosophy |

### Round 2 patterns SJ responds to (derived, inferred where noted)
- The two sites he ranks highest in round 2 (9, 13) are single-column, text-first, small-JS pages with a tiny developer toy tied to his own data or the footer (snake on the contribution graph; blocks/asteroids/invaders strip). "Dev-oriented" in his words maps to: GitHub activity graph, source link, stack lines, a game.
- Sumit's site checks his stated criteria on its own: clear section lists, mobile + web, auto + toggle theme. Qray is the lowest-weight site (183 KB, 6 requests) and the closest to his 2-color rule.
- Only 9, 10, 12 give booking by a plain link; none of the round 2 sites embed a widget. Inline embeds exist only on 5 and 6 from round 1.
- Scroll-driven showpiece (11) is the heaviest of the round and the farthest from his rules; his comment hedges ("more design oriented?"). A "scroll through" effect is not found on 9, 10, 12, 13; they use ordinary scroll.
- Tetris: no site has a Tetris game in the DOM I loaded. 13's "blocks" footer mode is the closest (falling blocks, inferred ambient); 9's snake shows the pattern to extend.
