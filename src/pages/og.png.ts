import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';
import { board } from '../lib/activity';
import { BOARD_COLS, BOARD_ROWS, GAP, PITCH, brickRect } from '../lib/blocks';
import { inks } from '../lib/inks';
import { site } from '../site.config';

// One site-wide Open Graph image (brief section 7), 1200 by 630. The fonts are read from the Fontsource WOFF files
// (satori cannot read the WOFF2 that Astro's font cache holds). The path is relative to the cwd, the Astro root for
// `npm run build` and Workers Builds. A missing file throws and fails the build. satori embeds the glyphs as paths,
// so the rasterizer needs no fonts on the build machine. Nothing here ships to the browser.
const W = 1200;
const H = 630;
const font = (pkg: string, file: string) => fs.readFileSync(path.resolve('node_modules/@fontsource', pkg, 'files', file));

// Marigold, chalk, vermilion: the order of HUE_CLASS in src/lib/blocks.ts.
const HUE_INK = [inks.marigold, inks.chalk, inks.vermilion];

// The hero board's stack, no loose bricks, scaled so its 52 columns span exactly 1200px (cells about 19.3px).
const boardW = BOARD_COLS * PITCH - GAP;
const boardH = BOARD_ROWS * PITCH - GAP;
const skylineHeight = Math.round((boardH * W) / boardW);
const skylineSvg = (stack: NonNullable<typeof board>['stack']) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${skylineHeight}" viewBox="0 0 ${boardW} ${boardH}">` +
  stack
    .map((b) => {
      const r = brickRect(b);
      return `<rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" fill="${HUE_INK[b.hue]}"/>`;
    })
    .join('') +
  '</svg>';

const text = (children: string, style: Record<string, string | number>) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async () => {
  const tree = {
    type: 'div',
    props: {
      style: { display: 'flex', flexDirection: 'column', position: 'relative', width: W, height: H, background: inks.ultramarine, padding: '64px 0 0 64px' },
      children: [
        text(site.name, {
          fontFamily: 'Bricolage Grotesque',
          fontWeight: 700,
          fontSize: 96,
          lineHeight: 1,
          color: inks.marigold,
          textShadow: `-2px 2px 0 ${inks.vermilion}, -4px 4px 0 ${inks.vermilion}, -6px 6px 0 ${inks.vermilion}`,
        }),
        text(site.role, { fontFamily: 'Hanken Grotesk', fontWeight: 400, fontSize: 40, color: inks.chalk, marginTop: 24 }),
      ],
    },
  };

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: W,
    height: H,
    fonts: [
      { name: 'Bricolage Grotesque', data: font('bricolage-grotesque', 'bricolage-grotesque-latin-700-normal.woff'), weight: 700, style: 'normal' },
      { name: 'Hanken Grotesk', data: font('hanken-grotesk', 'hanken-grotesk-latin-400-normal.woff'), weight: 400, style: 'normal' },
    ],
  });
  // The skyline is composited with sharp, not nested in the satori tree: librsvg mis-sizes an SVG data URI inside an SVG.
  const base = sharp(Buffer.from(svg));
  const png = await (board ? base.composite([{ input: Buffer.from(skylineSvg(board.stack)), left: 0, top: H - skylineHeight }]) : base).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
