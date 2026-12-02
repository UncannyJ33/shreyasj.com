// The poster inks as hex (brief v4 section 1), for code that cannot read CSS: the favicon, the Open Graph image and
// theme-color. Apart from the temporary health alternates on the /lab/ page, these are the only hex literals in src/
// outside global.css, and the contrast script in the session scratchpad asserts they equal the tokens there.
export const inks = {
  chalk: '#f8e7ba',
  ultramarine: '#3420cc',
  marigold: '#f2ab33',
  vermilion: '#d8321e',
  teal: '#00857a',
} as const;
