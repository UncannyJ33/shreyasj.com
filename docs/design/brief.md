# Design brief: Fixed Panel, dark-first

**For SJ, in plain language.** The site has a panel pinned to the left side that always shows your name, what you do, the four pages (Projects, Writing, About, Resume), an "Email me" button, and your links. Everything else scrolls to the right of it. On a phone the panel becomes the top of the page, with no menu to open. The look is near-black with warm off-white text and one blue for anything clickable, and it flips to a cream light version automatically if the visitor's device is set to light. The home page reads top to bottom as: a short intro, your featured projects as cards with images, smaller builds and Substack posts as simple one-line rows, then a contact prompt. Nothing moves or fades. Hovering something changes its color at once. The mini game gets a reserved spot on the home page that stays invisible until it is built.

Status: for building the base layout and home page. Source of decisions: `ideation.md` "Decisions so far". Hard rules: `CLAUDE.md` "Design rules (anti-slop)". All names and copy here are placeholders.
Approved by SJ on 2026-12-01. Settled since: every Substack post appears automatically, newest first. Still open: which projects and experiments appear (being curated from SJ's GitHub) and topic categories.

## 1. Color

Two hues (warm neutral, blue), three shades each. Dark is the default theme. Define the six tokens as CSS variables once and map Tailwind colors to them. No other color values anywhere, including charts.

| Token | Dark (default) | Light | Used for |
|---|---|---|---|
| `--bg` | `#121310` | `#F3F1EA` | Page background, text on filled buttons |
| `--surface` | `#1E201B` | `#E4E1D6` | Panel, cards |
| `--ink` | `#ECEAE0` | `#1A1A16` | All text |
| `--accent` | `#8FA6FF` | `#2443C2` | Links, button fill, current nav item, focus outline |
| `--accent-strong` | `#C3CEFF` | `#16296F` | Hover state of links and buttons |
| `--tint` | `#232B52` | `#D9DFF5` | Hover and focus fill on cards and rows |

Contrast (WCAG 2.x, computed; AA needs 4.5 for text, 3.0 for focus outlines):

| Pair | Dark | Light |
|---|---|---|
| ink on bg / surface / tint | 15.46 / 13.63 / 11.31 | 15.44 / 13.33 / 13.15 |
| accent on bg / surface / tint | 8.05 / 7.10 / 5.89 | 6.99 / 6.04 / 5.96 |
| accent-strong on bg / surface | 12.07 / 10.64 | 11.75 / 10.15 |
| bg-colored text on accent button | 8.05 | 6.99 |
| bg-colored text on accent-strong button (hover) | 12.07 | 11.75 |

Why this palette stays: the sites SJ ranks highest (sumitsharma, kushchaudhary, falakgala) are all one blue on near-black or cream, so blue reads as "developer" to him. The warm neutral (not pure black, not Tailwind gray) keeps it from looking like a default. There is no gray text token. Secondary text is the same ink at regular weight.

Theme mechanics: `:root` holds dark values. `@media (prefers-color-scheme: light)` applies light values to `:root:not([data-theme])`. `[data-theme="light"]` and `[data-theme="dark"]` force a theme. Set `color-scheme` to match. One inline script in `<head>` handles the saved theme and the toggle (see "Theme toggle" in section 4). This is the only JS on the home page.

## 2. Type

- Headings: **Bricolage Grotesque 700** (`@fontsource/bricolage-grotesque`), used only at the heading and display steps.
- Everything else: **Hanken Grotesk 400 and 700** (`@fontsource/hanken-grotesk`).
- Three font files in total (latin subset). Preload Hanken 400 and Bricolage 700. `font-display: swap` with a metric-matched system fallback to avoid layout shift.
- No italics, no other weights, no monospace. Numbers that line up (years, dates) use `font-variant-numeric: tabular-nums`.

| Step | Size | Line height | Family, weight | Used for |
|---|---|---|---|---|
| body | `1rem` | 1.6 | Hanken 400 or 700 | Paragraphs, summaries, rows, buttons, footer, social links |
| lead | `1.25rem` | 1.4 | Hanken 400 or 700 | Role line, intro, nav items, card titles |
| heading | `1.75rem` | 1.2 | Bricolage 700 | Section headings (h2), page titles on inner pages |
| display | `clamp(2rem, 1.5rem + 2.2vw, 2.5rem)` | 1.1 | Bricolage 700 | Name in the panel (the home page h1) |

These are the only four sizes. Nothing renders smaller than body. Max line length for paragraphs: 65ch.

## 3. Spacing and layout

Spacing scale (rem): `0.25, 0.5, 0.75, 1, 1.5, 2.5, 4, 6`. Named uses: 1 between list items, 1.5 between a heading and its content, 2.5 between blocks and as panel padding, 6 between sections (4 under 768px). Radius: 6px on buttons, cards, images, row hover fills. No borders, no dividers, no shadows.

Structure: `BaseLayout` renders `<header class="panel">`, `<main>`, `<footer>`. It takes a `panel` prop of `full` or `compact` that only affects widths under 1024px. Home passes `full`, every other page passes `compact`.

| Width | Behaviour |
|---|---|
| 375 | Single column, 1rem gutters. Panel is in normal flow at the top of the page (not sticky, no drawer, no hamburger). `full`: name, role, nav row, "Email me" button, email, social links on one wrapping line, theme toggle. `compact`: row 1 is name (left) with "Email me" link and theme toggle (right); row 2 is the four nav links. Cards one column. Rows stack title above summary. |
| 768 | Same stacked panel, 2rem gutters. Cards two columns. Rows go two-column (title left, summary right). |
| 1024 and up | CSS grid `22.5rem 1fr`. Panel is `position: sticky; top: 0; height: 100dvh; overflow-y: auto`, surface fill, flush to the left edge, 2.5rem padding. Always the full panel. |
| 1280 | Content column fills the space right of the panel with 3rem side padding. Cards two columns. Panel content must fit 1280x720 without scrolling. |
| 1920 | Content column caps at 60rem and is centered in the space right of the panel. The panel stays 22.5rem. |

All nav and button targets are at least 44px tall.

## 4. Components and states

Every state change is instant: no `transition`, no `animation`, no smooth scroll. Focus style for every interactive element: `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }`. Never remove it.

**Panel.** Flex column. Top group: name (display, links to `/`), role line (lead, placeholder "[one-line role, TODO from SJ]"), nav. Bottom group (pushed down with `margin-top: auto`): "Email me" button, email as selectable plain text, social links (GitHub, LinkedIn, X, Substack) as body-size text links on one wrapping line, theme toggle. Instagram is not in the panel (About page and footer only).

**Site config.** Every handle and URL (email, GitHub, LinkedIn, X, Instagram, Substack URL and feed URL, later the cal.com link) lives in one file, `src/site.config.ts`, and the panel, footer, About page, and Writing loader all read from it. No component hardcodes a handle. Current values: GitHub `UncannyJ33`, LinkedIn `www.linkedin.com/in/shreyas-jejurkar`, and X, Instagram, and Substack all `pulsebuilt`. SJ plans to rename the last three, so a rename must be a one-file change.

**Primary contact action.** One slot, filled from site config. Wherever this brief says "Email me", read it as this slot.
- `email` set: the button reads "Email me" (`mailto:`), the address shows as plain text with it, and "Email" appears in the footer line.
- `email` blank (the case at launch, an address comes later): the button reads "Message me on LinkedIn" and links to the LinkedIn URL. The email text line and the footer "Email" entry render nothing. The compact header link reads "Message me". LinkedIn also stays in the social links line.
- Same component, same position, same size in both cases, so adding an address later is a one-line config change with no layout change. No placeholder address is ever rendered.

**Nav link.** Lead size, regular, ink, no underline. Hover: accent. Current page: bold plus accent, `aria-current="page"`. Order: Projects, Writing, About, Resume.

**Button (one style only).** Accent fill, bg-colored text, body size bold, padding `0.75rem 1.25rem`, radius 6px. Hover and active: fill becomes accent-strong. Used for "Email me" (`mailto:`), later "Play" in the game section.

**Inline link.** Accent, 1px underline offset 0.2em. Hover: accent-strong, 2px underline. Used inside paragraphs and for "All projects" style links.

**Project card.** One `<a>` wrapping the whole card. Surface fill, radius 6px. Cover image on top at a fixed 16:10 ratio with explicit width and height. Below it, 1.5rem padding: title (lead, bold), summary (body), then one plain-text line "tag, tag, year" (body). If `status` is set, that line starts with "In progress". Hover and focus: card fill becomes tint, title becomes accent. No arrow, no badge, no caption. If there is no cover, the card is text-only: same padding and text, no image and nothing in its place (no icon, initials, or colored block). `cover` is optional for every kind.

**Row (experiments and writing).** One `<a>` per row. Two columns from 768px: title (body, bold) left, summary or date (body, regular) right-aligned. Padding `0.75rem 1rem` with a matching negative side margin so text aligns with headings. Hover and focus: tint fill with 6px radius, title becomes accent. Experiment row right side: one-line summary. Writing row right side: date as "Mon YYYY" with tabular numerals. Writing rows link out to Substack.

**Writing data.** A `writing` collection filled by a build-time loader that fetches the Substack RSS feed (URL from site config) and keeps title, link, and date for every post, sorted newest first. No post bodies are stored or rendered. Rules:
- If the fetch fails, returns a non-200 status, or the XML cannot be parsed, `astro build` throws with a message naming the feed URL and the status. The build fails, and the previous deploy stays live. No cached copy, no empty list in its place.
- A feed that parses but has zero posts is valid: log a warning and render no Writing section.
- In `astro dev` only, a failed fetch logs the error and yields an empty list so offline work is possible. Put a comment on that branch saying why it fails open.
- New posts appear only after the site is rebuilt. A scheduled rebuild is a later step.
- Unverified: the feed may list only the most recent posts, not the full archive. The "All posts on Substack" link covers the rest. Check the item count when building.

**Section header.** h2 at the heading step. Optional inline link on the same line, right-aligned ("All projects", "All posts on Substack").

**Theme toggle.** A `<button data-theme-toggle>` styled as a plain text link. Its content is a visually hidden "Switch theme to" followed by two spans, "Light" and "Dark". No `aria-label`, so the accessible name always matches the visible word.
- The head script runs before the button exists, so it never touches the button. It does three things: sets `data-theme` on `<html>` from `localStorage.theme` if one is saved, sets `data-js` on `<html>`, and registers one delegated `click` listener on `document` that reacts to `[data-theme-toggle]`.
- CSS hides the toggle by default and shows it only under `html[data-js]`, so it never appears without JS.
- CSS picks the visible span from the effective theme, using the same selectors as the color tokens: show "Light" by default (dark theme), and show "Dark" under `[data-theme="light"]` and under `@media (prefers-color-scheme: light)` for `:root:not([data-theme])`. The other span is `display: none`.
- On click the listener works out the effective theme (`data-theme` if set, otherwise the `prefers-color-scheme` match), sets `data-theme` to the opposite, and saves it to `localStorage.theme`. If storage is blocked, log the error and keep the in-page switch.

**Footer.** One line of body-size text links in the content column: Email, GitHub, LinkedIn, X, Substack, Instagram. Nothing else.

## 5. Home page, top to bottom (content column)

1. **Intro.** Two or three sentences at lead size saying what SJ does and what the site holds. Placeholder with a `TODO:`. The h1 is the name in the panel, so there is no second headline here.
2. **Projects.** Header "Projects" with "All projects" link. Cards for entries with `featured: true`, two columns from 768px, sorted by `order` then `date`. Set `order` so each row holds two cards of the same variant (two with covers, or two text-only).
3. **Experiments** (entries pending curation). Header "Experiments". Up to five rows, newest first. The section renders nothing if there are no entries.
4. **Writing.** Header "Writing" with "All writing" link to `/writing`. The three most recent Substack posts as rows. `/writing` lists every post from the feed, newest first, and ends with an "All posts on Substack" link. Renders nothing if the feed has no posts.
5. **Game slot (reserved, post-v1).** Position is fixed here, after Writing. v1 renders nothing at all: no heading, no empty box. Later it becomes a header, one sentence, a static image of the game board, and a "Play" button. The game code loads only after that click. It is an original falling-block puzzle drawn in the six tokens.
6. **Closing contact.** One sentence plus the "Email me" button and the email as text.
7. **Footer.**

**Booking later.** Every reference site that offers booking uses cal.com, and SJ's favourite does it as a plain link. When SJ has a cal.com page: the button in the panel and in the closing contact changes to "Book a call" pointing at that URL, "Email me" stays as the visible email text beside it, and "Book a call" is added to the footer line. No layout change and no embedded widget.

## 6. Borrowed from

| Idea | Reference |
|---|---|
| Fixed left panel carrying identity and contact while work scrolls | elaya, tomjohn |
| Four plainly labelled pages as the whole menu, Writing among them | sumitsharma, shubhu |
| Title-left, description-right rows for lists | sumitsharma |
| Plain text project lists with a one-line description | qray, kushchaudhary |
| One accent color on a near-black or cream neutral, hierarchy from size and weight | qray, sumitsharma |
| Follows the device theme and has a manual toggle | sumitsharma, falakgala |
| Contact action visible on the first screen | ysuria, elaya, falakgala |
| "Book a call" as a plain cal.com link | sumitsharma, falakgala, kushchaudhary |
| A small game the visitor chooses to start, kept away from the main content | sumitsharma, qray |
| Text-label theme toggle | qray |

## 7. Not doing

| Not doing | Rule or decision |
|---|---|
| Inter, Geist, Instrument Serif; any mono face, including for tech lines and code | Banned fonts, no monospace |
| Weights 500 or 600, italics, a fifth type size, small gray meta text | 400 and 700 only, max 4 sizes, no micro text |
| A third hue, gray text ramp, status colors, GitHub-green graphs | Max 2 colors, 3 shades |
| Pill tags, "Available for work" badges, rounded chip filters | No pills |
| Card outlines, panel edge line, row separators, `<hr>`, table grid lines | No borders all over, no dividers |
| Hover transitions, scroll reveals, scroll-driven scenes, rotating text, shader bands, particles, smooth-scroll libraries, live clocks | No animation; SJ decision: no scroll-throughs |
| Icons, tech logos, illustrations, dithered or pixel art | No complex line art |
| Captions or hints under buttons, cards, or the toggle | No micro text below UI |
| Autoplaying game, game code on page load | SJ decision: game loads on click only |
| Hamburger menu, drawer, keyboard-hotkey nav, sound | Near-zero JS, obvious navigation |
| Importing repos from GitHub automatically; hosting Substack post bodies; a cached or empty Writing list when the feed fetch fails | Projects are hand-picked; posts link out (blog is out of v1 scope); no silent fallbacks |
| Em dashes in any copy | No em dashes |

## 8. Build checks for the home page

- Screenshots at 375, 768, 1280, 1920 in both themes. No horizontal scroll at 375.
- Panel fits 1280x720 without its own scrollbar.
- Tab through the page: focus outline visible on every stop, order is panel then content.
- With JS disabled: page renders fully, follows the device theme, toggle is absent.
- Toggle label reads "Light" on the dark theme and "Dark" on the light theme, in both the saved-theme and device-theme cases.
- Point the feed URL at a bad address: `astro build` fails with a clear message.
- Change one handle in `src/site.config.ts`: panel, footer, and feed all follow.
- Grep the built CSS for `transition`, `animation`, `border`, `monospace`: no hits outside resets that set them to none.
- Lighthouse 95+ in all four categories. No layout shift when fonts load.
