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

// Topic hue (brief section 5). Complete class names, never spliced, so Tailwind finds them. Anything without a topic is blue.
const topicHues = {
  'AI tooling': 'bg-rose',
  'Finance and markets': 'bg-amber',
  'Health and personal data': 'bg-mint',
} as const satisfies Record<(typeof topics)[number], string>;

export const topicHue = (topic?: string): string => topicHues[topic as keyof typeof topicHues] ?? 'bg-blue';

// Fixed display order, shared by the panel and the footer.
export const socials = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'X', href: links.x },
  { label: 'Substack', href: links.substack },
  { label: 'Instagram', href: links.instagram },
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
