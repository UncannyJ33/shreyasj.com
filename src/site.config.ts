// The social handles and URLs below are temporary and SJ will change them.
// This is the only file where they appear; every component reads from here.

const links = {
  github: 'https://github.com/UncannyJ33',
  linkedin: 'https://www.linkedin.com/in/shreyas-jejurkar',
  x: 'https://x.com/pulsebuilt',
  instagram: 'https://www.instagram.com/pulsebuilt',
  substack: 'https://pulsebuilt.substack.com',
};

const email: string = ''; // Empty until SJ supplies a new address. No placeholder is ever rendered.

// Fixed display order for the Projects page (ideation "Decisions so far"). The content schema enforces it.
export const topics = ['AI tooling', 'Finance and markets', 'Health and personal data'] as const;

export type Topic = (typeof topics)[number];

// What sits on each topic's field (brief v4 section 1 table). Complete class names, never spliced, so Tailwind finds
// them. `field` is the fill plus the context class that sets text, link and focus inks; `shadow` is the ink of a
// drop copy inside the field (the chart highlight); `hover` is the tile's hard shadow on the page, which is marigold
// on vermilion because midnight vanishes on the dark page (plan 05, ruling 1).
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
    hover: 'group-hover:[box-shadow:-6px_6px_0_var(--vermilion)] group-focus-visible:[box-shadow:-6px_6px_0_var(--vermilion)]',
  },
  'Finance and markets': {
    bg: 'bg-vermilion',
    field: 'bg-vermilion on-vermilion',
    text: 'text-white',
    display: 'text-white',
    block: 'fill-white',
    shadow: 'fill-midnight',
    hover: 'group-hover:[box-shadow:-6px_6px_0_var(--marigold)] group-focus-visible:[box-shadow:-6px_6px_0_var(--marigold)]',
  },
  'Health and personal data': {
    bg: 'bg-ultramarine',
    field: 'bg-ultramarine on-ultramarine',
    text: 'text-chalk',
    display: 'text-marigold',
    block: 'fill-marigold',
    shadow: 'fill-vermilion',
    hover: 'group-hover:[box-shadow:-6px_6px_0_var(--vermilion)] group-focus-visible:[box-shadow:-6px_6px_0_var(--vermilion)]',
  },
};

export const topicInk = (topic: Topic): TopicInk => topicInks[topic];

// Fixed display order, shared by the panel, the footer and /about. The handle is shown on /about only and, like the
// URL, is temporary.
export const socials = [
  { label: 'GitHub', handle: 'UncannyJ33', href: links.github },
  { label: 'LinkedIn', handle: 'shreyas-jejurkar', href: links.linkedin },
  { label: 'X', handle: '@pulsebuilt', href: links.x },
  { label: 'Substack', handle: 'pulsebuilt', href: links.substack },
  { label: 'Instagram', handle: '@pulsebuilt', href: links.instagram },
];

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
  substackFeed: `${links.substack}/feed`,
};
