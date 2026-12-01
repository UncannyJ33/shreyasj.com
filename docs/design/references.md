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
