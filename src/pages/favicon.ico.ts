import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { faviconSvg } from '../lib/monogram';

// An ICO that wraps one 32x32 PNG of the monogram: a 6-byte header, a 16-byte directory entry, then the PNG bytes.
// Never add public/favicon.ico: it would collide with this route.
export const GET: APIRoute = async () => {
  const png = await sharp(Buffer.from(faviconSvg())).resize(32, 32).png().toBuffer();
  const head = Buffer.alloc(22);
  head.writeUInt16LE(0, 0); // reserved
  head.writeUInt16LE(1, 2); // type: icon
  head.writeUInt16LE(1, 4); // one image
  head.writeUInt8(32, 6); // width
  head.writeUInt8(32, 7); // height
  head.writeUInt16LE(1, 10); // color planes
  head.writeUInt16LE(32, 12); // bits per pixel
  head.writeUInt32LE(png.length, 14); // image size
  head.writeUInt32LE(22, 18); // image offset
  return new Response(new Uint8Array(Buffer.concat([head, png])), { headers: { 'Content-Type': 'image/x-icon' } });
};
