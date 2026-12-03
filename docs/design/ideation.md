# Design ideation (draft 1)

Status: early ideation for SJ to react to. Not the design brief, not final. More references are still coming.
Inputs: `CLAUDE.md` (design rules are hard constraints), `docs/design/references.md`, the 8 reference screenshots.
All copy below is placeholder. Nothing here is a fact about SJ.

## Decisions so far (SJ, 2026-12-01)

These supersede anything below that conflicts, including sections 4 and 5. The rest of the file is unchanged from draft 1.

| Topic | Decision |
|---|---|
| Animation | UI chrome is instant everywhere. The only motion allowed on the site is inside a game the visitor starts. No scroll-throughs. |
| Game | An original falling-block puzzle (data/ML themed, not a Tetris recreation). Post-v1. Launched from a section on the home page. |
| Game loading | Loads only after a click on a static placeholder. Every other page stays near-zero JS. |
| Structure | Build Direction A (Fixed Panel) first. Top nav (Direction B's structure) is the fallback if SJ dislikes it once he sees it. |
| Theme | Dark-first. Light still ships and follows system preference plus the toggle. |
| Palette rule | Two hues, three shades each, six roles re-mapped per theme. Game pieces use the same six tokens. |
| Code snippets | Not answered, so the default stands: link to GitHub, short snippets in the body sans when needed. No monospace. |
| Categories | Open. SJ asked for input. See "Content model (proposal)". |
| Links | X, Substack, and Instagram are linked in addition to the spec's email, GitHub, LinkedIn. Writing must be first-class. |
| Booking (from recon, not an SJ decision) | All five reference sites with booking use cal.com. Plan: a plain cal.com link on the contact button later, no embed. |
| Design brief | Written at `docs/design/brief.md` for Direction A. Palette and type pairing kept. Changes from Direction A as drafted below: nav adds Writing, home mixes project cards with text rows for experiments and writing, Bricolage Grotesque loads at 700 only, display size uses one `clamp()`. |
| Brief | Approved by SJ. Build the base layout and home page from `docs/design/brief.md`. |
| Handles | GitHub `UncannyJ33`, LinkedIn `www.linkedin.com/in/shreyas-jejurkar`. X, Instagram, and Substack are all `pulsebuilt`, and SJ is keeping them. Every handle and URL lives in one site config file. |
| Writing | Every Substack post appears automatically, newest first, fetched from the RSS feed at build time, linking out to Substack. A failed fetch fails the build. New posts need a rebuild (scheduled rebuild is a later step). This replaces the hand-picked list in "Content model" Option 1. |
| Project curation | GitHub-first: start from an inventory of SJ's repos and commit history, then choose what appears. Still hand-picked, nothing imported automatically, and details of private repos stay out of tracked files until SJ clears them. Add more as he builds. |
| Covers and grouping (design lead's proposal, pending SJ's answers) | `cover` is optional for every kind: a project without a usable image gets a text-only card, with nothing standing in for the image. `/projects` groups by topic first, not by shelf: under each topic heading, projects show as cards and that topic's experiments follow as rows, with jump links to the topics at the top. Proposed topics: AI tooling, Finance and markets, Health and personal data. This supersedes the shelf-first grouping and the "cover optional for experiments only" row in "Content model". The home page keeps its small Experiments section. |
| Site copy (approved by SJ) | Role line: "I design data and AI products. AI agents build them." Home intro: "I come up with data, machine learning and AI products, decide how they should work, and run a team of AI agents that builds them. The agents write the code and review each other's work, in a workflow I set up. This site collects the results: AI tooling, finance and markets models, and health and personal data projects, plus what I write along the way." About, "How I work": "Almost everything on this site was built with AI. I pick the problem, decide what the product should do, and make the calls only I can make. A set of AI agents does the building, in a workflow I designed: one writes the plan, a second reviews the plan, others write the code and the tests, and separate agents review the result. It is not a loop that runs on its own. I stay in it the whole way, giving feedback and tweaking until it is right. I do not read every line of code and I do not claim to. What I bring is the idea, the judgment about what is worth building, the steady feedback, and the system that turns it into working software. Each project page says how it was built." |
| How each project says it was built (approved by SJ) | One plain sentence at the end of the Approach section, never on cards. Mostly agent-built projects: "Built by AI coding agents working from my direction, with constant feedback and iteration from me. Agents also reviewed the code." Projects where SJ did much of the work himself with AI help: "Built with AI assistance." Where the method is not yet confirmed, no sentence. Never "I wrote" or "I reviewed the code". |
| Contact with no email | Until SJ supplies a display address, the primary button is "Message me on LinkedIn" and no email shows. It switches to "Email me" from site config with no layout change. |
| Not linked | The old site on the current handle's domain is not linked anywhere. No demo links until one is confirmed. Certifications go on the resume page once SJ supplies them. |
| Preview feedback (SJ, 2026-12-01) | Layout (panel plus scrolling column, nav labels, bottom link line) is fine. Visual design rejected as plain, blog-like and templated. Brief v2 at `docs/design/brief.md` replaces v1 and supersedes the palette, type scale, card and toggle rows above. |
| External links | Every link that leaves the site opens in a new tab, with visually hidden "(opens in a new tab)" text and a visible arrow glyph. No visible helper text. |
| Theme | No toggle. The site follows the system theme only. This removes the only script on the page. Supersedes "system preference plus toggle". |
| Socials | All five (GitHub, LinkedIn, X, Substack, Instagram) appear in both the panel and the footer. |
| Writing dates | Full dates on writing rows, for example "Aug 14, 2026". |
| Featured order | The combined assistant entry moves to featured position 2, since it is an active project. |
| Animation rule relaxed | SJ now wants Apple-style scroll effects if they work with the side panel. Scroll-driven effects only are allowed: CSS scroll-driven animations, no JS, static when reduced motion is requested or the browser lacks support, Lighthouse 95+. Hover, focus and everything else stay instant. Supersedes "no scroll-throughs". |
| v2 design choices (design lead, pending SJ's reaction) | The neutral trio becomes page, muted text, text, and all fills come from the blue hue (no gray card fill). Display type grows to 4.5rem. A square-block motif ties the site together: a GitHub activity grid on home, a block-chart plate on every project and experiment card (replacing cover images on cards), progress blocks in the panel, and later the falling-block game played on the activity grid. Open question to SJ: whether filled square blocks are acceptable under "no complex line art". |
| v2 feedback (SJ, 2026-12-01) | "A better starting point" but still too plain. Square blocks do not break the line-art rule, and he wants more art. More color is wanted, so "max 2 colors and 3 shades" is relaxed to a deliberate multi-hue palette that still passes WCAG AA. The prediction-market entry stays research only. Every other design rule stands. |
| v3 design choices (design lead, pending SJ's reaction) | Brief v3 at `docs/design/brief.md` replaces v2. Deep blue page and a bright blue panel in place of near-black. Four block hues, one per topic (rose AI tooling, amber Finance and markets, mint Health and personal data, blue for writing and general). One build-time tiling engine draws all art as SVG cells: a hero board whose skyline is weekly GitHub activity, a brick meter in the panel that builds on scroll, and a block-built monogram. Bricks are plain rectangles only (1x1 up to 2x2 and 1x3), so the art is original and does not copy an existing game's look. Project cards become solid topic-color tiles with a block chart. Radius 0 everywhere. Arrow glyphs on outside links removed (new-tab text stays for screen readers). Scroll moments cut to two: bricks landing on the hero board and the panel meter building. Display type up to 6rem. Supersedes the v2 row above where they differ. |
| v3 approved as the scheme (SJ, 2026-12-01) | "A huge step up" and "doesn't look vibecoded". The direction going forward: deep blue page, bright ultramarine panel, topic-hue tiles, rectangle-brick art drawn from real data, square corners, big tight display type. His reference point: a retro 1980s campaign-poster feel, like the Mamdani mayoral campaign ads. Next thing to refine: the color palette. `brief.md` is unchanged until that session. |
| Palette, next session (design lead's notes, not decisions) | 1. Collect two or three real images of the poster style SJ means before changing any value, and sample from them. My memory of that campaign's look (a saturated cobalt, a warm marigold or orange, a red used as a hard offset shadow) is unverified. 2. Move from four equal pastel-bright hues to a poster hierarchy: one dominant blue, one warm second color doing most of the work, and one or two supporting hues used sparingly. Flat, fully saturated, print-like. Mint and rose are the likeliest to change. 3. Try a warm off-white for text and tile lettering in place of the cool chalk, and a brighter, less navy page blue so the panel and page read as two poster blues, not blue on near-black. 4. Recompute every text and graphic pair for WCAG AA in both themes before anything reaches the brief, and keep hue paired with a written topic name. |
| Palette v4 (2026-12-02) | SJ supplied three campaign posters and said of them: "I'm realizing that these are more bollywood coded now, but if that's the vibe then that's the vibe." The coordinator sampled them (the design lead did not see the files, and the hex values are estimates): a violet-leaning ultramarine about `#3420CC`, marigold about `#F2AB33`, vermilion about `#D8321E`, cream about `#F8E7BA`, white, no black, flat fills, hard offset shadows with no blur. Palette v4 in `docs/design/brief.md` section 1 replaces the v3 palette: deep blue page (`#160F5A`), poster-blue panel and hero board, topic hues marigold, vermilion and blue, cream text, white only on vermilion. A solid vermilion offset shadow goes on display type, buttons, the monogram and hovered tiles. Layout, brick art and components from v3 stand. The same revision specifies `/about`, `/resume` and one site-wide Open Graph image. Open question to SJ: whether to try a slab display face to match the poster lettering. |
| v4 build feedback (SJ, 2026-12-02) | He likes the poster style "a lot more". Decisions: try display faces that suit the scheme; change the Health color because blue tiles blend into the page; the About split copy stays ("it's honest"); on project pages drop the figure that repeats the band chart and redraw the feature-importance chart in site style; the light-theme marigold edge is acceptable; handles get an @; no shadow on the favicon. |
| Round after v4 (design lead, pending SJ's pick) | Health and personal data moves to a sixth ink, peacock teal `#00857A` (white text 4.53; 3.71 against the dark page, 3.70 against cream), with rani pink `#D0207F` and emerald `#0B8448` as alternates. Four display-face candidates, all confirmed on Fontsource at weight 400: Alfa Slab One, Rye, Rozha One, Shrikhand, for the display step only. A temporary unlinked, noindexed `/lab/` page shows the faces and the three Health colors in context and is deleted before launch. New `RankBars` component for labeled horizontal rankings in the brick language. |
| Display face and Health color chosen (SJ, 2026-12-02) | "Rozha one, with a backup of bricolage grotesque. The others look terrible. health color teal is good." Rozha One 400 is the display face for the home statement, page titles, the closing-slab sentence and the Open Graph name; Bricolage Grotesque stays for headings and is the fallback in the display stack. The hard shadow on display type drops from three steps to two (0.015em and 0.03em) so it does not outweigh Rozha's hairlines. Display size is tied to the content column width (`13cqi`, 2.25rem to 5.5rem) so no word breaks. Health and personal data stays teal `#00857A`; the pink and emerald alternates are dropped. The temporary `/lab/` page and the three unused faces are removed. Design docs use American English spelling from now on. |
| Launch and the game (2026-12-02) | The site launched on shreyasj.com with all production checks passing. SJ: "sick. What's next on builds? Go ahead and start building things out, because why not?" The game is specified in `docs/design/brief.md` section 12 as Backfill: the hero board's real weekly-activity skyline is the playfield, and the visitor drops rectangle bricks into the quiet weeks to raise them to the median week. Nothing clears, the run is finite, the score is the share of gaps filled, and it ends on three wasted bricks, so it is an original packing game and not a copy of any existing one. It lives in the hero board, idle state is the existing art, one hand-written SVG module under 10 KB gzipped is imported only when Play is pressed, and reduced motion makes it turn-based. Pending SJ: the name. |
| Backfill clarity pass (2026-12-02) | SJ played the built game: "I mean the game works, but what even is it supposed to be?" Offered three options (make it explain itself, make it a plain arcade game, shelve it), he chose the first: "let's go with 1, see how it works out". Changes in brief section 12: the goal line is now drawn as cell-width marigold dashes; a framing line appears on Play ("Each column is a week of my GitHub year. Fill the dots up to the line."); gap dots become larger marigold targets that turn into blue dots on the chalk brick when filled; the Play button label becomes "Play: fill my quiet weeks"; the result reads "You filled 87% of my quiet weeks."; "spills" become "wasted" bricks everywhere. Rules, brick set and module boundary are unchanged. |
| Logo (2026-12-03) | SJ designed a serif "SJ" logo in nano banana (marigold letters, hard vermilion shadow, on blue). It replaces the block monogram in the panel and the favicons. Traced to one vector path, with the shadow drawn as a moved copy so the letters match in both versions. Built down and to the left to match brief section 1. His image has the shadow down and to the right, so the direction is an open question for him. |
| Defaults accepted without objection | Instant hover and focus swaps; only the display size shrinks on phones; no borders except focus outline and link underlines; covers keep their colors and charts use the palette; contact button reads "Email me" until booking exists. |

New references received (sumitsharma.pro is his favorite so far, plus kushchaudhary.com, maximeheckel.com, falakgala.dev, qray.dev). Recon is still running, so nothing below reflects them yet.

## 1. Rules as decisions

| Rule | Decision |
|---|---|
| No Inter, Instrument Serif, Geist | Excluded. Also skipping Instrument Sans (too close in name and look) and Space Grotesk (it is the face on two reference sites, so it would read as borrowed). |
| No monospace | No mono family anywhere, including numerals. Where numbers need to line up (dates, metrics, resume years) use `font-variant-numeric: tabular-nums` on the body sans. Code snippets: see Open question 2. |
| No em dashes in copy | Sentences get rewritten with a period, comma, or colon. Ranges are written "2023 to 2025". A lint check on built HTML can enforce it. |
| No pills | Buttons are rectangles with a 0 to 6px radius (set per direction). Tags are plain text separated by commas. Filters are text links. No badge or chip component exists in the system. |
| No borders all over | Zero decorative borders. Regions separate by a filled surface shade or by space. The only strokes: the focus outline and link underlines. See Open question 5. |
| No animation | No `transition`, no `animation`, no `scroll-behavior: smooth`, no view transitions, no marquee, no typewriter, no live clock. Hover, focus, active, and theme switch change state in one frame. |
| No complex line art | No illustrations and no icon set. Every nav target is a text label (this also fixes the "unclear navigation" complaint about meliketurgut). The favicon is the initials set in the heading face. Visual interest comes from project covers and charts. |
| No micro text below UI | Smallest text on the site is the body size. No helper captions under buttons, cards, or the toggle. Card metadata (category, year) is body size, regular weight. |
| Weights 400 and 700 only | Load exactly two files per family. Hierarchy comes from size, weight, and color, in that order. No italics for emphasis (two of the proposed families have no italic at all), bold only. |
| Max 4 type sizes | Four named steps: body, lead, heading, display. Every element maps to one of them. See Open question 4 for fluid vs fixed. |
| Max 2 colors, 3 shades | One neutral hue and one accent hue, three shades each, six tokens per theme. No gray "muted text" token: secondary text is the same ink at regular weight. See Open question 1. |
| No dividers | No `<hr>`, no rule lines, no table grid lines. Spacing scale does the work: 1rem between items, 2.5rem between blocks, 6rem between sections (4rem under 768px). Tables (resume, results) separate rows with space, and may use the surface shade on alternate rows. |

Two consequences worth stating up front:
- With only six color tokens there is no room for status colors, tag colors, or a gray text ramp. That is fine, and it is most of what will make the site look deliberate.
- Charts in project pages should draw from the same six tokens (ink plus accent shades). Cover images and screenshots carry whatever colors they have. See Open question 6.

## 2. Information architecture

**Nav model.** Three labeled destinations plus one action, visible on every page at every width:

| Label | Route | Notes |
|---|---|---|
| [Name] (home link) | `/` | Identity, one-line role, featured projects, contact action |
| Projects | `/projects`, `/projects/[slug]` | Full list, grouped by category |
| About | `/about` | Background, experience, education |
| Resume | `/resume` | HTML resume plus PDF download |
| Contact action | `mailto:` now, booking link later | A button, not a page |

`/404` uses the same shell and repeats the three destinations as plain links. Current page is marked with bold plus accent color and `aria-current`, no pill or underline bar.

**Side panel (the tomjohn and elaya idea, without the cost).**
- Contents, top to bottom: name, one-line role, nav (Projects, About, Resume), availability line (placeholder, only if SJ wants one), the contact button, email as plain selectable text, GitHub, LinkedIn, theme toggle labeled "Dark" or "Light".
- Desktop (1024px and up): a CSS grid column, `position: sticky; top: 0; height: 100dvh`, filled with the surface shade. Content scrolls beside it. It is server-rendered HTML in the base layout, so it paints with the first byte of the page. There is nothing to load, hydrate, or open.
- Mobile and tablet (under 1024px): the same markup falls into normal flow as the page header. Home shows the full panel. Inner pages show a compact variant: name plus the nav row plus the contact button. Four short labels fit one row at 375px, so there is no hamburger and no drawer, which means no JS and no open or close state to animate.
- JS budget: one inline script of about ten lines in `<head>` that applies the saved theme before first paint, plus the toggle handler. No framework JS on any page that has no chart island.
- The panel must stay short. It has to fit 1280x720 without scrolling. If it grows, it gets `overflow-y: auto` and that is a sign to cut content.

**Categorizing projects without pills.**
- Recommended: `/projects` is one page grouped under category headings (for example "Machine learning", "Data engineering", "Analytics", real names TBD from SJ's project list). A row of text links at the top jumps to each group (`/projects#ml`). Zero JS, shareable URLs, and every project is visible without touching a control. With a small number of projects, grouping is clearer than filtering.
- This needs each project to have exactly one primary category. The schema only has `tags[]` today. See Open question 7.
- If SJ wants true multi-tag filtering later: a small React island with text toggles ("All, ML, Finance"), selected state shown as bold plus accent. Same visual language, added without redesign.
- `tags` and `tech` appear on cards and detail pages as a plain comma-separated line.

**Outreach.**
- The contact button and the visible email sit in the panel (or header), so they are on the first screen of every page (borrowed from ysuria, shubhu, elaya).
- The footer keeps email, GitHub, LinkedIn as the spec requires. On desktop with a side panel this duplicates the panel, so the footer shrinks to one line of links.
- The end of each project page repeats the contact action once, since that is where an interested reader finishes.

**Scheduling later.**
- The contact button is the slot. v1: label "Email me", `href="mailto:..."`. Later: label "Book a call", `href` to a Cal.com or similar page, with the email text staying beside it. A one-line change, no layout change.
- If SJ wants an embedded scheduler rather than a link out, add a `/contact` route and load the embed only after a click, so the third-party script never touches Lighthouse on other pages.
- Note from recon: elaya and shubhu both use Cal.com. A scheduler on ysuria could not be confirmed, only a mailto.

## Content model (proposal)

Answers the open categories question. Constraints from SJ: he keeps building, GitHub is not the whole story, not every repo belongs on the site, and writing (Substack) must be first-class. No facts about his work are assumed here.

### Option 1 (recommended): three shelves, hand-picked

**What the site holds.**

| Shelf | What goes in it | Where it shows |
|---|---|---|
| Projects | Work worth a full write-up (Problem, Approach, Results, What I'd do next) | `/projects` top group, `/projects/[slug]`, featured ones on home |
| Experiments | Smaller or ongoing builds: one short paragraph plus links, no full write-up required | `/projects` second group, same detail template with a shorter body |
| Writing | Chosen Substack posts, listed by title and date, linking out to Substack | New `/writing` page, three most recent on home, and on a related project's page |

**Categorizing.** The first split is by shelf, not by topic, because that split is always obvious ("is this a full write-up or a small build?") and never needs rethinking as the list grows. Topic is a second, optional label: one `category` per project from a short fixed list. That list should be written after SJ lists what he has built, not guessed now. Until a category has about three entries, `/projects` shows only the two shelf headings. After that, category headings with jump links appear inside the Projects shelf (as in section 2). `tags` and `tech` stay as free-form plain text.

**Curation.** Nothing is pulled from GitHub. A project appears only if an MDX file for it exists in the repo, and `draft: true` keeps a file out of the production build while it is being written. A GitHub link is one optional field on a project, so work with no public repo is a normal case. Adding a new project later is: add one file, push.

**Substack while staying static.** Writing is a small data collection in the repo: one entry per chosen post (title, URL, date, optional summary, optional related project). `/writing` ends with a plain "All posts on Substack" link. No network call at build time, nothing that can break a deploy, and SJ controls exactly which posts appear. Cost: one small entry to add per post.

**How this squares with "blog out of scope for v1".** No post bodies are hosted, so this is a list of links, not a blog. It does add one route (`/writing`) that the spec's site structure does not list, so the spec needs that line added. When a blog is wanted later, the same collection gains an optional body: entries with a body render on the site, entries with only a URL keep linking out.

**Socials in the Fixed Panel.**
- Panel nav becomes: Projects, Writing, About, Resume.
- Under the contact button and visible email: GitHub, LinkedIn, X, Substack as text links (the work-related set).
- Instagram lives on `/about` under a short "Elsewhere" heading and at the end of the footer link line. It adds character without sitting next to the hiring-relevant links.
- Footer line: email, GitHub, LinkedIn, X, Substack, Instagram.
- Check at build time: four nav labels plus the button may need two rows at 375px, and the panel must still fit 1280x720.

**Home page order.** Featured projects, recent writing (three entries), then later the game launch section.

**Schema changes to the spec's project collection.**

| Field | Change | Why |
|---|---|---|
| `kind` | New: `project` or `experiment`, default `project` | The shelf split |
| `category` | New, optional, one value from a fixed list (list TBD) | Topic grouping once there is enough work |
| `draft` | New, boolean, default false | Curation and work in progress |
| `status` | New, optional: `in progress` shown as plain text, absent means done | He keeps building; a reader should know what is live work |
| `cover` | Becomes optional when `kind` is `experiment` | Small builds may have no image |
| `github`, `demo` | Unchanged, already optional | |

New `writing` collection: `title`, `url`, `date`, `summary` (optional), `project` (optional reference to a project slug), `featured` (boolean).

### Option 2: topic-first, Substack fed automatically

Everything (projects and posts together) is grouped under topic headings, and the writing list is filled by fetching the Substack RSS feed at build time. Less manual upkeep, but it needs the topic list decided now, shows every post rather than chosen ones, adds a network dependency to every build, and the site only picks up new posts when it is rebuilt (so it also needs a scheduled rebuild). Not recommended for v1. The feed fetch can be added to Option 1 later without changing any page.

### Inputs needed from SJ

1. Substack URL, X handle, Instagram handle, GitHub and LinkedIn URLs, and the email to display.
2. A rough list of everything he has built or is building: name, one line on what it is, whether it has a public repo, finished or ongoing. He then marks which ones go on the site and which deserve a full write-up.
3. Which Substack posts to list first, and whether the Substack is about his work topics or broader.
4. Whether hand-picking posts is acceptable, or he would rather every post appear automatically.

## 3. Directions

Fonts were checked against the Fontsource API on 2026-12-01. Each listed family ships 400 and 700. Contrast ratios were computed with a WCAG 2.x relative-luminance script. AA needs 4.5 for body text and 3.0 for large text and focus indicators.

Palette token roles are the same in every direction: `bg`, `surface`, `ink` (neutral hue) and `accent`, `accent-strong`, `tint` (accent hue).

### Direction A: Fixed Panel

**Concept.** Who SJ is and how to reach him stay pinned on the left while the work scrolls on the right.

**Layout and nav.** The side panel from section 2 at 22.5rem wide, surface-filled. Home's right column starts with featured projects immediately, so identity, contact, and work share the first screen. At 1920px the content column caps at about 60rem and the remaining space stays empty on the right. Radius 6px on buttons and images.

**Type.** Bricolage Grotesque 700 for headings, Hanken Grotesk 400 and 700 for everything else. Bricolage has enough character at display size to feel custom, Hanken is quiet and legible in the narrow panel.

| Step | Size | Used for |
|---|---|---|
| body | 1rem | Text, nav, metadata, buttons |
| lead | 1.25rem | Card titles, panel role line, intro paragraph |
| heading | 1.75rem | Section and page headings |
| display | 2.5rem | Name in panel, project title on detail page |

**Palette.** Warm stone plus cobalt.

| Token | Light | Dark |
|---|---|---|
| bg | `#F3F1EA` | `#121310` |
| surface (panel, cards) | `#E4E1D6` | `#1E201B` |
| ink | `#1A1A16` | `#ECEAE0` |
| accent (links, button fill, focus) | `#2443C2` | `#8FA6FF` |
| accent-strong (hover text) | `#16296F` | `#C3CEFF` |
| tint (hover and selected fill) | `#D9DFF5` | `#232B52` |

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 15.44 | 15.46 |
| ink on surface | 13.33 | 13.63 |
| ink on tint | 13.15 | 11.31 |
| accent on bg | 6.99 | 8.05 |
| accent on surface | 6.04 | 7.10 |
| accent on tint | 5.96 | 5.89 |
| accent-strong on bg | 11.75 | 12.07 |
| bg-colored text on accent button | 6.99 | 8.05 |

**Projects.** Two-column grid of cards at 1280px and up, one column below. Each card: cover image at a fixed 16:10 ratio, title (lead, bold), one-line summary, then "Category, year" as plain text. Titles are always visible, unlike elaya's image-only tiles. `/projects` uses the same cards under category headings.

**Interactivity without animation.** Hovering or focusing a card swaps its background to `tint` and its title to `accent` in one frame. The whole card is one link. The theme toggle flips instantly. Project pages may carry one interactive chart island where the content calls for it.

**Borrows and avoids.** Borrows elaya's fixed info panel and first-screen contact, tomjohn's side panel idea, shubhu's plain labels. Avoids elaya's dashed rules and grid lines, unlabeled tiles, the live clock, and anything that makes the panel wait on assets.

**Main risk.** The panel costs 22.5rem of width on every page, which squeezes charts and wide tables on project detail pages at 1280px. Mitigation to test: project detail pages use the compact header instead of the panel.

### Direction B: Index

**Concept.** The site is a well-set table of contents: a statement, then every project as a line of type.

**Layout and nav.** Top bar: name on the left, "Projects, About, Resume" in the middle or right, contact button at the far right (cindyly and shubhu). No side panel. Home is one large statement, then the featured list. Single column capped at about 68rem, left-aligned, not centered. Radius 0.

**Type.** Newsreader 700 for display and headings, Schibsted Grotesk 400 and 700 for body and UI. Serif headlines against a grotesk body gives an editorial, research-paper tone that suits data work.

| Step | Size | Used for |
|---|---|---|
| body | 1.125rem | Text, nav, metadata, buttons |
| lead | 1.5rem | Project titles in the list, intro |
| heading | 2.25rem | Section and page headings |
| display | 4rem | Home statement only |

**Palette.** Paper plus oxblood.

| Token | Light | Dark |
|---|---|---|
| bg | `#FAF6EC` | `#17130F` |
| surface | `#EFE8D8` | `#241E18` |
| ink | `#1F1A14` | `#F1EADC` |
| accent | `#9E2B14` | `#F08A6C` |
| accent-strong | `#6B1B0B` | `#F8B9A4` |
| tint | `#F3D9CF` | `#46231A` |

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 16.00 | 15.44 |
| ink on surface | 14.15 | 13.77 |
| ink on tint | 12.86 | 11.57 |
| accent on bg | 6.93 | 7.53 |
| accent on surface | 6.12 | 6.72 |
| accent on tint | 5.57 | 5.65 |
| accent-strong on bg | 10.89 | 10.97 |
| bg-colored text on accent button | 6.93 | 7.53 |

**Projects.** No cards and no images in the list. Each project is a row: title (lead, bold), summary (body), year in a right-hand column with tabular numerals. Rows sit under category headings and are separated by space only. Covers appear on the detail page.

**Interactivity without animation.** Hovering or focusing a row fills it with `tint` instantly. At 1280px and up, the hovered row's cover image appears in a fixed slot to the right of the list, done in CSS with no JS. Touch devices simply never see the preview and lose nothing.

**Borrows and avoids.** Borrows cindyly's few clearly named destinations and top-right contact links, shubhu's plain top nav, meliketurgut's whitespace and one-sentence identity. Avoids cindyly's mono labels and dock chrome, shubhu's chips and animated hero.

**Main risk.** It is the fastest and the most rule-proof, but also the quietest. It drops the side panel SJ liked, has the least "futuristic" feel, and a text-only list undersells visual ML work until the reader clicks through.

### Direction C: Instrument

**Concept.** A dark, precise readout: near-black, one lime signal color, squared type, everything on a strict grid.

**Layout and nav.** A slim left rail (about 12rem) holding only the name and the three text labels, in the surface shade. Main area is a 12-column grid of flat rectangular tiles with no radius and no borders, separated by gaps. Home tiles: identity statement, featured projects, and a contact tile pinned to the bottom right of the first screen (ysuria's "Talk to" card, minus the decoration). Under 1024px the rail becomes a top row and tiles stack. Dark is the designed-for theme. Light still follows system preference and the toggle.

**Type.** Chakra Petch 700 for headings and numerals in tiles, Onest 400 and 700 for body. Chakra Petch gives the technical, squared feel without being monospace. It is used for short strings only.

| Step | Size | Used for |
|---|---|---|
| body | 1rem | Text, nav, metadata, buttons |
| lead | 1.25rem | Tile titles, intro |
| heading | 2rem | Section and page headings |
| display | 3.5rem | Home statement, one headline figure per project page |

**Palette.** Near-black plus lime. The two themes cannot mirror each other, because lime has no contrast on a light background, so in light mode the readable accent is a dark olive and lime is a fill only.

| Token | Dark | Light |
|---|---|---|
| bg | `#0A0C0A` | `#F1F3EA` |
| surface | `#151A14` | `#E2E6D6` |
| ink | `#E9EFE3` | `#0E120C` |
| accent (text, focus) | `#C8F031` | `#3F5200` |
| accent-strong | `#E0F78C` (hover text) | `#C8F031` (button fill, ink text on top) |
| tint | `#2A3408` | `#E3F2A6` |

| Pair | Dark | Light |
|---|---|---|
| ink on bg | 16.75 | 16.88 |
| ink on surface | 15.06 | 14.88 |
| ink on tint | 11.25 | 15.77 |
| accent on bg | 14.92 | 7.75 |
| accent on surface | 13.42 | 6.83 |
| accent on tint | 10.02 | 7.24 |
| button text on button fill | 14.92 (bg on accent) | 14.38 (ink on lime) |
| lime fill against light bg | n/a | 1.17, so lime never carries meaning alone in light mode |

**Projects.** Tiles on the surface shade. Each tile: category as a plain text line, title (lead, bold), summary, and optionally one headline result set large in Chakra Petch (only real numbers supplied by SJ, otherwise the tile shows the cover image). `/projects` is the same tile grid under category headings.

**Interactivity without animation.** Hovering or focusing a tile flips it to lime fill with dark text in one frame, which reads like a hard switch on a piece of equipment. That instant, high-contrast flip is where the "futuristic" feel comes from. Project pages can carry interactive chart islands styled in ink and lime.

**Borrows and avoids.** Borrows bricelab's black plus one lime restraint and technical tone, tomjohn's left rail, ysuria's always-visible contact card. Avoids every loader, 3D scene, wireframe cube, vertical micro label, and mono readout on those sites.

**Main risk.** Tile grids drift toward the generic "bento dashboard" look fast, and this direction leans hardest on having real headline metrics. Light mode is visibly the weaker theme. Chakra Petch tires quickly if it leaks into long text.

## 4. Recommendation

Take **Direction A (Fixed Panel)**. It is the only direction that directly answers four of SJ's stated likes at once: the side panel, easy outreach on the first screen, finding information about the person without hunting, and clearly labeled categories. It does so with static HTML and a ten-line theme script, so the "slow" objection cannot apply. The scheduling feature later is a one-line change to the panel button.

Two refinements I would carry into the brief: use B's discipline on `/projects` (grouped by category with jump links, no filter widget in v1), and test the compact header on project detail pages so charts get full width. If SJ wants more of the "futuristic" feel, the cheapest move is to put C's near-black and lime palette and Chakra Petch headings onto A's structure, rather than adopting C's tile layout.

## 5. Open questions for SJ

1. **"2 colors and 3 shades" with dark mode.** Recommended reading: two hues (one neutral, one accent), three shades each, and dark mode re-maps the same six roles to new values. Strict reading: six hex values total across both themes, which forces dark mode to be a straight swap of light values and limits accent choice. Which one?
2. **"No monospace" vs code snippets on project pages.** Options: (a) no code on the site, link to GitHub instead; (b) short snippets set in the body sans on a surface block with whitespace preserved; (c) mono allowed inside code blocks only. I recommend (a) by default with (b) when a snippet really matters. Is (c) off the table?
3. **"No animation" vs hover and focus.** Recommended reading: instant color and background swaps on hover and focus are allowed and focus outlines are mandatory. Motion over time is what is banned. Confirm that an instant hover change is fine.
4. **"4 type sizes" across breakpoints.** Recommended reading: four named steps where only the display step shrinks on phones (one `clamp()`), others fixed. Strict reading: four fixed values at every width, which caps display at about 2.5rem so it fits 375px. Which one?
5. **Which borders survive.** Recommended: none except the focus outline and link underlines, with filled surfaces doing the separating. Is a filled panel or card acceptable, or should even those go?
6. **Do images count toward the color limit?** Recommended: charts use only the six tokens, while cover images and screenshots keep their own colors. The stricter option is a duotone treatment on every cover.
7. **Primary category per project.** Grouping needs one category per project. Add a `category` field to the schema, or treat the first tag as primary? And what are the categories, roughly how many projects at launch?
8. **Side panel on every page or home only?** It costs width on project pages. Everywhere, or compact header on detail pages?
9. **Light-first or dark-first?** This mostly decides between A or B and C. Both themes ship either way.
10. **Contact action wording and an availability line.** "Email me" for v1? And does SJ want a status line (for example "Open to [type of role]") in the panel at all?
