// Shrinks downloaded Poly Haven models (CC0) into small GLB files.
// node heist/tools/prep-models.mjs <downloads/m> <outdir> [id ...]
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, simplify, join, flatten, textureCompress, unpartition, getBounds } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer'; import sharp from 'sharp';
import { readdirSync, mkdirSync, existsSync, writeFileSync } from 'node:fs'; import { join as J } from 'node:path';
const [, , src, out, ...only] = process.argv;
const BIG = { sofa_02: 9000, fir_sapling_medium: 60000, fir_sapling: 40000, GothicBed_01: 9000, electric_stove: 8000, Chandelier_03: 9000, lantern_chandelier_01: 7000 };
mkdirSync(out, { recursive: true }); await MeshoptSimplifier.ready; const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const tris = d => d.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((a, p) => a + (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3, 0);
const ids = (only.length ? only : readdirSync(src)).filter(i => existsSync(J(src, i, i + '.gltf')));
async function one(id) {
  const doc = await io.read(J(src, id, id + '.gltf')), t0 = tris(doc), want = BIG[id] || 4500;
  await doc.transform(dedup(), flatten(), join(), weld());
  if (t0 > want) await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: want / t0, error: .02 }));
  await doc.transform(prune(), textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 78 }), unpartition());
  const b = getBounds(doc.getRoot().listScenes()[0]), glb = await io.writeBinary(doc); writeFileSync(J(out, id + '.glb'), glb);
  return `${id.padEnd(30)} ${String(t0 | 0).padStart(8)} -> ${String(tris(doc) | 0).padStart(6)} tris  ${(glb.length / 1024 | 0)} KB  size ${b.max.map((v, i) => (v - b.min[i]).toFixed(2)).join(' x ')}`;
}
const q = ids.slice();
await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { const id = q.shift(); try { console.log(await one(id)); } catch (e) { console.log(id, 'FAIL', e.message.slice(0, 100)); } } }));
