// Shrinks downloaded Poly Haven textures (CC0) to small WebP files. node heist/tools/prep-tex.mjs <downloads/t> <outdir>
import sharp from 'sharp'; import { mkdirSync, statSync } from 'node:fs';
const [, , src, out] = process.argv; mkdirSync(out, { recursive: true });
const want = { brown_planks_03: 1024, old_wood_floor: 1024, herringbone_parquet: 1024, wood_floor_worn: 1024, floor_tiles_06: 1024, floral_jacquard: 1024, long_white_tiles: 512, rounded_square_tiled_wall: 512, red_brick_03: 1024, snow_02: 512, velour_velvet: 512, wood_table_001: 512, dark_wooden_planks: 512 };
let kb = 0; await Promise.all(Object.entries(want).flatMap(([id, s]) => [['Diffuse', 'd', s, 80], ['nor_gl', 'n', 512, 82], ['arm', 'a', 512, 70]].map(async ([k, x, size, q]) => { const f = `${out}/${id}_${x}.webp`; await sharp(`${src}/${id}_${k}.jpg`).resize(size, size).webp({ quality: q }).toFile(f); kb += statSync(f).size / 1024; })));
console.log(Object.keys(want).length, 'textures', kb | 0, 'KB');
