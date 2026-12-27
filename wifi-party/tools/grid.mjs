// Put several screenshots on one sheet. node tools/grid.mjs out.png a.png b.png ...
import sharp from 'sharp'; const [, , out, ...f] = process.argv, cols = f.length > 6 ? 3 : 2, w = 640, h = 360;
const cells = await Promise.all(f.map(async (p, i) => ({ input: await sharp(p).resize(w, h).toBuffer(), left: i % cols * (w + 4), top: Math.floor(i / cols) * (h + 4) })));
await sharp({ create: { width: cols * (w + 4), height: Math.ceil(f.length / cols) * (h + 4), channels: 3, background: '#444' } }).composite(cells).png().toFile(out);
