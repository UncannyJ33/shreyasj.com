const internalHosts = ['shreyasj.com', 'www.shreyasj.com'];

const ORIGIN = 'https://shreyasj.com';

// External means an http(s) URL on another host, including protocol-relative //host/... links. Every href is parsed
// against the site origin, since new URL('//host/x') throws without a base. mailto:, tel:, #anchors and relative
// links are internal.
export function isExternal(href: string): boolean {
  const url = new URL(href, ORIGIN);
  return /^https?:$/.test(url.protocol) && !internalHosts.includes(url.hostname);
}

// Spread onto an <a>: new tab for off-site links, nothing for the rest.
export function linkProps(href: string) {
  return isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
