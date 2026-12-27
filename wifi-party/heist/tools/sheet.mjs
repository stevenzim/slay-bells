// Overview picture of downloaded textures. node heist/tools/sheet.mjs <texture dir> <out.png>
import sharp from 'sharp'; import { readdirSync } from 'node:fs';
const [, , dir, out] = process.argv, f = readdirSync(dir).filter(x => x.includes('Diffuse')).sort();
const cells = await Promise.all(f.map(async (n, i) => ({
  input: await sharp(dir + '/' + n).resize(240, 240).composite([{ input: Buffer.from(`<svg width="240" height="22"><rect width="240" height="22" fill="#000"/><text x="4" y="16" font-size="14" fill="#fff">${n.replace('_Diffuse.jpg', '')}</text></svg>`), top: 0, left: 0 }]).toBuffer(),
  left: i % 5 * 245, top: Math.floor(i / 5) * 245,
})));
await sharp({ create: { width: 1225, height: 245 * Math.ceil(f.length / 5), channels: 3, background: '#222' } }).composite(cells).png().toFile(out); console.log(f.length + ' textures');
