// Bundles heist/src into heist/game.js. With --assets it also packs heist/assets into heist/assets.js.
// Both outputs are committed, so index.html opens by double-click with no server.
import { build } from 'esbuild'; import { writeFileSync } from 'node:fs';
const here = new URL('.', import.meta.url).pathname, args = process.argv.slice(2), entry = args.find(a => a.endsWith('.js')) || 'src/main.js', out = args.find(a => a.startsWith('--out='))?.slice(6) || here + 'game.js';
if (args.includes('--assets')) {
  const { packAll } = await import('./tools/compact.mjs'), A = await packAll(here + 'assets/'), b64 = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.toString('base64')]));
  const js = 'window.SLAY_ASSETS=' + JSON.stringify({ models: b64(A.models), tex: b64(A.tex) }); writeFileSync(here + 'assets.js', js); console.log('assets.js', (js.length / 1e6).toFixed(1), 'MB');
}
const r = await build({ entryPoints: [entry.startsWith('/') ? entry : here + entry], bundle: true, format: 'iife', minify: !args.includes('--dev'), outfile: out, target: 'safari16', logLevel: 'warning', metafile: true, nodePaths: [here + '../node_modules'] });
console.log(out.split('/').pop(), (Object.values(r.metafile.outputs)[0].bytes / 1024 | 0) + ' KB');
