const internalHosts = ['shreyasj.com', 'www.shreyasj.com'];

// External means an absolute http(s) URL on another host. mailto:, #anchors and relative links are internal.
export function isExternal(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  return !internalHosts.includes(new URL(href).hostname);
}

// Spread onto an <a>: new tab for off-site links, nothing for the rest.
export function linkProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
