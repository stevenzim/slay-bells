// The party: phones as game pads. This is the game's end of the line to party/server.mjs. Opened as a plain file there is no server, Party.on is false and nothing here runs.
import { COLOURS } from '../../party/src/cast.mjs';
const cfg = window.SLAY_PARTY, pads = new Map(), sent = new Map(), DO = { axe: 'Throw an axe', spear: 'Throw a candy cane', bomb: 'Throw a plum bomb', lights: 'Lay fairy lights', cake: 'Drop the fruitcake', rocket: 'Light the firework', torch: 'Blowtorch', saw: 'Start the chainsaw' };
const AWAY = 3000; let ws = null, tries = 0;
export const Party = {
  game: () => null, lever: () => null, // the running round, and the lever an animal stands at; set by whichever game uses this
  on: !!cfg, live: false, moved: false, room: null, players: [], scene: () => ({ scr: 'lobby' }), go: () => { }, colour: look => COLOURS[look] || '#e9c877',
  since: 0, stopped() { return this.on && !this.live && performance.now() - this.since > 3000; }, // the server has been gone for a while: no need to keep drawing the house
  present() { return this.players.some(p => p.on || p.kb) ? this.players : []; }, // a phone that has just locked keeps its seat (the computer plays until it is back); the server drops it after a minute and a half
  tell(m) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); },
  connect() {
    if (this.moved) return; ws = new WebSocket(`ws://${location.host}/host?key=${cfg.key}`);
    ws.onopen = () => { this.live = true; tries = 0; sent.clear(); this.phase = null; };
    ws.onclose = () => { if (this.live) this.since = performance.now(); this.live = false; if (!this.moved) setTimeout(() => this.connect(), Math.min(4000, 500 + 500 * tries++)); };
    ws.onmessage = e => {
      const m = JSON.parse(e.data), now = performance.now();
      if (m.t === 'i') { const p = pads.get(m.n); if (!p) return; const dh = m.h - p.h, da = m.a - p.a; p.x = m.x; p.y = m.y; p.h = m.h; p.a = m.a; p.at = now; if (dh > 0 && dh < 4) p.hop = now; if (da > 0 && da < 4) p.act = now; }
      else if (m.t === 'p') { this.tell({ t: 'pong', n: m.n, k: m.k }); const p = pads.get(m.n); if (p) p.rtt = m.r; }
      else if (m.t === 'who') { this.players = m.players; for (const p of m.players) { const q = pads.get(p.n); if (!q) pads.set(p.n, { x: 0, y: 0, h: 1e9, a: 1e9, at: 0, hop: 0, act: 0, rtt: 0, off: p.on ? 0 : now }); else if (p.on && q.off) { q.off = 0; q.x = q.y = 0; q.h = q.a = 1e9; sent.delete(p.n); } else if (!p.on && !q.off) { q.off = now; q.x = q.y = 0; } } for (const n of pads.keys()) if (!m.players.some(p => p.n === n)) { pads.delete(n); sent.delete(n); } }
      else if (m.t === 'room') this.room = m; else if (m.t === 'moved') { this.moved = true; this.live = false; } else if (m.t === 'go') this.go(m.what, this.players.find(p => p.n === m.n));
    };
  },
  away(seat) { if (seat.kb) return false; const p = pads.get(seat.n); return !p || (p.off > 0 && performance.now() - p.off > AWAY); },
  rtt(n) { return pads.get(n)?.rtt || 0; },
  /* What this person wants right now. null hands the animal to the computer until the phone is back. A press is kept for a moment, so it is not lost while landing from a hop. */
  command(a) {
    const p = pads.get(a.seat.n), now = performance.now(); if (this.away(a.seat)) return null; const live = !p.off && now - p.at < 900, ct = { x: live ? p.x : 0, y: live ? p.y : 0 };
    if (p.hop && now - p.hop < 150) { if (a.state === 'run') { ct.hop = true; p.hop = 0; } } else p.hop = 0; if (p.act && now - p.act < 150) { if (a.cd <= 0 && (a.state === 'run' || a.state === 'air')) { ct.act = true; p.act = 0; } } else p.act = 0; return ct;
  },
  /* What the phone should show: sent only when it changes. */
  status(p) {
    const G = this.game(), s = this.scene(), o = { scr: s.scr, art: s.art || 'art', nice: Opt.nice ? 1 : 0, col: this.colour(p.look), team: p.team, name: p.name, look: p.look, can: this.present().length > 0 ? 1 : 0, plan: s.plan || '' }; if (s.scr === 'lobby' || s.scr === 'load' || !G) return o;
    const a = [...G.mice, ...G.cats].find(q => q.seat && q.seat.n === p.n); if (!a) return { ...o, scr: 'wait' }; const mouse = a.kind === 'mouse', it = a.item, c = this.lever(a), foes = mouse ? G.cats : G.mice, lever = c && (!it || foes.some(q => q.f === c.f && q.x > c.zone[0] && q.x < c.zone[1] && q.state !== 'dead'));
    Object.assign(o, { got: G.got, need: G.need, ml: Math.max(0, G.ml), cl: Math.max(0, G.cl), carry: a.carry ? 1 : 0, item: it ? it.type : a.saw > 0 ? 'saw' : a.torch > 0 ? 'torch' : '', n: it ? it.n : 0, duel: G.duel ? [...G.mice, ...G.cats].filter(q => !q.out && !q.lost).length : 0, st: a.dead || a.out || a.lost ? 'out' : a.state === 'dead' ? 'dead' : a.state === 'stun' ? 'stun' : a.state === 'eat' ? 'eat' : 'ok', how: a.state === 'dead' ? a.how : '', hot: lever && c.hot ? 1 : 0, home: a.nHome || 0, kill: a.nKill || 0, dead: a.nDead || 0 });
    o.act = a.saw > 0 ? 'Brrrrm' : a.torch > 0 ? 'Burn!' : lever ? 'Pull: ' + c.name.toLowerCase() : it ? DO[it.type] : mouse ? 'Blow a raspberry' : 'Pounce'; if (G.over) Object.assign(o, { last: G.over.who ? G.over.who.name : '', won: G.over.who ? (G.over.who === a ? 1 : 0) : (G.over.why === 'cat') === (a.kind === 'cat') ? 1 : 0, camp: s.camp, next: G.over.won ? 1 : 0, award: award(G, a), again: s.again }); return o;
  },
  push() { if (!this.live) return; const s = this.scene(), ph = s.scr === 'play' || s.scr === 'pause' ? 'play' : 'lobby'; if (ph !== this.phase) { this.phase = ph; this.tell({ t: 'phase', phase: ph }); } for (const p of this.players) if (!p.kb && p.on) { const st = this.status(p), j = JSON.stringify(st); if (sent.get(p.n) !== j) { sent.set(p.n, j); this.tell({ t: 'st', n: p.n, s: st }); } } },
  /* Keyboard players 1 and 2: nobody, then a mouse, then a cat, then nobody again. */
  keyboard(kb) { const p = this.players.find(q => q.kb === kb); this.tell({ t: 'kb', kb, team: !p ? 'mouse' : p.team === 'mouse' ? 'cat' : null }); },
};
if (Party.on) { Party.connect(); setInterval(() => Party.push(), 70); }

/* ---------- the lobby on the big screen ---------- */
let qrPic = null, qrOf = ''; export function drawQR(c, qr, x, y, s) { // the black squares as one small picture, blown up without softening
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x, y, s, s, 10); c.fill(); if (!qr) return; if (qrOf !== qr.bits) { qrOf = qr.bits; qrPic = document.createElement('canvas'); qrPic.width = qrPic.height = qr.n * 16; const q = qrPic.getContext('2d'); for (let i = 0; i < qr.n; i++) for (let j = 0; j < qr.n; j++) if (qr.bits[i * qr.n + j] === '1') q.fillRect(j * 16, i * 16, 16, 16); } const w = s * qr.n / (qr.n + 7); c.drawImage(qrPic, x + (s - w) / 2, y + (s - w) / 2, w, w); }
/* A small award for everybody at the end of a round. */
export function award(G, a) {
  if (G.over && G.over.who === a) return `Last ${a.kind} standing`; const all = [...G.mice, ...G.cats].filter(q => q.seat), team = all.filter(q => q.kind === a.kind), H = a.nHome || 0, K = a.nKill || 0, D = a.nDead || 0, top = (k, l = team) => (a[k] || 0) > 0 && l.every(q => (q[k] || 0) <= (a[k] || 0)); if (a.kind === 'cat') return top('nKill') ? 'Fat cat' : K ? 'Good appetite' : top('nDead') ? 'Nine lives? Used them.' : D ? 'Went hungry' : 'Slept through it';
  return top('nHome') && team.length > 1 ? 'The big cheese' : top('nKill', all) ? 'Serial griller' : top('nDead') && D > 1 ? 'Cat food' : H ? 'Honest thief' : K ? 'Not so mousy' : D ? 'Brave, briefly' : 'Decoration'; }
export const cardAt = i => [492 + i % 2 * 372, 150 + (i / 2 | 0) * 92, 356, 80];
export function drawLobby(c, { T, N, img, GOLD, CREAM, plan, hard, other, back }) {
  const R = Party.room, dim = 'rgba(246,236,214,.65)', P = Party.players; if (back) back(c); else { c.fillStyle = 'rgba(8,5,10,.88)'; c.fillRect(0, 0, W, H); }
  T(c, 'Slay Bells', 60, 66, 64, { align: 'left' }); T(c, 'THE PARTY', 63, 114, 24, { align: 'left', fill: '#e8404a' });
  if (!Party.live) { T(c, Party.moved ? 'The party has moved to another window.' : 'The party server has stopped.', 640, 330, 40, { fill: GOLD }); N(c, Party.moved ? 'You can close this one.' : 'Double-click "Start party" again. The phones come back by themselves.', 640, 380, 22); return; }
  drawQR(c, R && R.qr, 60, 150, 330); if (R && R.address) { N(c, 'Scan this with the phone’s camera', 225, 508, 21, { fill: GOLD }); N(c, 'or type  ' + R.address, 225, 540, 21); N(c, 'code', 128, 578, 19, { fill: dim }); T(c, [...R.code].join(' '), 238, 577, 38, { fill: CREAM }); } else T(c, 'No Wi-Fi found', 225, 310, 34, { fill: '#8f0f19' });
  T(c, P.length ? 'Who is playing' : 'Nobody here yet', 492, 116, 34, { align: 'left', fill: GOLD }); N(c, `${P.length} of 8`, 1220, 118, 19, { align: 'right', fill: dim });
  for (let i = 0; i < 8; i++) { const p = P[i], [x, y, w, h] = cardAt(i), away = p && !p.on; c.beginPath(); c.roundRect(x, y, w, h, 9); c.fillStyle = p ? 'rgba(246,236,214,.09)' : 'rgba(246,236,214,.025)'; c.fill(); if (!p) continue; const col = Party.colour(p.look); c.globalAlpha = away ? .45 : 1; c.fillStyle = col; c.beginPath(); c.roundRect(x, y, 7, h, 3); c.fill(); img(c, p.look, x + 52, y + 40, 78); T(c, p.name, x + 100, y + 29, 28, { align: 'left', fill: col }); const ms = Party.rtt(p.n); N(c, p.team + (p.kb ? (p.kb === 1 ? ',  keys A D W S and SPACE' : `,  arrow keys and ${RETURN}`) : away ? ',  phone asleep or gone' : ms ? `,  delay ${ms} ms` : ''), x + 100, y + 57, 17, { align: 'left', fill: dim }); c.globalAlpha = 1; N(c, '×', x + w - 16, y + 16, 19, { fill: dim }); }
  T(c, plan || 'Scan the code to join. The first one in can start.', 492, 548, 25, { align: 'left', fill: CREAM }); if (plan) N(c, `Start the round with ${RETURN} here, or with the button on any phone.`, 492, 580, 19, { align: 'left', fill: GOLD });
  c.fillStyle = 'rgba(246,236,214,.18)'; c.fillRect(60, 616, 1160, 1); N(c, `1  2  keyboard players      C  ${other}${hard ? `      D  ${hard}` : ''}      N  ${Opt.nice ? 'nice' : 'naughty'}      M  sound ${Opt.mute ? 'off' : 'on'}      F  full screen${R && R.more ? '      A  other address' : ''}      ESC  menu`, 60, 644, 18, { align: 'left' });
  N(c, 'Does the page not open on the phone? The phone and this computer must be in the same Wi-Fi, and not a guest network. Otherwise switch on a hotspot on one phone and connect the computer to it.', 60, 678, 15.5, { align: 'left', fill: dim });
}
