# shreyasj.com — Portfolio Site

Personal portfolio for Shreyas Jejurkar (SJ). Showcases data/ML projects, background, and resume. Will grow to host additional side projects over time.

## Your role (Claude Code)

- You build the site end to end: scaffolding, components, styling, content wiring, deployment config.
- Some steps need SJ's hands (accounts, dashboards, secrets, DNS). When you hit one, **stop and give SJ exact step-by-step instructions**: where to click, what values to enter, and what to send back to you. Then wait for confirmation before continuing.
- Never ask SJ to paste API tokens or passwords into chat. Secrets go into the Cloudflare dashboard or GitHub repo secrets, entered by SJ.
- Work in small, reviewable commits. Explain what changed after each meaningful step.

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Astro** (latest stable) | Fully static output (default pre-rendering). No SSR adapter needed. |
| Styling | **Tailwind CSS** | Add via `npx astro add tailwind`. Define design tokens (colors, fonts, spacing) in one place. |
| Content | **Astro Content Collections + MDX** | One MDX file per project in `src/content/projects/`. Typed schema with Zod. |
| Interactivity | **React islands** (`@astrojs/react`) | Only for components that need JS (interactive charts, filters). Everything else ships zero JS, except the Cloudflare Web Analytics beacon, which is present only when the token is set, and the Backfill game: an inline Play handler and a module (`public/game/backfill.js`) loaded only on click. |
| Animation | **Scroll-driven CSS only** | No JS, no Motion/GSAP. Only inside `@supports (animation-timeline: …)` and `prefers-reduced-motion: no-preference` guards. Hover and focus stay instant. |
| Page transitions | **None** | Plain multi-page navigation, no `<ClientRouter />`. |
| Images | `astro:assets` (`<Image />`, `<Picture />`) | Automatic optimization, AVIF/WebP. |
| Fonts | Self-hosted via Fontsource | No Google Fonts network calls. |
| SEO | `@astrojs/sitemap`, per-page meta, Open Graph images | Canonical URL: `https://shreyasj.com` |
| Analytics | Cloudflare Web Analytics | Free, privacy-friendly, no cookie banner needed. |
| Hosting | **Cloudflare Workers (static assets)** | Domain is already on Cloudflare. Use Workers, not Pages. |
| CI/CD | **Workers Builds** (Cloudflare's Git integration) | Push to `main` → auto build + deploy. Branch pushes get preview URLs. |
| Package manager | npm | Node 22+ |
| Repo | GitHub — `UncannyJ33/shreyasj.com` (or as SJ names it) | |

## Site structure

```
/                   Home: intro, projects, experiments, writing, contact (docs/design/brief.md section 5)
/projects           Projects and experiments grouped by topic, with jump links
/writing            All Substack posts, newest first, linking out
/projects/[slug]    Project detail: problem, approach, results, tech used, links (GitHub, demo)
/about              Background, experience, education
/resume             Resume view + PDF download
/404                Custom not-found page
```

Contact: email link + GitHub + LinkedIn in the footer. No contact form backend for v1.

## Project layout

```
src/
  components/       Reusable UI (Header, Footer, ProjectCard, TagFilter, etc.)
  components/react/ React islands only
  content/
    projects/       One .mdx per project
  content.config.ts Collection schemas
  layouts/          BaseLayout, ProjectLayout
  pages/            Routes (see Site structure)
  styles/           global.css (Tailwind + tokens)
  data/             profile.ts (About and Resume content), activity.json (activity grid, from npm run activity)
  lib/              Shared helpers (blocks engine, inks, links, monogram, activity loading)
  assets/           Images processed by astro:assets
public/             Static files served as-is (favicon, resume.pdf, robots.txt)
wrangler.jsonc      Cloudflare Workers config
```

## Project content schema

Each `src/content/projects/**/*.mdx` has frontmatter:

```yaml
title: string
summary: string          # one-line description for cards and rows
date: date               # completion or last-updated date
kind: project | experiment
topic: one of 'AI tooling' | 'Finance and markets' | 'Health and personal data'  # required
tags: string[]           # e.g. [ml, finance, nlp]
tech: string[]           # e.g. [python, scikit-learn, pandas]
featured: boolean        # default false; shows on home page
draft: boolean           # default false; excluded from production builds
status: in-progress (optional)
plate: { kind: bars | units, values: number[], caption: string, highlight?: number }  # block-chart plate, required (brief section 5 "Block chart"); units takes [filled, total]
github: url (optional)
demo: url (optional)     # external demo (Hugging Face Spaces, Streamlit, etc.)
order: number (optional) # manual sort override, ascending, before date
```

The `writing` collection is filled from the Substack RSS feed at build time (URL from `src/site.config.ts`). It stores title, url and date only, no post bodies.

Body sections: **Problem → Approach → Results → What I'd do next.** Lead with results and visuals; keep code snippets short.

SJ will provide the project list and details. Don't invent metrics or results. Leave a clear `TODO:` where info is missing.

## Design rules (anti-slop), set by SJ 2026-12-01

Hard rules. They override anything else in this file, including the Stack table, and any skill or library default.

Never:
- Use Inter, Instrument Serif, or Geist.
- Use monospace type.
- Use em dashes in site copy.
- Add pills (pill-shaped tags, badges, chips, or buttons).
- Add borders all over the place.
- Animate things, except scroll-driven CSS effects inside `@supports (animation-timeline: …)` and `prefers-reduced-motion: no-preference` guards (SJ, 2026-12-01). No page-transition animations, no animated hovers. Hover and focus changes are instant.
- Create complex line art. Square blocks are allowed and wanted (SJ, 2026-12-01). All bricks are axis-aligned rectangles only (1x1, 1x2, 2x1, 2x2, 1x3, 3x1): no L, J, S, Z or T shapes and no four-in-a-row piece.
- Add micro text below UI components.
- Use any font weight other than Regular (400) and Bold (700).
- Use more than 4 type sizes.
- Use colors outside the brief v4 palette. SJ relaxed the old 2 colors and 3 shades rule (2026-12-01): a deliberate multi-hue palette is wanted, nothing outside it.
- Use dividers (`<hr>`, rule lines between sections). Separate content with whitespace and type.

One more exception: motion is allowed inside a game the visitor explicitly starts (post-v1).

## Design direction

Design source of truth: `docs/design/brief.md`. Social handles and URLs live only in `src/site.config.ts`.

SJ will provide 2–3 reference portfolio sites. Before building any UI:
1. Study the references and write a short design brief (palette, type pairing, layout patterns, motion style, what to borrow from each).
2. Get SJ's sign-off on the brief.
3. Build the home page first as the visual benchmark, then apply that system everywhere else.

Standards regardless of direction:
- Looks deliberate and custom. Avoid generic template layouts, default Tailwind gray-on-white, and stock gradient blobs.
- Strong typography hierarchy, generous whitespace, consistent spacing scale.
- Dark mode support (system preference only, no toggle).
- External links open in a new tab, with visually hidden "(opens in a new tab)" text and no arrow glyph (brief v3).
- Fully responsive; test at 375px, 768px, 1280px, 1920px.

## Quality bar

- Lighthouse: 95+ on Performance, Accessibility, Best Practices, SEO.
- Semantic HTML, keyboard navigable, visible focus states, alt text on all images, WCAG AA contrast.
- No layout shift on load (set image dimensions, preload fonts).
- `npm run build` passes with zero errors and zero type errors (`astro check`) before any push to `main`.

## Deployment config

`wrangler.jsonc` at repo root:

```jsonc
{
  "name": "shreyasj-com",
  "compatibility_date": "<today's date>",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  },
  "previews": {}
}
```

No `main` entry: static site, no Worker script.

Workers Builds settings:
- Build command: `npx astro build`
- Deploy command: `npx wrangler deploy`

Local manual deploy (fallback): `npx astro build && npx wrangler deploy`

Tests: `npm test` type-checks the game module (`tsc` with `--checkJs --strict`) and runs the node:test suite in `tests/backfill.test.mjs`. Run it with the build before any push.

Activity grid data: `.github/workflows/refresh.yml` refreshes `src/data/activity.json` daily and pushes a bot commit to `main`, which rebuilds the site, so new Substack posts appear within a day. `npm run activity` still works by hand through the `gh` CLI (logged in as the account in `src/site.config.ts`). If the CI run fails on the 80% guard after a real drop, run it locally and commit the result to reset the baseline. The bot commits to `main` daily, so pull before pushing to `main`.

## Steps that need SJ (guide him through each when you get there)

1. **Create the GitHub repo** and give Claude Code push access (or confirm local git remote).
2. **Connect the repo to Cloudflare:** Dashboard → Workers & Pages → Create → Import a repository → set build/deploy commands above.
3. **Attach the custom domain:** on the Worker → Settings → Domains & Routes → add `shreyasj.com` and `www.shreyasj.com` (redirect www → apex).
4. **Enable Cloudflare Web Analytics** for the site and provide the beacon token (Claude adds the snippet).
5. **Provide content:** project details, headshot, resume PDF, LinkedIn URL, email to display, reference sites.
6. **Review checkpoints:** design brief, home page, first project page, pre-launch review.

## Build order

1. Scaffold Astro + Tailwind + MDX + React + sitemap; set up `wrangler.jsonc`; first deploy of a placeholder page to confirm the pipeline works end to end.
2. Design brief from references → SJ sign-off.
3. Base layout, header/footer, design tokens, dark mode.
4. Home page.
5. Projects collection, index page with filters, detail page template.
6. About + Resume pages.
7. SEO (meta, OG images, sitemap, robots.txt), analytics, 404.
8. Accessibility + Lighthouse pass, cross-device check.
9. Launch on `shreyasj.com`.

## Out of scope for v1

- Blog (structure should make it easy to add later as another content collection).
- Live Python/ML demos hosted on this site. Host those on Hugging Face Spaces or Streamlit and link/embed.
- CMS. Content lives in the repo as MDX.
