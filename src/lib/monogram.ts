import type { Cell } from './blocks';

// "SJ" on two 5x5 grids with one empty column between them (brief section 4c). S is amber, J is mint.
const LETTERS = {
  S: ['#####', '#....', '#####', '....#', '#####'],
  J: ['#####', '...#.', '...#.', '#..#.', '.##..'],
} as const;

export const MONOGRAM_COLS = 11;
export const MONOGRAM_ROWS = 5;

// `bar` is 0 for the S and 1 for the J, so each letter can take its own fill.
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
