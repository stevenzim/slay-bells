// Packs the geometry of one model tightly (about a fifth of the size) without a visible change. Used by heist/build.mjs --assets.
import { NodeIO, Logger } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { meshopt, prune } from '@gltf-transform/functions'; import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { readdirSync, readFileSync } from 'node:fs';
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready]); const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
export async function compact(bytes) { const doc = await io.readBinary(new Uint8Array(bytes)); doc.setLogger(new Logger(Logger.Verbosity.ERROR));
  for (const n of doc.getRoot().listNodes()) if (n.getSkin()) { n.setSkin(null); for (const q of n.getMesh().listPrimitives()) for (const k of q.listSemantics()) if (/^(JOINTS|WEIGHTS)/.test(k)) q.setAttribute(k, null); } // nothing in the house bends, and packing would put a skinned model's scale into its bones
  await doc.transform(prune(), meshopt({ encoder: MeshoptEncoder, level: 'medium', quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 })); return Buffer.from(await io.writeBinary(doc)); }
export async function packAll(dir) { // every model and texture of the house, ready to ship
  const list = (d, ext) => readdirSync(dir + d).filter(f => f.endsWith(ext)).sort().map(f => [f.slice(0, -ext.length), readFileSync(dir + d + '/' + f)]), models = {};
  for (const [k, v] of list('models', '.glb')) models[k] = await compact(v); return { models, tex: Object.fromEntries(list('tex', '.webp')) };
}
