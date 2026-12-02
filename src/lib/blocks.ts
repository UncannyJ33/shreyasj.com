// Block-chart geometry (brief section 4a). Pure, so node can import it for checks.
import { inks } from './inks';
export type PlateVariant = 'card' | 'band' | 'square';

export interface Cell {
  col: number;
  row: number;
  bar: number; // index into the values array
}

export const ROWS = 8;
const CELL = 10;
export const GAP = 2;
export const PITCH = CELL + GAP;

// Card and band use the brief's 24 columns and width basis 24. Square (experiment cards) has 8 columns so it fits a
// square plate; its basis is 9 so that three bars of floor(9 / 3) - 1 = 2 cells fill all 8 columns.
const layout = {
  card: { cols: 24, basis: 24 },
  band: { cols: 24, basis: 24 },
  square: { cols: 8, basis: 9 },
} as const;

export function chartCells(values: number[], variant: PlateVariant): { cols: number; cells: Cell[] } {
  const { cols, basis } = layout[variant];
  const n = values.length;
  // One empty column between bars. Past the point where bars would be 0 wide, they are 1 cell with no gap.
  const wide = Math.floor(basis / n) - 1;
  const barWidth = Math.max(1, wide);
  const stride = wide >= 1 ? barWidth + 1 : 1;

  const split = values.some((v) => v < 0);
  const scaleRows = split ? ROWS / 2 : ROWS;
  const baseline = split ? ROWS / 2 : ROWS; // row index where the positive side ends
  const max = Math.max(...values.map(Math.abs));

  const cells: Cell[] = [];
  values.forEach((v, bar) => {
    // A zero value is an empty column; any other value shows at least one cell.
    const height = v === 0 ? 0 : Math.max(1, Math.round((Math.abs(v) / max) * scaleRows));
    for (let w = 0; w < barWidth; w++) {
      const col = bar * stride + w;
      for (let i = 0; i < height; i++) {
        cells.push({ col, row: v > 0 ? baseline - 1 - i : baseline + i, bar });
      }
    }
  });
  return { cols, cells };
}

// One path of square subpaths: far fewer DOM nodes than a <rect> per cell, identical pixels.
// `size` draws each cell smaller, centered in its slot (the empty units on a units plate).
export function cellsPath(cells: Cell[], size = CELL): string {
  const inset = (CELL - size) / 2;
  return cells.map(({ col, row }) => `M${col * PITCH + inset} ${row * PITCH + inset}h${size}v${size}h-${size}z`).join('');
}

// ---- Tiling engine (brief section 4). Bricks are axis-aligned rectangles only. ----

export interface Brick {
  id: number;
  col: number; // left column
  row: number; // top row (row 0 is the top of the grid)
  w: number;
  h: number;
  hue: number; // 0 marigold, 1 chalk, 2 vermilion
}

const MARIGOLD = 0;
const CHALK = 1;
const VERMILION = 2;
const HUES = [MARIGOLD, CHALK, VERMILION];
export const HUE_CLASS = ['fill-marigold', 'fill-chalk', 'fill-vermilion'];
// The same three hues as hex, for the Open Graph image. Same index order as HUE_CLASS.
export const HUE_INK = [inks.marigold, inks.chalk, inks.vermilion];

// [w, h, weight]. Plain largest-first would tile a full region as a regular grid of 2x2 bricks, so the order is a
// seeded weighted shuffle instead (coordinator override of the brief's greedy order).
const SIZES: [number, number, number][] = [
  [2, 2, 3],
  [1, 3, 3],
  [3, 1, 3],
  [1, 2, 2],
  [2, 1, 2],
  [1, 1, 1],
];

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// filled[row][col], row 0 at the top. Scans from the bottom row, left to right, so everything below and to the
// left of the current cell is already covered: the current cell is the brick's bottom-left cell, and the brick
// grows up and right. A 1x1 always fits, so the cover is exact.
export function tile(filled: boolean[][], seed: number, hues: number[] = HUES): Brick[] {
  const rows = filled.length;
  const cols = rows ? filled[0].length : 0;
  const rand = mulberry32(seed);
  const owner: number[][] = filled.map((r) => r.map(() => -1));
  // The top filled row of each column. A brick that holds one of these cells is the skyline, which is the data, so it
  // is never vermilion (brief section 4): vermilion is too close to blue to read as the edge.
  const colTop = Array.from({ length: cols }, (_, x) => filled.findIndex((row) => row[x]));
  const bricks: Brick[] = [];

  const fits = (r: number, c: number, w: number, h: number) => {
    if (r - h + 1 < 0 || c + w > cols) return false;
    for (let y = r - h + 1; y <= r; y++) for (let x = c; x < c + w; x++) if (!filled[y][x] || owner[y][x] >= 0) return false;
    return true;
  };

  for (let r = rows - 1; r >= 0; r--) {
    for (let c = 0; c < cols; c++) {
      if (!filled[r][c] || owner[r][c] >= 0) continue;
      const pool = [...SIZES];
      let size = SIZES[SIZES.length - 1];
      while (pool.length) {
        let pick = rand() * pool.reduce((sum, s) => sum + s[2], 0);
        const i = pool.findIndex((s) => (pick -= s[2]) < 0);
        const [candidate] = pool.splice(i < 0 ? pool.length - 1 : i, 1);
        if (fits(r, c, candidate[0], candidate[1])) {
          size = candidate;
          break;
        }
      }
      const [w, h] = size;
      const top = r - h + 1;
      const id = bricks.length;
      // Hue least used among bricks that already share an edge; ties go to the seeded PRNG.
      const used = new Map(hues.map((hue) => [hue, 0]));
      const touch = (y: number, x: number) => {
        if (y < 0 || y >= rows || x < 0 || x >= cols || owner[y][x] < 0) return;
        const hue = bricks[owner[y][x]].hue;
        if (used.has(hue)) used.set(hue, used.get(hue)! + 1);
      };
      for (let y = top; y <= r; y++) {
        touch(y, c - 1);
        touch(y, c + w);
      }
      for (let x = c; x < c + w; x++) {
        touch(top - 1, x);
        touch(r + 1, x);
      }
      const onSkyline = Array.from({ length: w }, (_, i) => colTop[c + i]).some((t) => t >= top && t <= r);
      const allowed = hues.filter((hue) => !(onSkyline && hue === VERMILION));
      const permitted = allowed.length ? allowed : hues;
      const leastAllowed = Math.min(...permitted.map((hue) => used.get(hue)!));
      const options = permitted.filter((hue) => used.get(hue) === leastAllowed);
      const hue = options[Math.floor(rand() * options.length)];
      for (let y = top; y <= r; y++) for (let x = c; x < c + w; x++) owner[y][x] = id;
      bricks.push({ id, col: c, row: top, w, h, hue });
    }
  }
  return bricks;
}

// One rectangle per brick, spanning its cells and the gaps inside it, so gaps fall only between bricks.
export const brickRect = (b: Pick<Brick, 'col' | 'row' | 'w' | 'h'>) => ({
  x: b.col * PITCH,
  y: b.row * PITCH,
  width: b.w * PITCH - GAP,
  height: b.h * PITCH - GAP,
});

export const rectFilled = (heights: number[], rows: number): boolean[][] =>
  Array.from({ length: rows }, (_, r) => heights.map((h) => r >= rows - h));

// ---- Hero board (brief section 4a) ----

export const BOARD_COLS = 52;
export const BOARD_ROWS = 12;
const STACK_ROWS = 8;

// 52 columns of seven days: the last column ends on the final day and each earlier one is the seven days before.
// Rolling weeks, not Sunday-start ones, so the current partial week is not a false dip. The oldest days drop off.
export function weeklySums(counts: number[]): number[] {
  return Array.from({ length: BOARD_COLS }, (_, k) => {
    const end = counts.length - (BOARD_COLS - 1 - k) * 7;
    return counts.slice(Math.max(0, end - 7), Math.max(0, end)).reduce((a, b) => a + b, 0);
  });
}

export function skyline(sums: number[]): number[] {
  const max = Math.max(...sums);
  return sums.map((s) => (s > 0 ? Math.max(1, Math.round((s / max) * STACK_ROWS)) : 0));
}

// How many rows a brick whose bottom row is `bottom` can fall before it touches the stack (or the floor).
export function drop(heights: number[], col: number, w: number, bottom: number, rows = BOARD_ROWS): number {
  let top = rows;
  for (let c = col; c < col + w; c++) top = Math.min(top, rows - heights[c]);
  return top - 1 - bottom;
}

interface LooseBrick extends Brick {
  drop: number;
}

const LOOSE_SIZES: [number, number][] = [
  [2, 2],
  [3, 1],
  [1, 3],
  [2, 1],
  [1, 2],
  [2, 2],
];

// Six loose bricks in rows 0 to 3, each in its own zone of columns so their spans are disjoint. Marigold and chalk
// only (brief section 4a), at least one of each, a 2x2 and a 3x1 among them, and a placement that cannot fall at all
// is re-rolled.
export function looseBricks(heights: number[], seed: number): LooseBrick[] {
  const rand = mulberry32(seed);
  const zone = Math.floor(heights.length / LOOSE_SIZES.length);
  const hues = [MARIGOLD, CHALK, ...Array.from({ length: LOOSE_SIZES.length - 2 }, () => Math.floor(rand() * 2))];
  for (let i = hues.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [hues[i], hues[j]] = [hues[j], hues[i]];
  }
  return LOOSE_SIZES.map(([w, h], i) => {
    for (let attempt = 0; attempt < 200; attempt++) {
      const col = i * zone + Math.floor(rand() * (zone - w + 1));
      const row = Math.floor(rand() * (4 - h + 1));
      const d = drop(heights, col, w, row + h - 1);
      if (d >= 1) return { id: i, col, row, w, h, hue: hues[i], drop: d };
    }
    throw new Error(`could not place loose brick ${i}: no placement in its zone can fall`);
  });
}

// ---- Units plate (brief section 5): one cell per unit of `total`, `filled` of them drawn dark. ----


// Cells fill rows left to right from the bottom. `bar` is 0 for a filled unit and 1 for an empty one. Above the cap
// the grid is drawn at the cap and `filled` scales to it, keeping at least one filled unit when there are any and at
// least one empty unit when there are any.
export function unitsCells(filled: number, total: number, variant: PlateVariant): { cols: number; cells: Cell[]; shown: number } {
  const { cols } = layout[variant];
  const cap = cols * ROWS;
  const shown = Math.min(total, cap);
  let on = filled;
  if (total > cap) {
    on = Math.round((filled / total) * cap);
    if (filled > 0) on = Math.max(1, on);
    if (filled < total) on = Math.min(cap - 1, on);
  }
  const cells: Cell[] = Array.from({ length: shown }, (_, i) => ({
    col: i % cols,
    row: ROWS - 1 - Math.floor(i / cols),
    bar: i < on ? 0 : 1,
  }));
  return { cols, cells, shown };
}
