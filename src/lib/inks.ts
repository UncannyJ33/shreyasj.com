// The poster inks as hex (brief v4 section 1), for code that cannot read CSS: the favicon, the Open Graph image and
// theme-color. These are the only hex literals in src/ outside global.css, and the contrast script in the session
// scratchpad asserts they equal the tokens there.
export const inks = {
  midnight: '#160f5a',
  chalk: '#f8e7ba',
  white: '#ffffff',
  ultramarine: '#3420cc',
  marigold: '#f2ab33',
  vermilion: '#d8321e',
} as const;

export const themeInks = {
  dark: { bg: '#160f5a', field: '#231a86', ink: '#f8e7ba', muted: '#bdb3e3', link: '#f2ab33' },
  light: { bg: '#f8e7ba', field: '#f0d99c', ink: '#160f5a', muted: '#4b4391', link: '#3420cc' },
} as const;
