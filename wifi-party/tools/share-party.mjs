// Builds the party for friends, to run on their own computer and Wi-Fi: Slay-Bells-Party-Mac.zip and Slay-Bells-Party-Windows.zip.
// node tools/share-party.mjs <folder>      Run "node heist/build.mjs" and "node party/build.mjs" first.
// Node.js goes along, so friends install nothing. It is fetched once from nodejs.org, checked against the numbers below, and kept in ~/.cache.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, cpSync, existsSync, statSync, chmodSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { execFileSync } from 'node:child_process'; import { homedir, tmpdir } from 'node:os'; import { join } from 'node:path';
const here = new URL('..', import.meta.url).pathname, out = process.argv[2]; if (!out) { console.error('node tools/share-party.mjs <folder>'); process.exit(1); }
// Version 22 still runs on macOS 11; newer ones want 13.5. For an update: the numbers are in https://nodejs.org/dist/<version>/SHASUMS256.txt
const V = 'v22.24.0', NODE = { apple: ['darwin-arm64.tar.gz', '3c50870c74752340f1413be9b5005f1b1d71dbbe8e1a890a9425568614a75b5b'], intel: ['darwin-x64.tar.gz', 'c31d8e8e0312aa534472f9bbc08745cc00df11ec32038a29a52c34a486478741'], win: ['win-x64.zip', '4263b6f719b291ceec663d4416100e745429f3981e76eb97d362409e635e3366'] };
const cache = join(homedir(), '.cache/slay-bells-node'); mkdirSync(cache, { recursive: true });
async function node(kind, to) {
  const [end, sum] = NODE[kind], name = `node-${V}-${end}`, f = join(cache, name), dir = name.replace(/\.(zip|tar\.gz)$/, ''), good = () => existsSync(f) && createHash('sha256').update(readFileSync(f)).digest('hex') === sum;
  if (!good()) { const r = await fetch(`https://nodejs.org/dist/${V}/${name}`); if (!r.ok) throw new Error(`${name}: ${r.status}`); writeFileSync(f, Buffer.from(await r.arrayBuffer())); if (!good()) { rmSync(f); throw new Error(name + ' is not the file it should be'); } }
  mkdirSync(to, { recursive: true }); if (kind === 'win') execFileSync('unzip', ['-q', '-j', '-o', f, dir + '/node.exe', dir + '/LICENSE', '-d', to]); else execFileSync('tar', ['xzf', f, '-C', to, '--strip-components=1', dir + '/LICENSE']), execFileSync('tar', ['xzf', f, '-C', to, '--strip-components=2', dir + '/bin/node']);
}
const text = f => '\ufeff' + (readFileSync(here + 'share/' + f, 'utf8') + readFileSync(here + 'share/party-both.txt', 'utf8')).replace(/\r?\n/g, '\r\n');
const GAME = ['js', 'heist/assets.js', 'heist/game.js', 'party/art', 'party/flat', 'party/pad.html', 'party/server.mjs', 'share/icon.png', 'share/3d.jpg', 'index.html', 'bonus.html', '3d.html', '1-cheese-heist.html', '2-silent-night.html', '3-twelve-maims.html'];
async function make(name, start, info, nodes) {
  const tmp = mkdtempSync(join(tmpdir(), 'slay-')), top = 'Slay Bells Party', dir = join(tmp, top), zip = join(out, name); try {
    for (const f of GAME) cpSync(here + f, join(dir, 'game', f), { recursive: true, filter: s => !s.endsWith('.DS_Store') }); await Promise.all(nodes.map(([k, d]) => node(k, join(dir, 'game/node', d))));
    const s = readFileSync(here + 'share/' + start, 'utf8'); writeFileSync(join(dir, start), start.endsWith('.bat') ? s.replace(/\r?\n/g, '\r\n') : s); chmodSync(join(dir, start), 0o755); writeFileSync(join(dir, 'READ ME FIRST.txt'), text(info));
    writeFileSync(join(dir, 'CREDITS.md'), readFileSync(here + 'CREDITS.md', 'utf8') + `\n**Node.js** ${V} runs the party server. Its licence is next to it, in \`game/node\`.\n`);
    rmSync(zip, { force: true }); execFileSync('zip', ['-X', '-r', '-q', zip, top], { cwd: tmp }); console.log(name, (statSync(zip).size / 1e6).toFixed(0) + ' MB');
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}
mkdirSync(out, { recursive: true }); await Promise.all([make('Slay-Bells-Party-Mac.zip', 'Start party.command', 'party-mac.txt', [['apple', 'apple'], ['intel', 'intel']]), make('Slay-Bells-Party-Windows.zip', 'Start party.bat', 'party-windows.txt', [['win', '']])]);
