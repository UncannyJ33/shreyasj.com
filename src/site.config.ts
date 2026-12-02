// The social handles and URLs below are permanent.
// This is the only file where they appear; every component reads from here.

const links = {
  github: 'https://github.com/UncannyJ33',
  linkedin: 'https://www.linkedin.com/in/shreyas-jejurkar',
  x: 'https://x.com/pulsebuilt',
  instagram: 'https://www.instagram.com/pulsebuilt',
  substack: 'https://pulsebuilt.substack.com',
};

const email: string = 'hello@shreyasj.com';

// Fixed display order for the Projects page (ideation "Decisions so far"). The content schema enforces it.
export const topics = ['AI tooling', 'Finance and markets', 'Health and personal data'] as const;

export type Topic = (typeof topics)[number];

// What sits on each topic's field (brief v4 section 1 table). Complete class names, never spliced, so Tailwind finds
// them. `field` is the fill plus the context class that sets text, link and focus inks; `shadow` is the ink of a
// drop copy inside the field (the chart highlight); `hover` is the tile's hard shadow on the page, which is marigold
// on vermilion and teal in dark, because midnight vanishes on the dark page (plan 05, ruling 1), and midnight for all in
// light (the --tile-shadow-* tokens in global.css).
export interface TopicInk {
  bg: string;
  field: string;
  text: string;
  display: string;
  block: string;
  shadow: string;
  hover: string;
}

const topicInks: Record<Topic, TopicInk> = {
  'AI tooling': {
    bg: 'bg-marigold',
    field: 'bg-marigold on-marigold',
    text: 'text-midnight',
    display: 'text-ultramarine',
    block: 'fill-ultramarine',
    shadow: 'fill-vermilion',
    hover: 'group-hover:[box-shadow:-6px_6px_0_var(--tile-shadow-vermilion)] group-focus-visible:[box-shadow:-6px_6px_0_var(--tile-shadow-vermilion)]',
  },
  'Finance and markets': {
    bg: 'bg-vermilion',
    field: 'bg-vermilion on-vermilion',
    text: 'text-white',
    display: 'text-white',
    block: 'fill-white',
    shadow: 'fill-midnight',
    hover: 'group-hover:[box-shadow:-6px_6px_0_var(--tile-shadow-marigold)] group-focus-visible:[box-shadow:-6px_6px_0_var(--tile-shadow-marigold)]',
  },
  'Health and personal data': {
    bg: 'bg-teal',
    field: 'bg-teal on-teal',
    text: 'text-white',
    display: 'text-white',
    block: 'fill-white',
    shadow: 'fill-midnight',
    hover: 'group-hover:[box-shadow:-6px_6px_0_var(--tile-shadow-marigold)] group-focus-visible:[box-shadow:-6px_6px_0_var(--tile-shadow-marigold)]',
  },
};

export const topicInk = (topic: Topic): TopicInk => topicInks[topic];

// Derived from the URL so a handle can never drift from it: the subdomain for Substack, the last path segment for the
// rest. LinkedIn shows the plain slug, every other network shows @handle.
const handleOf = (href: string): string => {
  const url = new URL(href);
  if (url.hostname.endsWith('.substack.com')) return `@${url.hostname.split('.')[0]}`;
  const segment = url.pathname.split('/').filter(Boolean).pop();
  if (!segment) throw new Error(`No handle in social URL: ${href}`);
  return url.hostname.endsWith('linkedin.com') ? segment : `@${segment}`;
};

// Fixed display order, shared by the panel, the footer and /about. The handle is shown on /about only.
export const socials = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'X', href: links.x },
  { label: 'Substack', href: links.substack },
  { label: 'Instagram', href: links.instagram },
].map((item) => ({ ...item, handle: handleOf(item.href) }));

export const site = {
  name: 'Shreyas Jejurkar',
  // Draft, pending SJ
  role: 'I design data and AI products. AI agents build them.',
  // Draft, pending SJ
  intro:
    'I come up with data, machine learning and AI products, decide how they should work, and run a team of AI agents that builds them. The agents write the code and review each other\'s work, in a workflow I set up. This site collects the results: AI tooling, finance and markets models, and health and personal data projects, plus what I write along the way.',
  email,
  // Primary contact action (brief section 4): same slot, email or LinkedIn.
  contact: email
    ? { label: 'Email me', short: 'Email me', href: `mailto:${email}` }
    : { label: 'Message me on LinkedIn', short: 'Message me', href: links.linkedin },
  links,
  // The Cloudflare Web Analytics beacon token. It is public because it appears in the page HTML.
  analyticsToken: 'a978b0a1e41148a8811c7b8a1b31310f',
  substackFeed: `${links.substack}/feed`,
};
