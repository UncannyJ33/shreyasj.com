// Block-chart geometry (brief section 4a). Pure, so node can import it for checks.
export type PlateVariant = 'card' | 'band' | 'square';

export interface Cell {
  col: number;
  row: number;
  bar: number; // index into the values array
}

export const ROWS = 8;
export const CELL = 10;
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
export function cellsPath(cells: Cell[]): string {
  return cells.map(({ col, row }) => `M${col * PITCH} ${row * PITCH}h${CELL}v${CELL}h-${CELL}z`).join('');
}
