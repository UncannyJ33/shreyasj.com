import type { APIRoute } from 'astro';
import { MONOGRAM_COLS, MONOGRAM_ROWS, monogramCells } from '../lib/monogram';

// The monogram on a square midnight canvas. Drawn without gaps (pitch 10) so the cells do not blur at 16px.
const PAD = 4;
const cells = monogramCells();
const size = MONOGRAM_COLS * 10 + PAD * 2;
const top = (size - MONOGRAM_ROWS * 10) / 2;
const path = (bar: number) =>
  cells
    .filter((c) => c.bar === bar)
    .map((c) => `M${PAD + c.col * 10} ${top + c.row * 10}h10v10h-10z`)
    .join('');

export const GET: APIRoute = () =>
  new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" fill="#12163b"/><path fill="#ffc53d" d="${path(0)}"/><path fill="#5ee0b0" d="${path(1)}"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
