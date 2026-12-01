# Design ideation (draft 1)

Status: early ideation for SJ to react to. Not the design brief, not final. More references are still coming.
Inputs: `CLAUDE.md` (design rules are hard constraints), `docs/design/references.md`, the 8 reference screenshots.
All copy below is placeholder. Nothing here is a fact about SJ.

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

**Nav model.** Three labelled destinations plus one action, visible on every page at every width:

| Label | Route | Notes |
|---|---|---|
| [Name] (home link) | `/` | Identity, one-line role, featured projects, contact action |
| Projects | `/projects`, `/projects/[slug]` | Full list, grouped by category |
| About | `/about` | Background, experience, education |
| Resume | `/resume` | HTML resume plus PDF download |
| Contact action | `mailto:` now, booking link later | A button, not a page |

`/404` uses the same shell and repeats the three destinations as plain links. Current page is marked with bold plus accent color and `aria-current`, no pill or underline bar.

**Side panel (the tomjohn and elaya idea, without the cost).**
- Contents, top to bottom: name, one-line role, nav (Projects, About, Resume), availability line (placeholder, only if SJ wants one), the contact button, email as plain selectable text, GitHub, LinkedIn, theme toggle labelled "Dark" or "Light".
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

Take **Direction A (Fixed Panel)**. It is the only direction that directly answers four of SJ's stated likes at once: the side panel, easy outreach on the first screen, finding information about the person without hunting, and clearly labelled categories. It does so with static HTML and a ten-line theme script, so the "slow" objection cannot apply. The scheduling feature later is a one-line change to the panel button.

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
