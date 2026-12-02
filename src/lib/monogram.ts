import type { Cell } from './blocks';
import { inks } from './inks';

// "SJ" on two 5x5 grids with one empty column between them (brief section 4c). Both letters are marigold.
const LETTERS = {
  S: ['#####', '#....', '#####', '....#', '#####'],
  J: ['#####', '...#.', '...#.', '#..#.', '.##..'],
} as const;

export const MONOGRAM_COLS = 11;
export const MONOGRAM_ROWS = 5;
// The vermilion offset copy sits this many SVG units left and down (brief section 1).
export const MONOGRAM_SHADOW = 3;

export function monogramCells(): Cell[] {
  const cells: Cell[] = [];
  (['S', 'J'] as const).forEach((letter, bar) => {
    LETTERS[letter].forEach((line, row) => {
      [...line].forEach((ch, i) => {
        if (ch === '#') cells.push({ col: bar * 6 + i, row, bar });
      });
    });
  });
  return cells;
}

// The favicon: the monogram on an ultramarine canvas, with no offset copy. At 16 and 32px the copy is under half a
// pixel and vermilion on ultramarine is 1.98:1, so it would only blur the letters (plan 05, ruling 4). Drawn without
// gaps (pitch 10) so the cells do not blur small.
export function faviconSvg(): string {
  const pad = 4;
  const size = MONOGRAM_COLS * 10 + pad * 2;
  const top = (size - MONOGRAM_ROWS * 10) / 2;
  const d = monogramCells()
    .map((c) => `M${pad + c.col * 10} ${top + c.row * 10}h10v10h-10z`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="${inks.ultramarine}"/><path fill="${inks.marigold}" d="${d}"/></svg>`;
}
