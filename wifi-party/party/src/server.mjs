// The party server: shows the game to this computer only, a game pad page to phones on the same Wi-Fi, and passes button presses between them.
// Built into party/server.mjs by "node party/build.mjs" (one file, nothing to install). Start it with "Start party.command".
import { createServer } from 'node:http'; import { readFileSync, writeFileSync, existsSync } from 'node:fs'; import { networkInterfaces, tmpdir } from 'node:os'; import { randomBytes, randomInt } from 'node:crypto'; import { spawn } from 'node:child_process'; import { join, dirname } from 'node:path'; import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws'; import qrcode from 'qrcode-generator'; import { MICE, CATS, TEAM_MAX, ROOM_MAX, CHEESES, CLAWS } from './cast.mjs';
const root = fileURLToPath(new URL('..', import.meta.url)), args = process.argv.slice(2), opt = k => args.find(a => a.startsWith(`--${k}=`))?.slice(k.length + 3), PORT = +(opt('port') || 2412), quiet = args.includes('--quiet'), say = (...a) => { if (!quiet) console.log(...a); }, WIN = process.platform === 'win32', chat = WIN ? () => { } : say; // Windows: a click into the black window holds up the next line printed, and with it the whole party. So nothing is printed there during the game

/* ---------- the room: code, who is here, who was here ---------- */
const LETTERS = 'ABCDEFGHJKLMNPRSTUVWXYZ', stateFile = opt('state') || join(tmpdir(), `slay-bells-party-${PORT}.json`); // no O, I or Q: they look like other things
let saved = {}; try { const s = JSON.parse(readFileSync(stateFile, 'utf8')); if (Date.now() - s.when < 12 * 3600e3 && /^[A-Z]{4}$/.test(s.code)) saved = s; } catch { /* first start today */ }
const code = saved.code || Array.from({ length: 4 }, () => LETTERS[randomInt(LETTERS.length)]).join(''), known = new Map(Object.entries(saved.known || {})), hostKey = /^[0-9a-f]{32}$/.test(saved.key) ? saved.key : randomBytes(16).toString('hex'); // kept, so an open game page finds its way back after a restart
const save = () => { try { writeFileSync(stateFile, JSON.stringify({ when: Date.now(), code, key: hostKey, known: Object.fromEntries([...known].slice(-40)) }), { mode: 0o600 }); } catch { /* only a convenience */ } }; save();
let players = [], phase = 'lobby', host = null, nextN = 1; // a player: { n, id, name, team, look, ws, on, gone, kb }
const clean = s => String(s ?? '').normalize('NFC').replace(/[^\p{L}\p{N}\p{Emoji_Presentation} .'’!-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 12), others = (p, team) => players.filter(q => q !== p && q.team === team);
const freeLook = (p, team, want) => { const used = new Set(others(p, team).map(q => q.look)), l = team === 'cat' ? CATS : MICE; return l.includes(want) && !used.has(want) ? want : l.find(x => !used.has(x)); };
const freeName = team => { const used = new Set(players.map(q => q.name)), l = (team === 'cat' ? CLAWS : CHEESES).filter(x => !used.has(x)); return l[randomInt(l.length)] || 'Nobody'; };
const place = (p, team) => { if (others(p, team).length >= TEAM_MAX[team]) return false; p.look = freeLook(p, team, p.looks?.[team] || p.look); p.team = team; (p.looks ||= {})[team] = p.look; return true; };
const remember = p => { if (p.id) { known.delete(p.id); known.set(p.id, { name: p.name, own: p.own, team: p.team, looks: p.looks }); save(); } };
const send = (ws, m) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }, tellHost = m => send(host, m), me = p => ({ t: 'me', n: p.n, name: p.name, team: p.team, look: p.look });
const who = () => tellHost({ t: 'who', players: players.map(({ n, name, team, look, on, kb }) => ({ n, name, team, look, on: !!on, kb })) });
const drop = p => { players = players.filter(q => q !== p); send(p.ws, { t: 'no', why: 'removed' }); p.ws?.close(4003); };
function join_(ws, m) {
  let p = players.find(q => q.id === m.id); if (p) { if (p.ws && p.ws !== ws) { send(p.ws, { t: 'no', why: 'elsewhere' }); p.ws.close(4001); } }
  else {
    if (players.length >= ROOM_MAX) { const old = players.filter(q => !q.on && !q.kb).sort((a, b) => a.gone - b.gone)[0]; if (!old || phase === 'play') return send(ws, { t: 'no', why: 'full' }), ws.close(4002); drop(old); }
    const k = known.get(m.id) || {}, team = k.team === 'cat' ? 'cat' : 'mouse'; p = { n: nextN++, id: m.id, looks: { ...k.looks }, own: k.own }; if (!place(p, team) && !place(p, team === 'cat' ? 'mouse' : 'cat')) return send(ws, { t: 'no', why: 'full' }), ws.close(4002); p.name = k.name || freeName(p.team); players.push(p);
  }
  p.ws = ws; p.on = true; p.gone = 0; ws.player = p; remember(p); send(ws, me(p)); send(ws, { t: 'host', on: !!host }); who(); if (p.last) send(ws, p.last); chat(`  ${p.name} is here (${players.filter(q => q.on && !q.kb).length} phone${players.filter(q => q.on && !q.kb).length === 1 ? '' : 's'})`);
}
setInterval(() => { const t = Date.now(), n = players.length; if (phase !== 'play') players = players.filter(p => p.on || p.kb || t - p.gone < 90e3); if (players.length !== n) who(); }, 5000).unref();

/* ---------- addresses ---------- */
const lan = () => Object.entries(networkInterfaces()).flatMap(([k, l]) => l.filter(a => a.family === 'IPv4' && !a.internal && isPrivate(a.address) && !/^(utun|awdl|llw|vmnet|vnic|docker)|^vEthernet|VirtualBox|VMware/.test(k)).map(a => [k, a.address])).sort((a, b) => rank(a) - rank(b)).map(x => x[1]), rank = ([k, a]) => a.startsWith('169.254.') ? 4 : k === 'en0' || /^(wi-?fi|wlan)/i.test(k) ? 0 : /^(en|ethernet)/i.test(k) ? 1 : k.startsWith('bridge') ? 2 : 3; // Windows calls them Wi-Fi, WLAN (German) and Ethernet; 169.254 is a card without a network
const isLocal = a => a === '127.0.0.1' || a === '::1' || a === '::ffff:127.0.0.1', isPrivate = a => /^(::ffff:)?(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|127\.)/.test(a);
const qr = text => { const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let bits = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) bits += q.isDark(y, x) ? 1 : 0; return { n, bits }; };
let port = PORT, pick = 0, seenLan = ''; const room = () => { const all = lan(), ip = all[pick % (all.length || 1)]; return { t: 'room', code, address: ip ? `${ip}:${port}` : null, more: all.length > 1, qr: ip ? qr(`http://${ip}:${port}/${code}`) : null }; };
setInterval(() => { const l = lan().join(); if (l !== seenLan) { seenLan = l; pick = 0; tellHost(room()); } }, 2500).unref(); // another Wi-Fi, or a hotspot: new address, new QR code

/* ---------- pages: a short list of files, everything else does not exist ---------- */
const TYPE = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css', png: 'image/png', jpg: 'image/jpeg' }, file = f => readFileSync(root + f);
const GAME = new Set(['js/core.js', 'js/style.css', 'heist/assets.js', 'heist/game.js', 'js/party.js', 'bonus.html', '3d.html', 'share/3d.jpg', '1-cheese-heist.html', '2-silent-night.html', '3-twelve-maims.html', 'js/cast.js', 'js/menu.js', 'js/heist.js', 'js/night.js', 'js/maims.js', 'share/icon.png']);
const ART = new Set([...MICE, ...CATS, 'axe', 'spear', 'bomb', 'lights', 'cake', 'rocket', 'saw', 'torch', 'cheese'].flatMap(n => [`art/${n}.png`, `flat/${n}.png`]));
const AWAKE = "{const on=()=>{if(!document.hidden)navigator.wakeLock?.request('screen').catch(()=>{})};on();document.addEventListener('visibilitychange',on)}"; // the big screen must not go to sleep while only the phones are touched
const gamePage = f => String(file(f)).replace('</head>', `<link rel="icon" type="image/png" href="share/icon.png"><script>window.${f === 'index.html' ? 'SLAY_PARTY_AT="./"' : 'SLAY_PARTY=' + JSON.stringify({ key: hostKey }) + ';' + AWAKE}</script></head>`).replace('<script src="js/heist.js">', '<script src="js/party.js"></script>\n<script src="js/heist.js">'), PARTY = { '': '1-cheese-heist.html', '3d': '3d.html', 'index.html': 'index.html' }; // the party opens with the flat game; /3d is the same party in 3D; the menu only gets a way back
const hostOk = h => { const m = /^([\d.]+|localhost)(?::(\d+))?$/.exec(h || ''); return !!m && +(m[2] || 80) === port && (m[1] === 'localhost' || isLocal(m[1]) || lan().includes(m[1])); };
const srv = createServer((q, r) => {
  const out = (st, type, body, h = {}) => { r.writeHead(st, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY', ...h }); r.end(q.method === 'HEAD' ? undefined : body); }, no = (st = 404) => out(st, 'text/plain', 'Nothing here.');
  const from = q.socket.remoteAddress || ''; if (!isPrivate(from) && !isLocal(from)) return q.socket.destroy(); if (q.method !== 'GET' && q.method !== 'HEAD') return no(405); if (!hostOk(q.headers.host)) return no(403);
  const u = q.url.split('?')[0].slice(1); try {
    if (isLocal(from)) { if (Object.hasOwn(PARTY, u)) return out(200, TYPE.html, gamePage(PARTY[u])); if (GAME.has(u)) return out(200, TYPE[u.split('.').pop()], file(u)); }
    if (u === '' || /^[A-Za-z]{4}$/.test(u) || u === 'pad') return out(200, TYPE.html, file('party/pad.html'), { 'content-security-policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self' ws:; base-uri 'none'; form-action 'none'" });
    if (ART.has(u)) return out(200, TYPE.png, file('party/' + u), { 'cache-control': 'max-age=3600' });
  } catch (e) { console.error(e.message); return no(500); } no();
});
srv.headersTimeout = 8000; srv.requestTimeout = 15000; srv.maxConnections = 120;

/* ---------- sockets ---------- */
const wss = new WebSocketServer({ noServer: true, maxPayload: 2048, perMessageDeflate: false }), wrong = new Map(), perIp = new Map(); // wrong codes per address
srv.on('upgrade', (q, sock, head) => {
  const from = q.socket.remoteAddress || '', bye = () => sock.destroy(), u = new URL(q.url, 'http://x'); sock.on('error', () => { }); if ((!isPrivate(from) && !isLocal(from)) || !hostOk(q.headers.host) || q.headers.origin !== 'http://' + q.headers.host) return bye();
  const asHost = u.pathname === '/host'; if (asHost ? !isLocal(from) || u.searchParams.get('key') !== hostKey : u.pathname !== '/play') return bye(); if (!asHost && (perIp.get(from) || 0) >= 12) return bye();
  sock.setNoDelay(true); wss.handleUpgrade(q, sock, head, ws => asHost ? hostSocket(ws) : padSocket(ws, from));
});
const read = d => { try { const m = JSON.parse(String(d)); return m && typeof m === 'object' && !Array.isArray(m) ? m : {}; } catch { return {}; } }, sgn = v => v > 0 ? 1 : v < 0 ? -1 : 0, count = v => Number.isInteger(v) && v >= 0 && v < 1e9 ? v : 0;
function hostSocket(ws) {
  if (host) { send(host, { t: 'moved' }); host.close(4001); } host = ws; ws.alive = 1; ws.on('pong', () => ws.alive = 1); ws.on('error', () => { }); send(ws, room()); who(); for (const p of players) send(p.ws, { t: 'host', on: true });
  ws.on('message', d => { const m = read(d), p = players.find(q => q.n === m.n); if (m.t === 'st') { const s = JSON.stringify({ t: 'st', s: m.s }); if (p) { p.last = { t: 'st', s: m.s }; if (p.ws?.readyState === 1) p.ws.send(s); } } else if (m.t === 'pong') { if (p) send(p.ws, { t: 'pong', k: m.k }); } else if (m.t === 'phase') phase = m.phase === 'play' ? 'play' : 'lobby'; else if (m.t === 'kick') { if (p) { drop(p); who(); } } else if (m.t === 'address') { pick++; send(ws, room()); }
    else if (m.t === 'kb' && (m.kb === 1 || m.kb === 2)) { let k = players.find(q => q.kb === m.kb); if (m.team === null) players = players.filter(q => q !== k); else { const team = m.team === 'cat' ? 'cat' : 'mouse'; if (!k) { if (players.length >= ROOM_MAX) return; k = { n: nextN++, kb: m.kb, on: true, looks: {} }; if (!place(k, team) && !place(k, team === 'cat' ? 'mouse' : 'cat')) return; k.name = freeName(k.team); players.push(k); } else if (k.team !== team) { if (place(k, team)) k.name = freeName(team); else players = players.filter(q => q !== k); } } who(); } });
  ws.on('close', () => { if (host === ws) { host = null; for (const p of players) send(p.ws, { t: 'host', on: false }); } });
}
function padSocket(ws, from) {
  perIp.set(from, (perIp.get(from) || 0) + 1); ws.alive = 1; let budget = 150, t0 = Date.now(); const late = setTimeout(() => { if (!ws.player) ws.close(4000); }, 8000); ws.on('pong', () => ws.alive = 1); ws.on('error', () => { });
  ws.on('message', d => {
    ws.alive = 1; const t = Date.now(); budget = Math.min(150, budget + (t - t0) * .12); t0 = t; if (--budget < 0) { if (budget < -400) ws.close(4004); return; } const m = read(d), p = ws.player;
    if (!p) { if (m.t !== 'hi' || typeof m.id !== 'string' || !/^[0-9a-f]{32}$/.test(m.id)) return; const w = wrong.get(from) || { n: 0, t: 0 }; if (t - w.t > 60e3) w.n = 0; if (w.n >= 8) return send(ws, { t: 'no', why: 'wait' }); if (String(m.code).toUpperCase() !== code) { w.n++; w.t = t; wrong.set(from, w); return send(ws, { t: 'no', why: 'code' }); } wrong.delete(from); clearTimeout(late); return join_(ws, m); }
    if (m.t === 'i') tellHost({ t: 'i', n: p.n, x: sgn(m.x), y: sgn(m.y), h: count(m.h), a: count(m.a) }); else if (m.t === 'p') tellHost({ t: 'p', n: p.n, k: count(m.k), r: Math.min(9999, count(m.r)) });
    else if (m.t === 'set') { const name = m.name === undefined ? '' : clean(m.name); if (name) { p.name = name; p.own = true; } if ((m.team === 'mouse' || m.team === 'cat') && m.team !== p.team && phase !== 'play') { if (place(p, m.team)) { if (!p.own) p.name = freeName(p.team); } else send(ws, { t: 'note', text: m.team === 'cat' ? 'Enough cats already.' : 'Enough mice already.' }); } remember(p); send(ws, me(p)); who(); }
    else if (m.t === 'go' && ['start', 'next', 'pause', 'lobby', 'replay'].includes(m.what)) tellHost({ t: 'go', n: p.n, what: m.what });
  });
  ws.on('close', () => { clearTimeout(late); const c = perIp.get(from) - 1; c > 0 ? perIp.set(from, c) : perIp.delete(from); const p = ws.player; if (p && p.ws === ws) { p.ws = null; p.on = false; p.gone = Date.now(); who(); chat(`  ${p.name} has gone`); } });
}
let idle = 0; setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = 0; ws.ping(); } idle = wss.clients.size ? 0 : idle + 2; if (idle > 45 * 60 && !args.includes('--stay')) { say('Nobody has been here for a while. Good night.'); process.exit(0); } }, 2000);

/* ---------- go ---------- */
// --app: a Chrome window of its own without tabs and address bar. In full screen its title bar hides too, until the mouse goes to the top.
const open = () => {
  if (args.includes('--no-open')) return; const url = `http://127.0.0.1:${port}/`;
  if (WIN) { const E = process.env, exe = ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].flatMap(f => [E.ProgramFiles, E['ProgramFiles(x86)'], E.LOCALAPPDATA].filter(Boolean).map(d => join(d, f))).find(f => existsSync(f)), own = () => spawn('rundll32', ['url.dll,FileProtocolHandler', url], { stdio: 'ignore' }).on('error', () => say(`  Please open this page in your browser:  ${url}`)); if (!exe) return own(); const p = spawn(exe, [`--app=${url}`], { cwd: dirname(exe), detached: true, stdio: 'ignore' }).on('error', own); p.unref(); return; }
  spawn('open', ['-na', 'Google Chrome', '--args', `--app=${url}`], { stdio: 'ignore' }).on('exit', c => { if (c) spawn('open', [url], { stdio: 'ignore' }); }).on('error', () => { });
};
srv.on('error', async e => {
  if (e.code !== 'EADDRINUSE') { console.error('The party could not start:', e.message); process.exit(1); }
  let ours = false; try { ours = (await (await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(1500) })).text()).includes('SLAY_PARTY'); } catch { /* something else lives there */ } if (ours) { say('The party is already running. Opening its window again.'); open(); setTimeout(() => process.exit(0), 1500); return; } if (++port > PORT + 9) { console.error('No free port.'); process.exit(1); } srv.listen(port, '0.0.0.0');
});
srv.on('listening', () => { seenLan = lan().join(); const r = room(); if (process.platform === 'darwin' && !args.includes('--no-open')) spawn('caffeinate', ['-di', '-w', String(process.pid)], { stdio: 'ignore' }).on('error', () => { }); // the Mac's screen stays on while the party runs
  say(`\n  SLAY BELLS, the party version, is running.\n\n  The game opens in a window of its own and shows a QR code for the phones.\n  Or type this on a phone in the same Wi-Fi:  ${r.address || '(no Wi-Fi found)'}   code: ${code}\n\n  Keep this window open while you play. Close it to stop.\n`); if (args.includes('--json')) console.log(JSON.stringify({ port, code, address: r.address })); open(); });
srv.listen(port, '0.0.0.0'); // IPv4 only, so nothing listens on an internet-wide IPv6 address
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(s, () => process.exit(0));
