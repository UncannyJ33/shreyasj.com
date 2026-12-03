import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { touchIconSvg } from '../lib/logo';

export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(touchIconSvg())).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
