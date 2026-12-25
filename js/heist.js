'use strict';
/* TOY 1 - CHEESE HEIST. A chase round a dolls' house. Mouse steals cheese, cat eats mouse, nobody learns anything. */

const FL = [696, 543, 390, 237];                                   // floor heights, ground floor first
const LAD = [{ x: 330, a: 0 }, { x: 960, a: 0 }, { x: 150, a: 1 }, { x: 660, a: 1 }, { x: 1130, a: 1 }, { x: 420, a: 2 }, { x: 880, a: 2 }];
const HOLES = [{ x: 84, f: 0 }, { x: 1204, f: 2 }];
const RANGE = f => f === 3 ? [175, 1105] : [62, 1218];
const WEAPONS = { axe: { n: 3, name: 'AXES' }, bomb: { n: 2, name: 'BOMBS' }, lights: { n: 2, name: 'DEADLY FAIRY LIGHTS' }, cake: { n: 1, name: 'ONE-TON FRUITCAKE' }, rocket: { n: 1, name: 'ROCKET' }, saw: { n: 1, name: 'CHAINSAW' } };
const TITLES = ['Jingle Bowels', 'O Come All Ye Shredful', 'Hark! The Herald Angels Scream', 'Deck the Halls with Bits of Kitty', 'We Three Kings of Disembowel Are', 'Rudolph the Red-Nosed Remains', 'Away in a Mangler', 'God Rest Ye Messy Gentlecats', 'I Saw Mummy Hissing Santa Claws', 'It Came Upon a Midnight Smear'];
const DEATHWORDS = { split: ['HALF PRICE!', 'SPLITTING HEADACHE!', 'A CAT OF TWO HALVES!'], head: ['HEADS UP!', 'QUIT WHILE YOU\'RE A HEAD!', 'OFF THE TOP, PLEASE!'], burnt: ['KA-BOOM!', 'WELL DONE!', 'CRISPY!'], flat: ['SPLAT!', 'CATPANCAKE!', 'STOLLEN HIS HEIGHT!'], zap: ['BZZZZT!', 'WHAT A SHOCKER!', 'RE-VOLT-ING!'], rocket: ['UP, UP AND A SPRAY!', 'FELIZ NAVI-DEAD!'], shred: ['MINCE PIE!', 'PULLED PORK-ITTY!', 'CATNIPPED!'], eaten: ['GULP!', 'CRUNCH!', 'NOM NOM NOM!'] };

/* The animals people can be at a party (party/src/cast.mjs has the same names). The first mouse and the first cat are the ones from the ordinary game. */
const PALS = {
  grey: MOU, brown: { fur: '#a9764a', dark: '#7a5230', belly: '#f0d9bd', eye: '#ffffff', nose: '#ff5d7a', hat: '#3b6fd8' }, white: { fur: '#fbf7ff', dark: '#d6cde6', belly: '#ffffff', eye: '#ffe9f1', nose: '#ff5d7a', hat: '#a23bd8' }, black: { fur: '#5a5560', dark: '#3a3640', belly: '#a9a3b3', eye: '#ffffff', nose: '#ff5d7a', hat: '#f2c21a' }, sand: { fur: '#f0cd86', dark: '#c79c4e', belly: '#fff3d6', eye: '#ffffff', nose: '#ff5d7a', hat: '#ff8c1a' }, russet: { fur: '#d86f45', dark: '#a24a26', belly: '#ffd9c2', eye: '#ffffff', nose: '#ff5d7a', hat: '#1fc4bb' },
  ginger: CAT, smoke: { fur: '#8f97a8', dark: '#5c6475', belly: '#e6eaf2', eye: '#c8ff9a', nose: '#ff7b9c' }, snow: { fur: '#fff6ee', dark: '#e0c9b6', belly: '#ffffff', eye: '#9fe0ff', nose: '#ff7b9c' }, tux: { fur: '#3a3442', dark: '#221e28', belly: '#ffffff', eye: '#ffe45c', nose: '#ff7b9c' },
};
const foes = a => G.duel ? standing().filter(q => q !== a) : a.kind === 'cat' ? G.mice : G.cats, all = () => [...G.mice, ...G.cats], lively = a => a.state !== 'dead' && a.state !== 'hole', far = (p, q) => Math.abs(p.f - q.f) * 400 + Math.abs(p.x - q.x);
const rival = a => { const l = foes(a); if (l.length === 1) return l[0]; const o = l.filter(lively); return (o.length ? o : l.length ? l : [a]).reduce((p, q) => far(a, q) < far(a, p) ? q : p); };
/* Teams of different sizes, made roughly fair. The same idea as in the 3D game. */
const crowd = (m, k) => ({ need: 6 + Math.round((k > 2 ? 5 : 6) * (m - 1) / k ** .6), ml: k === 1 ? 3 : 3 + Math.round((m - 1) * (k > 2 ? .8 : .4)) + 2 * Math.max(0, k - m), boost: 1 + .1 * Math.max(0, m / k - 1) });
let G = null, sel = 0, screen = 'title', watch = false;
const told = new Set();                                            // sides whose first title card has been read: that one waits for a key, later ones go by themselves
const MODES = [{ k: 'mouse', t: 'BE THE MOUSE', s: 'Steal the cheese. Maim the cat.' }, { k: 'cat', t: 'BE THE CAT', s: 'Eat the mouse. Good luck.' }, { k: 'two', t: 'TWO PLAYERS', s: 'One keyboard. No mercy.' }];

function actor(kind, x, f) { return { kind, x, y: FL[f], f, vx: 0, vy: 0, face: kind === 'mouse' ? 1 : -1, state: 'run', t: 0, ph: 0, inv: 2, item: null, saw: 0, stun: 0, cd: 0, carry: false, m: {}, ash: 0, gone: 0, rot: 0, vy2: 0, how: null, stage: 0, taunt: 0, lad: null, block: 0, ai: { t: 0, think: 0, lazy: 6 } }; }
/* party = { mice: [seat, ...], cats: [seat, ...] }: a person on each seat, an empty side is played by the computer. Without it: one mouse, one cat, as always. */
function newGame(mode, level = 1, lives = 9, party = null) {
  const pm = party ? party.mice.length : 0, pc = party ? party.cats.length : 0, sit = (kind, s, x, f) => Object.assign(actor(kind, x, f), { seat: s, name: s.name, look: s.look, pal: PALS[s.look] }), extra = (kind, look, x, f) => Object.assign(actor(kind, x, f), { look, pal: PALS[look] });
  const mice = pm ? party.mice.map((s, i) => sit('mouse', s, 150 + i * 58, 0)) : [actor('mouse', 150, 0)], cats = pc ? party.cats.map((s, i) => sit('cat', s, 1000 - i * 140, 1 + i % 2)) : [actor('cat', 1000, 1)]; if (!pm && pc > 1) mice.push(extra('mouse', 'brown', 240, 0)); if (!pc) for (let i = 1; i < Math.min(3, Math.ceil((pm + 1) / 2)); i++) cats.push(extra('cat', ['smoke', 'tux'][i - 1], i % 2 ? 500 : 1050, i % 2 ? 2 : 3));
  FX.reset(); FX.floorAt = (x, y) => { for (let i = 3; i >= 0; i--) if (y <= FL[i] + 3) return FL[i]; return FL[0]; };
  G = { mode, level, need: mode === 'mouse' ? Math.min(9, 4 + level) + 2 * Math.max(0, pm - 1) : 6, got: 0, mice, cats, get mouse() { return this.mice[0]; }, get cat() { return this.cats[0]; }, party, ml: 3 + (mode === 'mouse' ? Math.max(0, pm - 1) : mode === 'cat' ? 2 * Math.max(0, pc - 1) : 0), cl: lives, cheese: [], gifts: [], shots: [], traps: [], ghosts: [], giftT: 1, t: 0, over: null, intro: 2.6, bag: [], title: TITLES[(level - 1 + (Math.random() * TITLES.length | 0)) % TITLES.length], kills: {} };
  G.wait = !party && !watch && mode !== 'two' && level === 1 && !told.has(mode); if (pm && pc) Object.assign(G, crowd(pm, pc)); G.ml0 = G.ml; for (let i = 0; i < 2 + mice.length; i++) spawnCheese(); for (let i = 0; i < 3; i++) spawnGift(); screen = 'play'; Music.name = null; Music.play('jingle', 1);
}
function freeSpot(minF = 0) {
  for (let i = 0; i < 60; i++) { const f = minF + (Math.random() * (4 - minF) | 0), [a, b] = RANGE(f), x = rnd(a + 40, b - 40); const near = [...G.cheese, ...G.gifts, ...G.mice, ...G.cats, ...HOLES]; if (near.every(o => o.f !== f || Math.abs(o.x - x) > 120) && LAD.every(l => (l.a !== f && l.a + 1 !== f) || Math.abs(l.x - x) > 42)) return { x, f }; }
  return { x: 640, f: 3 };
}
function spawnCheese() { G.cheese.push({ ...freeSpot(1), t: rnd(6) }); }
function spawnGift() { G.gifts.push({ ...freeSpot(0), t: 0, col: pick(['#d81e2c', '#1f9d4d', '#3b6fd8', '#8e3bd8']) }); }

/* ---------- moving about ---------- */
function speedOf(a) {
  if (a.kind === 'mouse') return (a.carry ? 238 : 272) * (a.saw > 0 ? 1.2 : 1) * (G.mode === 'cat' ? .8 + G.level * .025 : 1);
  const human = G.mode !== 'mouse'; return human ? 262 * (G.boost || 1) : 168 + 8 * (G.mice.length - 1) + G.level * 13 + G.got * 7 + (a.saw > 0 ? 50 : 0);
}
function stepActor(a, ct, dt) {
  a.t += dt; a.inv = Math.max(0, a.inv - dt); a.cd = Math.max(0, a.cd - dt);
  if (a.state === 'dead') return stepDead(a, dt);
  if (a.saw > 0) { a.saw -= dt; if ((a.sawS = (a.sawS || 0) - dt) < 0) { a.sawS = .08; Sfx.chain(); } }
  if (a.state === 'stun') { a.stun -= dt; if (a.stun <= 0) { a.state = 'run'; a.m = {}; a.inv = Math.max(a.inv, 1); } return; }
  if (a.state === 'hole') { a.hole -= dt; if (a.hole <= 0) { a.state = 'run'; a.inv = 1.2; } return; }
  if (a.state === 'eat') { a.eat -= dt; if (a.eat <= 0) { a.state = 'run'; } return; }
  const sp = speedOf(a), [lo, hi] = RANGE(a.f);
  if (a.state === 'windup') { a.vx = 0; a.wind -= dt; if (a.wind <= 0) { a.state = 'pounce'; a.pt = .34; a.vx = a.face * 640; Sfx.whoosh(); Sfx.meow(); } return; }
  if (a.state === 'pounce' || a.state === 'skid') {
    a.pt -= dt; if (a.state === 'skid') a.vx *= .9; a.x = clamp(a.x + a.vx * dt, lo, hi); a.y = FL[a.f] - (a.state === 'pounce' ? Math.sin((1 - a.pt / .34) * Math.PI) * 22 : 0);
    if (a.pt <= 0) { if (a.state === 'pounce') { a.state = 'skid'; a.pt = G.mode === 'mouse' ? .5 : .26; } else { a.state = 'run'; a.y = FL[a.f]; } } return;
  }
  if (a.state === 'climb') {
    const l = a.lad; a.x += (l.x - a.x) * .35; a.vx = 0; const v = ct.y || 0; a.y += v * sp * .82 * dt; if (v) a.ph += dt * 13;
    if (a.y <= FL[l.a + 1]) { a.y = FL[l.a + 1]; a.f = l.a + 1; a.state = 'run'; a.block = -1; } else if (a.y >= FL[l.a]) { a.y = FL[l.a]; a.f = l.a; a.state = 'run'; a.block = 1; } return;
  }
  if (!ct.y) a.block = 0;
  if (ct.y && a.block !== ct.y) { const l = LAD.find(l => Math.abs(a.x - l.x) < 32 && ((ct.y < 0 && l.a === a.f) || (ct.y > 0 && l.a + 1 === a.f && a.state === 'run'))); if (l) { a.state = 'climb'; a.lad = l; a.vy = 0; return; } }
  if (ct.hop && a.state === 'run') { a.state = 'air'; a.vy = a.kind === 'mouse' ? -545 : -470; Sfx.hop(); }
  if (a.state === 'air') { a.vy += 1500 * dt; a.y += a.vy * dt; if (a.y >= FL[a.f]) { a.y = FL[a.f]; a.state = 'run'; } }
  a.vx += clamp((ct.x || 0) * sp - a.vx, -2600 * dt, 2600 * dt); a.x += a.vx * dt; if (a.x < lo || a.x > hi) { a.x = clamp(a.x, lo, hi); a.vx = 0; }
  if (ct.x) a.face = Math.sign(ct.x); a.ph += Math.abs(a.vx) * dt * (a.kind === 'mouse' ? .085 : .06);
  if (ct.act && a.cd <= 0) act(a);
}
function act(a) {
  const e = rival(a), it = a.item;
  if (!it) {
    if (a.kind === 'cat') { if (a.state === 'run') { a.state = 'windup'; a.wind = G.mode === 'mouse' ? .4 : .1; a.cd = 1; if (G.mode === 'mouse') Sfx.hiss(); } }
    else { a.cd = .7; a.taunt = .7; Sfx.raspberry(); FX.word(pick(['THBBBPT!', 'NYAH NYAH!', 'PRRRRT!']), a.x, a.y - 80, { size: 30 }); for (const q of foes(a)) if (q.f === a.f && q.state === 'run') q.rage = 1; } return;
  }
  a.cd = .3; const y = a.y - (a.kind === 'cat' ? 62 : 32), f = a.f;
  if (it.type === 'axe') { G.shots.push({ k: 'axe', x: a.x + a.face * 22, y, vx: a.face * 780, f, by: a, rot: 0 }); Sfx.whoosh(); }
  else if (it.type === 'bomb') { G.shots.push({ k: 'bomb', x: a.x + a.face * 20, y, vx: a.face * 330 + a.vx * .4, vy: -330, f, by: a, fuse: 1.15, rot: 0 }); Sfx.hop(); }
  else if (it.type === 'lights') { G.traps.push({ x: a.x, f, by: a, t: 0 }); Sfx.bell(); }
  else if (it.type === 'cake') { G.shots.push({ k: 'cake', tx: e.x, x: e.x, y: -60, t: 0, by: a, e }); Sfx.whistle(1); FX.word('LOOK UP...', e.x, e.y - 130, { size: 28 }); }
  else if (it.type === 'rocket') { G.shots.push({ k: 'rocket', x: a.x + a.face * 30, y: y - (a.kind === 'mouse' ? 14 : 0), vx: a.face * 640, f, by: a, t: 0 }); Sfx.fire(); Sfx.whistle(.6); }
  else if (it.type === 'saw') { a.saw = 5.5; FX.word('VRRRRRM!', a.x, a.y - 90); Sfx.laugh(); }
  if (--it.n <= 0) a.item = null;
}

/* ---------- maiming ---------- */
function drop(a) { if (a.carry) { a.carry = false; G.cheese.push({ x: a.x, f: a.f, t: 0 }); } }
function maim(v, how, by) {
  if (v.state === 'dead' || v.inv > 0 || v.state === 'hole' || G.over) return false;
  const isCat = v.kind === 'cat'; drop(v); if (v.state === 'climb') v.f = Math.abs(v.y - FL[v.lad.a]) < 76 ? v.lad.a : v.lad.a + 1;
  Object.assign(v, { state: 'dead', how, t: 0, m: {}, item: null, saw: 0, vx: 0, stage: 0, sawS: 0 }); if (how !== 'rocket') v.y = FL[v.f];
  if (G.duel) { v.lost = 1; const l = standing(); if (l.length === 1) l[0].inv = 1e9; } else isCat ? G.cl-- : G.ml--; v.nDead = (v.nDead || 0) + 1; if (by && by !== v) by.nKill = (by.nKill || 0) + 1; const data = v.pal ? { pal: v.pal } : undefined; const key = v.kind + ':' + how; G.kills[key] = (G.kills[key] || 0) + 1;
  FX.word(pick(DEATHWORDS[how]), v.x, v.y - (isCat ? 155 : 100), { size: 46, life: 1.6 });
  const s = isCat ? 1 : .55, cy = v.y - 60 * s;
  if (how === 'split') { Sfx.chop(); Stage.hit(8, .1, 0); }
  if (how === 'head') { Sfx.chop(); Sfx.yowl(); Stage.hit(12, .09); FX.gib(isCat ? 'catHead' : 'mouseHead', v.x, v.y - 95 * s, { vx: (by ? by.face : 1) * 150, vy: -560, vr: 9, life: 7, s: .9, data }); FX.blood(v.x, v.y - 80 * s, 40, { dir: -Math.PI / 2, v: 520 }); }
  if (how === 'burnt') { v.m.burnt = 1; Sfx.yowl(); FX.gibs(v.kind, v.x, cy, 5, { data }); FX.blood(v.x, cy, 26); }
  if (how === 'flat') { v.m.flat = 1; v.m.wob = 1.6; Sfx.thud(); Sfx.splat(.05); Sfx.boing(); Stage.hit(24, .1); FX.blood(v.x - 20, v.y - 8, 26, { dir: Math.PI, spread: .5, v: 560, lift: 60 }); FX.blood(v.x + 20, v.y - 8, 26, { dir: 0, spread: .5, v: 560, lift: 60 }); FX.gib('eye', v.x, v.y - 20); FX.puff(v.x, v.y, 12, { col: '#fff' }); }
  if (how === 'zap') { v.m.xray = 1; Sfx.zap(); Sfx.yowl(); Stage.hit(6, .05, 0); }
  if (how === 'rocket') { Sfx.yowl(); Stage.hit(8, .05, 0); }
  if (how === 'shred') { Sfx.yowl(); Sfx.splat(); Sfx.splat(.15); Stage.hit(16, .08); FX.gibs(v.kind, v.x, cy, 16, { data }); FX.blood(v.x, cy, 80, { v: 620, lift: 150 }); FX.wall(v.x, cy - 20, 80); FX.gib('hat', v.x, cy - 40); }
  if (how === 'eaten') { Sfx.eek(); Object.assign(by, { state: 'eat', eat: 2.1, vx: 0, y: FL[by.f], burp: 0 }); Stage.hit(10, .1); FX.blood(by.x + by.face * 24, by.y - 88, 24); setTimeout(Sfx.crunch, 150); }
  if (isCat) setTimeout(Sfx.laugh, 900); return true;
}
function stepDead(v, dt) {
  if (v.out) return; const isCat = v.kind === 'cat', s = isCat ? 1 : .55, t = v.t; let end = 2.3;
  const once = (n, at, fn) => { if (v.stage < n && t >= at) { v.stage = n; fn(); } };
  if (v.how === 'split') { v.m.split = t < .75 ? .001 : easeOut(clamp((t - .75) / .5, 0, 1)); once(1, .75, () => { Sfx.splat(); Sfx.yowl(); FX.blood(v.x, v.y - 70 * s, 60, { dir: -Math.PI / 2, spread: .7, v: 620 }); FX.gibs(v.kind, v.x, v.y - 50 * s, 5); }); if (t > .75 && t < 1.7) FX.blood(v.x + rnd(-14, 14) * s, v.y - rnd(30, 110) * s, 3, { dir: -Math.PI / 2, spread: .8, v: 380, s: isCat ? 1 : .7 }); }
  else if (v.how === 'head') { v.m.headless = 1; if (t < 1.7) { v.x = clamp(v.x + Math.sin(t * 6) * 170 * dt * 1.6, ...RANGE(v.f)); v.face = Math.cos(t * 6) > 0 ? 1 : -1; v.ph += dt * 16; if (Math.random() < .8) FX.blood(v.x, v.y - 84 * s, 2, { dir: -Math.PI / 2, spread: .4, v: 430 }); } else v.rot = -easeOut(clamp((t - 1.7) / .3, 0, 1)) * 1.5; once(1, 2, () => Sfx.thud()); end = 2.7; }
  else if (v.how === 'burnt') { if (Math.random() < .3) FX.puff(v.x, v.y - 100 * s, 1, { v: 20, up: 60, r: 12 }); once(1, 1.4, () => { v.ash = 1; Sfx.bones(); FX.puff(v.x, v.y - 30, 12, { r: 16 }); }); end = 2.6; }
  else if (v.how === 'flat') v.m.wob = Math.max(0, 1.6 - t * 1.4);
  else if (v.how === 'zap') { if (t < 1.1) FX.spark(v.x + rnd(-30, 30), v.y - rnd(10, 110) * s, 2, '#fff48a'); once(1, 1.1, () => { v.gone = 1; Sfx.bones(); for (let i = 0; i < 9; i++) FX.gib('bone', v.x, v.y - rnd(20, 100) * s, { vx: rnd(-130, 130), vy: rnd(-250, 0), s, drip: false }); FX.gib('skull', v.x, v.y - 95 * s, { vx: 20, vy: -180, s, drip: false }); FX.gib('hat', v.x, v.y - 130 * s, { vx: 0, vy: -90, s, vr: 0, drip: false }); FX.puff(v.x, v.y - 50, 10); }); }
  else if (v.how === 'rocket') { if (!v.gone) { v.rot = -Math.PI / 2 * .0; v.vy2 = (v.vy2 || 200) + 1500 * dt; if (t > .35) v.y -= v.vy2 * dt; v.x += Math.sin(t * 20) * 3; FX.puff(v.x, v.y + 14, 2, { col: '#ffb347', v: 40, r: 14 }); if (v.y < 90) { v.gone = 1; v.t = Math.max(1, t); FX.boom(v.x, 70, 190, { shake: 26 }); for (let i = 0; i < 4; i++) FX.spark(v.x + rnd(-90, 90), 60 + rnd(-20, 50), 26, BULBS[i], 520); FX.floorAt = () => FL[pick([0, 1, 2, 3])]; FX.gibs(v.kind, v.x, 60, 16); FX.blood(v.x, 60, 70, { v: 700 }); FX.gib('hat', v.x, 60); FX.floorAt = floorBelow; FX.word('MERRY CATMAS!', v.x, 120, { size: 54, life: 1.8 }); } } end = 2.9; }
  if (t < end) return;
  if (v.how !== 'eaten') G.ghosts.push({ x: v.x, y: Math.max(v.y, 180) - 10, t: 0, kind: v.kind, left: Math.max(0, isCat ? G.cl : G.ml), duel: v.lost ? standing().length : 0 });
  if (v.lost) { v.gone = v.out = 1; v.t = 0; v.how = 'gone'; if (G.duel && standing().length < 2 && !G[G.duel.team].some(q => q.lost && !q.out)) finish(G.duel.why, standing()[0]); return; }
  if ((isCat ? G.cl : G.ml) <= 0) { v.gone = v.out = 1; v.t = 0; v.how = 'gone'; if ((isCat ? G.cats : G.mice).every(q => q.out)) win(isCat ? 'lives' : 'cat'); return; }
  const o = rival(v); let spot = { x: 640, f: 0 }, best = -1;
  if (isCat) for (const f of [0, 1, 2, 3]) for (const x of [250, 640, 1030]) { const d = Math.abs(f - o.f) * 400 + Math.abs(x - o.x) + rnd(150); if (d > best) { best = d; spot = { x, f }; } }
  else for (const h of HOLES) { const d = Math.abs(h.f - o.f) * 400 + Math.abs(h.x - o.x); if (d > best) { best = d; spot = { x: h.x, f: h.f }; } }
  const keep = v.ai; Object.assign(v, actor(v.kind, spot.x, spot.f)); v.ai = keep; v.inv = isCat ? 1 : 2.2; FX.puff(v.x, v.y - 40, 16, { col: '#fff' }); Sfx.bell();
}
const floorBelow = (x, y) => { for (let i = 3; i >= 0; i--) if (y <= FL[i] + 3) return FL[i]; return FL[0]; };
/* The party's last act. One side has won: if two or more of it are still there, they go after each other until one is left. Everybody has one life now, whatever the team had saved up.
   Mice jump on heads, cats jump on heads or pounce, and all weapons work on everybody. After 35 seconds fruitcakes rain, so it always ends. */
const standing = () => G[G.duel ? G.duel.team : 'mice'].filter(q => !q.out && !q.lost);
function win(why) {
  if (G.over || G.duel) return; const team = why === 'cat' ? 'cats' : 'mice', T = G[team]; if (!G.party || !T[0].seat || T.length < 2) return finish(why);
  if ((why === 'cat' ? G.cl : G.ml) <= 0) for (const q of T) if (q.state === 'dead') q.lost = 1; // dying, and no life left to come back with
  const left = T.filter(q => !q.out && !q.lost); if (!left.length) { // the last two of both sides got each other: whoever died last on the winning side is spared
    const q = T.filter(q => !q.out).reduce((p, q) => q.t < p.t ? q : p), keep = q.ai; Object.assign(q, actor(q.kind, q.x, q.f)); q.ai = keep; q.lost = 0; left.push(q); FX.puff(q.x, q.y - 40, 16, { col: '#fff' }); }
  for (const q of foes(T[0])) if (!q.out) { FX.puff(q.x, q.y - 40, 16, { col: '#fff' }); Object.assign(q, { state: 'dead', how: 'gone', gone: 1, out: 1, t: 0, item: null, saw: 0, carry: false }); }
  if (left.length < 2) return finish(why, left[0]);
  G.duel = { team, why, t: 0, cake: 35 }; G.cheese = []; G.shots = []; G.traps = []; G.giftT = 0; for (const q of left) { q.carry = false; q.inv = Math.max(q.inv, 3); q.saw = 0; } Sfx.tada(); Music.play('jingle', 1.35);
}
function stepDuel(dt) {
  const D = G.duel, l = standing(); D.t += dt; if (l.length < 2) return; const ok = a => a.state !== 'dead' && a.state !== 'hole' && a.state !== 'stun';
  if (D.t > D.cake) { const e = pick(l.filter(lively)); D.cake = D.t + Math.max(1, 5 - (D.t - 35) * .08); if (e) { G.shots.push({ k: 'cake', tx: e.x, x: e.x, y: -60, t: 0, by: null, e }); Sfx.whistle(1); FX.word('LOOK UP...', e.x, e.y - 130, { size: 28 }); } }
  for (const a of l) for (const b of l) if (a !== b && ok(a) && ok(b) && b.inv <= 0 && a.f === b.f && Math.abs(a.x - b.x) < 42) {
    const up = b.y - a.y; if (a.saw > 0 && Math.abs(up) < 80) maim(b, 'shred', a); else if (a.state === 'pounce' && Math.abs(up) < 60) maim(b, 'shred', a); else if (a.state === 'air' && a.vy > 0 && up > 14 && up < 75 && b.state !== 'climb' && maim(b, 'flat', a)) a.vy = -430;
  }
}
function finish(why, who) { if (G.over) return; G.over = { why, t: 0, who }; for (const a of all()) a.saw = 0; Music.stop(); const humanWon = G.mode === 'two' || (why !== 'cat') === (G.mode === 'mouse'); G.over.won = humanWon; humanWon ? Sfx.tada() : Sfx.wahwah(); }

function stepShots(dt) {
  for (const s of G.shots) {
    const at = r => foes(s.by).filter(e => Math.abs(e.y - (FL[s.f] ?? 0)) < 70 && Math.abs(e.x - s.x) < r);
    if (s.k === 'axe') { s.x += s.vx * dt; s.rot += dt * 22 * Math.sign(s.vx); if (at(34).some(e => e.y - (e.kind === 'cat' ? 118 : 60) < s.y + 14 && maim(e, Math.random() < .5 ? 'split' : 'head', s.by))) s.dead = 1; else { const [lo, hi] = RANGE(s.f); if (s.x < lo - 26 || s.x > hi + 26) { s.k = 'stuck'; s.t = 0; Sfx.thud(); } } }
    else if (s.k === 'stuck') { s.t += dt; if (s.t > 2.5) s.dead = 1; }
    else if (s.k === 'bomb') { s.vy += 1300 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.rot += s.vx * dt * .02; const fy = FL[s.f] - 17, [lo, hi] = RANGE(s.f); if (s.y > fy) { s.y = fy; s.vy *= -.45; s.vx *= .7; } if (s.x < lo || s.x > hi) s.vx *= -1; s.fuse -= dt; if (s.fuse < .95 && at(26).some(e => e.inv <= 0)) s.fuse = 0; if (s.fuse <= 0) { s.dead = 1; explode(s.x, s.y, s.f, s.by); } }
    else if (s.k === 'cake') { s.t += dt; if (s.t < .55) { s.tx += (s.e.x - s.tx) * .2; s.f = s.e.f; } const u = clamp((s.t - .45) / .55, 0, 1); const was = s.y; s.x = s.tx; s.y = lerp(-60, FL[s.f] - 26, u * u); for (const y of [70, ...FL.slice(s.f + 1)]) if (was + 26 < y && s.y + 26 >= y) { FX.puff(s.x - 34, y, 5, { col: '#d9c7a3', v: 170, r: 14 }); FX.puff(s.x + 34, y, 5, { col: '#8a5a34', v: 170, r: 14 }); Sfx.thud(); Stage.shake = Math.max(Stage.shake, 5); } // through the roof and every ceiling on its way
      if (u >= 1 && !s.land) { s.land = 1; s.t = 0; s.k = 'cakeDown'; Stage.hit(20, .03, 0); if (Math.abs(s.e.x - s.x) < 66 && Math.abs(s.e.y - FL[s.f]) < 90 && maim(s.e, 'flat', s.by)); else { Sfx.thud(); FX.word('MISSED!', s.x, s.y - 60, { size: 34 }); } } }
    else if (s.k === 'cakeDown') { s.t += dt; if (s.t > .9) { s.dead = 1; FX.puff(s.x, s.y, 14, { col: '#8a4b20' }); } }
    else if (s.k === 'rocket') { s.x += s.vx * dt; s.t += dt; FX.puff(s.x - Math.sign(s.vx) * 36, s.y, 1, { v: 30, r: 10, col: '#ffb347' }); if (at(44).some(e => maim(e, 'rocket', s.by))) s.dead = 1; else { const [lo, hi] = RANGE(s.f); if (s.x < lo - 10 || s.x > hi + 10) { s.dead = 1; explode(s.x, s.y, s.f, s.by); } } }
  }
  G.shots = G.shots.filter(s => !s.dead);
  for (const tr of G.traps) { tr.t += dt; if (tr.t > .3 && foes(tr.by).some(e => e.f === tr.f && Math.abs(e.x - tr.x) < 24 && FL[tr.f] - e.y < 14 && e.state !== 'climb' && maim(e, 'zap', tr.by))) tr.dead = 1; } G.traps = G.traps.filter(t => !t.dead);
}
function explode(x, y, f, by) {
  FX.boom(x, y - 14, 140); FX.wall(x, y - 60, 34); for (const a of [...G.cats, ...G.mice]) {
    if (Math.abs(a.y - FL[f]) > 80 || Math.abs(a.x - x) > 125 || a.state === 'dead') continue;
    if (G.duel ? a === by : a.kind === by.kind) { if (a.inv > 0 || a.state === 'hole') continue; if (a === by && a.kind === 'cat' && G.mode === 'mouse') maim(a, 'burnt', null); else { drop(a); a.state = 'stun'; a.stun = 1.4; a.y = FL[a.f]; a.m = { burnt: 1 }; FX.word('OOPS!', a.x, a.y - 100, { size: 36 }); a.kind === 'mouse' ? Sfx.eek() : Sfx.yowl(); } } else maim(a, 'burnt', by);
  }
}

/* ---------- brains ---------- */
function route(from, to, danger) {
  // shortest way through the ladders; returns the first thing to do
  const nodes = [{ f: from.f, x: from.x }, { f: to.f, x: to.x }]; LAD.forEach((l, i) => nodes.push({ f: l.a, x: l.x, l, i, up: 1 }, { f: l.a + 1, x: l.x, l, i, up: 0 }));
  const n = nodes.length, D = Array(n).fill(1e9), P = Array(n).fill(-1), S = Array(n).fill(0); D[0] = 0;
  for (; ;) {
    let u = -1; for (let i = 0; i < n; i++) if (!S[i] && (u < 0 || D[i] < D[u])) u = i; if (u < 0 || D[u] >= 1e9) break; S[u] = 1; if (u === 1) break; const A = nodes[u];
    for (let v = 1; v < n; v++) { if (S[v]) continue; const B = nodes[v]; let w = 1e9; if (A.f === B.f) { w = Math.abs(A.x - B.x) + 1; if (danger && danger.f === A.f && danger.state !== 'dead') { const lo = Math.min(A.x, B.x) - 90, hi = Math.max(A.x, B.x) + 90; if (danger.x > lo && danger.x < hi) w += 900; } } else if (A.l && A.l === B.l) w = 190; if (D[u] + w < D[v]) { D[v] = D[u] + w; P[v] = u; } }
  }
  let v = 1; while (P[v] > 0) v = P[v]; const N = nodes[v]; if (v === 1 || P[v] < 0) return { cost: D[1], x: to.x };
  if (Math.abs(N.x - from.x) < 14) return { cost: D[1], x: N.x, y: N.up ? -1 : 1 }; return { cost: D[1], x: N.x };
}
const go = (a, x) => Math.abs(x - a.x) < 8 ? 0 : Math.sign(x - a.x);
function follow(a, to, danger) { if (a.state === 'climb') return { x: 0, y: a.ai.dir || -1 }; const r = route(a, to, danger); if (r.y) { a.ai.dir = r.y; return { x: go(a, r.x), y: r.y }; } return { x: go(a, r.x) }; }
function aiCat(a, dt) {
  const b = a.ai, prey = G.duel ? foes(a) : G.mice, open = prey.length > 1 ? prey.filter(q => lively(q) && q.inv <= .3) : [], m = open.length ? open.reduce((p, q) => route(a, q).cost < route(a, p).cost ? q : p) : prey[0] || a; b.t += dt; if (b.lick > 0) { b.lick -= dt; return {}; }
  if ((b.lazy -= dt) < 0 && a.state === 'run' && a.saw <= 0) { b.lazy = rnd(7, 12); if (!(m.f === a.f && Math.abs(m.x - a.x) < 220)) { b.lick = 1.3; FX.word(pick(['lick lick', 'ooh, a bauble', 'yawn']), a.x, a.y - 140, { size: 24, col: '#fff' }); return {}; } }
  const gone = m.state === 'dead' || m.state === 'hole' || m.inv > .3; if (gone) { if (!b.wander || (b.wt -= dt) < 0) { b.wander = pick(G.duel ? G.gifts : G.cheese) || { x: 640, f: 1 }; b.wt = 3; } return follow(a, b.wander); } b.wander = null;
  const near = m.f === a.f && m.state !== 'climb', dx = m.x - a.x, ct = follow(a, m.state === 'climb' ? { x: m.lad.x, f: m.y < (FL[m.lad.a] + FL[m.lad.a + 1]) / 2 ? m.lad.a + 1 : m.lad.a } : m);
  if (a.state === 'climb' && Math.random() < .004) b.dir *= -1;
  if (near && Math.sign(dx) === a.face && a.state === 'run') {
    if (!a.item && Math.abs(dx) < 185 && Math.abs(dx) > 50 && Math.random() < .06) ct.act = true;
    if (a.item && Math.random() < .03) { if (a.item.type === 'bomb' && Math.random() < .55) { a.item = null; FX.word('WRONG END!', a.x, a.y - 150, { size: 30 }); explode(a.x, a.y - 60, a.f, a); return {}; } ct.act = true; }
  } else if (a.item && Math.random() < .004) ct.act = true;
  return ct;
}
function aiMouse(a, dt) {
  const k = rival(a), b = a.ai, dx = k.x - a.x, ad = Math.abs(dx), foe = k.state !== 'dead' && k.f === a.f && k.state !== 'climb'; b.hopc = (b.hopc || 0) - dt; b.r = (b.r || 0) - dt;
  if (a.saw > 0 && k.state !== 'dead' && k.inv <= 0) return follow(a, k);
  if (a.state === 'climb') { if (k.state === 'climb' && k.lad === a.lad) b.dir = Math.sign(a.y - k.y) || 1; return { x: 0, y: b.dir || -1 }; }
  if (foe && a.item && ad < 420 && ad > 60 && b.r < 0) { const it = a.item.type; b.r = rnd(.25, .8); if (it === 'lights') { if (ad < 300) return { act: true }; } else if (it === 'cake' || it === 'saw') return { act: true }; else if (a.face === Math.sign(dx)) return { act: true }; else { b.turn = .1; } }
  if (b.turn > 0) { b.turn -= dt; b.r = 0; return { x: Math.sign(dx) }; }
  if (a.item && a.item.type === 'cake' && k.state !== 'dead' && k.inv <= 0 && b.r < 0) { b.r = 1; return { act: true }; }
  let goal = null, best = 1e9; const cand = G.duel ? (a.item || !G.gifts.length ? [k] : [k, ...G.gifts]) : a.carry ? HOLES : [...G.cheese, ...(a.item ? [] : G.gifts)];
  for (const c of cand) { const q = route(a, c, k).cost + (!a.carry && G.mice.some(o => o !== a && o.ai.goal === c) ? 500 : 0); if (q < best) { best = q; goal = c; } }
  b.goal = goal; const ct = goal ? follow(a, goal, k) : { x: 0 };
  if (foe && ad < 150 && b.hopc < 0 && (k.state === 'pounce' || (ad < 105 && Math.sign(ct.x || 0) === Math.sign(dx))) && Math.random() < .5) { b.hopc = .7; ct.hop = true; ct.x = Math.sign(dx); }
  if (!G.duel && foe && ad < 200 && k.state !== 'skid' && a.state === 'run' && Math.sign(ct.x || 0) === Math.sign(dx) && !ct.hop && !ct.y) { const [lo, hi] = RANGE(a.f), away = -Math.sign(dx); if ((away < 0 ? a.x - lo : hi - a.x) > 60) ct.x = away; }
  return ct;
}
const human = (l, r, u, d, act) => { const k = Input; return { x: (k.key(...r) ? 1 : 0) - (k.key(...l) ? 1 : 0), y: (k.key(...d) ? 1 : 0) - (k.key(...u) ? 1 : 0), hop: k.pressed(...u), act: k.pressed(...act) }; };
const wasd = act => human(['KeyA'], ['KeyD'], ['KeyW'], ['KeyS'], act), arrows = act => human(['ArrowLeft'], ['ArrowRight'], ['ArrowUp'], ['ArrowDown'], act);
const solo = () => human(['KeyA', 'ArrowLeft'], ['KeyD', 'ArrowRight'], ['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown'], ['Space', 'Enter']);

/* ---------- one tick ---------- */
function update(dt) {
  if (screen === 'lobby') return lobbyKeys(); if (screen === 'title') {
    if (Input.pressed('ArrowLeft', 'KeyA')) { sel = (sel + 2) % 3; Sfx.click(); } if (Input.pressed('ArrowRight', 'KeyD')) { sel = (sel + 1) % 3; Sfx.click(); }
    for (let i = 0; i < 3; i++) if (Math.abs(Input.mx - (240 + i * 400)) < 180 && Math.abs(Input.my - 355) < 140) { if (Input.click) { newGame(MODES[i].k); return; } }
    if (Input.pressed('Space', 'Enter')) newGame(MODES[sel].k); for (const i of [0, 1, 2]) if (Input.pressed('Digit' + (i + 1))) newGame(MODES[i].k); if (Input.pressed('Escape')) goTo('index.html'); return;
  }
  const g = G; g.t += dt;
  if (g.intro > 0) { g.intro = Math.max(g.intro - dt, g.wait ? 1 : 0); if (Input.any && g.intro < 2.1) { g.intro = 0; told.add(g.mode); } return; }
  if (g.over) { g.over.t += dt; if (g.over.t > 1.6 && Input.pressed('Space', 'Enter')) { proceed(); return; } if (g.over.t > 1.6 && Input.pressed('KeyC', 'KeyQ')) { g.party ? lobby() : screen = 'title'; return; } }
  const think = a => a.kind === 'cat' ? aiCat(a, dt) : aiMouse(a, dt), wants = a => watch ? think(a) : g.party ? (a.seat && seated(a)) || think(a) : g.mode === 'two' ? (a.kind === 'mouse' ? wasd(['Space']) : arrows(['Enter', 'Slash', 'ShiftRight'])) : (a.kind === 'mouse') === (g.mode === 'mouse') ? solo() : think(a);
  const cmds = all().map(a => g.over || a.out ? {} : wants(a)); all().forEach((a, i) => stepActor(a, cmds[i], dt)); if (G !== g) return; stepShots(dt);
  if (g.duel && !g.over) stepDuel(dt);
  for (const m of g.mice) if (m.taunt > 0) m.taunt -= dt;
  for (const c of g.cheese) c.t += dt; for (const p of g.gifts) p.t += dt;
  const alive = a => a.state !== 'dead' && a.state !== 'hole' && a.state !== 'stun', on = (a, o, r) => a.f === o.f && Math.abs(a.x - o.x) < r && a.state !== 'climb';
  if (!g.over) {
    for (const M of g.mice) if (alive(M)) {
      if (!M.carry) { const i = g.cheese.findIndex(c => on(M, c, 34) && c.t > .4); if (i >= 0) { g.cheese.splice(i, 1); M.carry = true; Sfx.squeak(); FX.word('CHEESE!', M.x, M.y - 90, { size: 32, col: '#ffd23f' }); } }
      else if (M.state !== 'air') { const h = HOLES.find(h => on(M, h, 26)); if (h) { M.carry = false; g.got++; M.nHome = (M.nHome || 0) + 1; M.state = 'hole'; M.hole = .8; M.x = h.x; M.vx = 0; Sfx.ding(); Sfx.laugh(); FX.word(`${g.got} OF ${g.need}!`, h.x, FL[h.f] - 110, { size: 40, col: '#ffd23f' }); if (g.got >= g.need) win('cheese'); else { spawnCheese(); Music.play('jingle', 1 + g.got * .05); } } }
    }
    for (const a of all()) if (alive(a) && a.state !== 'eat') { const i = g.gifts.findIndex(p => on(a, p, 34) && p.t > .5); if (i >= 0 && !a.item && a.saw <= 0) { const p = g.gifts.splice(i, 1)[0]; if (a.kind === 'cat' && g.mode === 'mouse' && Math.random() < .5) { a.state = 'stun'; a.stun = 1.3; FX.word('EMPTY!', a.x, a.y - 145, { size: 30 }); Sfx.boing(); } else { if (!g.bag.length) g.bag = shuffle([...Object.keys(WEAPONS), 'axe', 'bomb', 'axe']); let ty = g.bag.pop(); if (a.kind === 'cat' && g.mode === 'mouse' && ty !== 'bomb') ty = pick(['axe', 'bomb', 'bomb']); a.item = { type: ty, n: WEAPONS[ty].n }; FX.word(WEAPONS[ty].name + '!', a.x, a.y - (a.kind === 'cat' ? 150 : 95), { size: 32 }); Sfx.bell(); } FX.spark(p.x, FL[p.f] - 24, 16); } }
    if ((g.giftT -= dt) < 0) { g.giftT = g.duel ? 1.6 : 3.5; if (g.gifts.length < 2 + all().length) spawnGift(); }
    for (const C of g.cats) for (const M of g.mice) if (alive(M) && alive(C) && C.state !== 'eat' && Math.abs(M.x - C.x) < 40 && C.inv <= 0) {
      const up = C.y - M.y;
      if (M.saw > 0 && Math.abs(up) < 80) maim(C, 'shred', M); else if (C.saw > 0 && Math.abs(up) < 80) maim(M, 'shred', C);
      else if (up > -40 && up < 60 && M.inv <= 0) { C.face = Math.sign(M.x - C.x) || C.face; maim(M, 'eaten', C); }
    }
  }
  for (const C of g.cats) if (C.state === 'eat') { if (!C.burp && C.eat < .75) { C.burp = 1; Sfx.burp(); FX.word('BUUURP!', C.x + C.face * 50, C.y - 130, { size: 40 }); for (let i = 0; i < 6; i++) FX.gib(Opt.nice ? 'candy' : pick(['bone', 'bone', 'eye', 'ribs']), C.x + C.face * 30, C.y - 90, { vx: C.face * rnd(100, 380), vy: rnd(-300, -80), s: .6 }); FX.gib('hat', C.x + C.face * 30, C.y - 90, { vx: C.face * 220, vy: -300, s: .6 }); } else if (!C.burp && Math.random() < .25) FX.blood(C.x + C.face * 30, C.y - 86, 3, { v: 220 }); }
  for (const q of g.ghosts) { q.t += dt; q.y -= 75 * dt; } g.ghosts = g.ghosts.filter(q => q.y > -140);
}

/* ---------- painting ---------- */
const bg = offscreen(c => {
  const sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#0d1440'); sky.addColorStop(1, '#2b3a7a'); c.fillStyle = sky; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) c.fillRect(i * 97 % W, i * 53 % 230, 2, 2); c.fillStyle = '#fff6cf'; c.beginPath(); c.arc(1200, 130, 34, 0, TAU); c.fill();
  poly(c, [[34, 246], [122, 116], [640, 62], [1158, 116], [1246, 246]], '#7a4a33', 5);
  poly(c, [[20, 250], [112, 104], [640, 48], [1168, 104], [1260, 250], [1236, 250], [1150, 126], [640, 74], [130, 126], [44, 250]], '#fff', 5);   // snowy roof
  const wall = (f, col, pat) => { const y = FL[f], h = 153; c.fillStyle = col; c.fillRect(40, y - h, 1200, h); c.save(); c.beginPath(); c.rect(40, y - h, 1200, h); c.clip(); c.globalAlpha = .5; pat(y - h, h); c.restore(); };
  wall(2, '#6a5aa8', (y, h) => { c.fillStyle = '#8b7bd0'; for (let x = 60; x < 1230; x += 46) for (let q = 24; q < h; q += 46) { c.beginPath(); c.arc(x + (q % 92 > 40 ? 23 : 0), y + q, 4, 0, TAU); c.fill(); } });
  wall(1, '#8c3b46', (y, h) => { c.fillStyle = '#a9505c'; for (let x = 50; x < 1240; x += 44) c.fillRect(x, y, 20, h); });
  wall(0, '#4d8a7c', (y, h) => { c.strokeStyle = '#6eab9b'; c.lineWidth = 2; for (let x = 40; x < 1240; x += 38) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.stroke(); } for (let q = 0; q < h; q += 38) { c.beginPath(); c.moveTo(40, y + q); c.lineTo(1240, y + q); c.stroke(); } });
  c.fillStyle = '#5b3524'; for (let x = 180; x < 1130; x += 90) { c.globalAlpha = .45; { const y0 = 80 + Math.abs(x - 640) * .1; c.fillRect(x, y0, 7, 236 - y0); } } c.globalAlpha = 1;
  const win = (x, y, w, h) => { box(c, x, y, w, h, 6, '#1c2a63', 5); c.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(x + 8 + i * 29 % (w - 16), y + 8 + i * 37 % (h - 16), 2, 0, TAU); c.fill(); } c.strokeStyle = '#fff3d6'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + w / 2, y); c.lineTo(x + w / 2, y + h); c.moveTo(x, y + h / 2); c.lineTo(x + w, y + h / 2); c.stroke(); box(c, x - 7, y + h - 3, w + 14, 10, 4, '#fff', 4); };
  // attic
  let y = FL[3]; box(c, 215, y - 46, 70, 46, 4, '#a9713c'); c.fillStyle = '#7d5128'; c.fillRect(215, y - 32, 70, 6); box(c, 235, y - 76, 46, 30, 4, '#c08a52'); txt(c, 'ODD LEGS', 258, y - 61, 9, { lw: 0, fill: INK }); box(c, 980, y - 52, 84, 52, 6, '#6b4a9c'); box(c, 976, y - 62, 92, 16, 7, '#8462b8'); blob(c, 1022, y - 34, 7, 8, '#ffd23f', 3); win(612, 108, 56, 56);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(146, 122 + i * 13); c.quadraticCurveTo(158 + i * 5, 128 + i * 3, 160 + i * 13, 118); c.stroke(); }
  // bedroom and bathroom
  y = FL[2]; box(c, 236, y - 96, 14, 96, 4, '#8a5a34'); box(c, 246, y - 44, 170, 32, 6, '#d94f63'); box(c, 246, y - 58, 170, 22, 9, '#fff'); box(c, 256, y - 72, 50, 22, 9, '#dcecff'); box(c, 412, y - 62, 12, 62, 4, '#8a5a34'); win(500, y - 126, 80, 70); box(c, 736, y - 128, 92, 128, 6, '#8a5a34'); c.beginPath(); c.moveTo(782, y - 128); c.lineTo(782, y); c.stroke(); blob(c, 775, y - 62, 4, 4, '#ffd23f', 2); blob(c, 789, y - 62, 4, 4, '#ffd23f', 2);
  c.beginPath(); c.moveTo(955, y - 50); c.lineTo(1085, y - 50); c.quadraticCurveTo(1080, y - 6, 1050, y - 6); c.lineTo(990, y - 6); c.quadraticCurveTo(960, y - 6, 955, y - 50); ink(c, '#fff'); for (const [x, r] of [[975, 12], [995, 16], [1020, 13], [1045, 17], [1066, 11]]) blob(c, x, y - 53, r, r * .8, '#dff4ff', 2.5);
  // living room
  y = FL[1]; box(c, 206, y - 118, 130, 118, 4, '#9c4a32'); c.strokeStyle = '#7a3522'; c.lineWidth = 2; for (let q = 0; q < 7; q++) { c.beginPath(); c.moveTo(208, y - 104 + q * 16); c.lineTo(334, y - 104 + q * 16); c.stroke(); } box(c, 232, y - 78, 78, 78, 8, '#1d1012'); box(c, 196, y - 128, 150, 16, 4, '#e8dcc3'); for (const [x, col] of [[222, '#d81e2c'], [262, '#1f9d4d'], [302, '#3b6fd8']]) { c.beginPath(); c.moveTo(x - 9, y - 110); c.lineTo(x + 9, y - 110); c.lineTo(x + 9, y - 84); c.quadraticCurveTo(x + 24, y - 82, x + 20, y - 72); c.lineTo(x - 5, y - 74); c.closePath(); ink(c, col, 3); box(c, x - 11, y - 115, 22, 9, 4, '#fff', 3); }
  box(c, 740, y - 62, 180, 44, 14, '#3f6fb5'); box(c, 728, y - 44, 30, 40, 10, '#4f83cf'); box(c, 902, y - 44, 30, 40, 10, '#4f83cf'); box(c, 752, y - 32, 156, 24, 8, '#5a90dd'); win(796, y - 134, 70, 58);
  // kitchen
  y = FL[0]; box(c, 1120, y - 134, 78, 134, 8, '#eaf0f5'); c.beginPath(); c.moveTo(1120, y - 88); c.lineTo(1198, y - 88); c.stroke(); box(c, 1130, y - 76, 7, 30, 3, '#9aa7b3', 2.5); box(c, 1130, y - 116, 7, 20, 3, '#9aa7b3', 2.5); txt(c, 'NO MICE', 1164, y - 108, 12, { lw: 0, fill: '#d81e2c', rot: -.1 });
  box(c, 440, y - 58, 210, 12, 4, '#b5713a'); for (const x of [456, 624]) box(c, x, y - 47, 11, 47, 2, '#b5713a'); blob(c, 545, y - 74, 42, 17, '#c9772e'); blob(c, 575, y - 82, 15, 9, '#c9772e', 3, -.6); blob(c, 512, y - 82, 15, 9, '#c9772e', 3, .6); blob(c, 545, y - 59, 60, 5, '#fff', 3); win(700, y - 128, 90, 66);
  for (let f = 0; f < 4; f++) { box(c, 28, FL[f], 1224, 16, 3, '#6b3f26', 4); c.fillStyle = '#8f5a38'; c.fillRect(32, FL[f] + 3, 1216, 4); }
  c.strokeStyle = INK; c.lineWidth = 5; c.strokeRect(38, 240, 1204, 460); c.fillStyle = '#fff'; c.fillRect(0, 712, W, 8);
  for (const l of LAD) { const t = FL[l.a + 1], b = FL[l.a]; c.clearRect; for (let q = b - 14; q > t; q -= 21) { limb(c, l.x - 17, q, l.x, q, l.x + 17, q, 5, '#ffe9c9', 2.5); } for (const d of [-20, 20]) { c.strokeStyle = INK; c.lineWidth = 13; c.beginPath(); c.moveTo(l.x + d, b - 2); c.lineTo(l.x + d, t + 1); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 8; c.stroke(); c.strokeStyle = '#e3202f'; c.lineCap = 'butt'; c.setLineDash([9, 11]); c.stroke(); c.setLineDash([]); c.lineCap = 'round'; } }
  for (const h of HOLES) { const y = FL[h.f]; c.beginPath(); c.moveTo(h.x - 30, y); c.lineTo(h.x - 30, y - 34); c.arc(h.x, y - 34, 30, Math.PI, 0); c.lineTo(h.x + 30, y); c.closePath(); ink(c, '#150b12', 5); c.strokeStyle = '#ffd23f'; c.lineWidth = 3; c.stroke(); txt(c, 'HOME', h.x, y - 80, 18, { fill: '#ffe45c' }); }
});
function drawTree(c, x, y, t) { box(c, x - 9, y - 20, 18, 20, 2, '#6b3f26'); for (const [w, a, b] of [[58, -14, -62], [46, -46, -92], [32, -78, -122]]) poly(c, [[x - w, y + a], [x, y + b], [x + w, y + a]], '#1f7a3f'); garland(c, x - 42, y - 26, x + 42, y - 32, 5, 7, t); garland(c, x - 30, y - 58, x + 30, y - 62, 4, 5, t + 1); garland(c, x - 18, y - 88, x + 18, y - 90, 3, 3, t + 2); drawAt(c, Props.star, x, y - 126, .55, Math.sin(t * 2) * .15); }
/* The fruitcake: it tumbles and stretches as it falls, with streaks behind it, and squashes and wobbles where it lands. */
const HEIGHT = a => a.kind === 'cat' ? 112 : 58, under = a => a.state === 'dead' || a.inv > 0 ? null : G.shots.find(s => s.k === 'cake' && s.f === a.f && s.e === a && Math.abs(a.x - s.x) < 66 && s.y + 28 > a.y - HEIGHT(a));
function drawCake(c, s) {
  c.save(); if (s.k === 'cake') { const v = clamp((s.t - .45) / .55, 0, 1); if (v > .1) { c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); for (const [dx, l] of [[-34, 60], [-12, 95], [12, 80], [34, 55]]) { c.moveTo(s.x + dx, s.y - 46); c.lineTo(s.x + dx, s.y - 46 - l * v); } c.stroke(); } c.translate(s.x, s.y); c.rotate(Math.sin(s.t * 16) * .16 * (1 - v)); c.scale(1.1 * (1 - .12 * v), 1.1 * (1 + .16 * v)); }
  else { const w = Math.cos(s.t * 26) * .38 * Math.exp(-s.t * 6); c.translate(s.x, s.y + 28); c.scale(1.1 * (1 + w), 1.1 * (1 - w)); c.translate(0, -26); } Props.cake(c); c.restore();
}
function drawA(c, a) {
  const s = under(a); if (!s) return drawBody(c, a); const k = clamp((a.y - s.y - 28) / HEIGHT(a), .12, 1); c.save(); c.translate(a.x, a.y); c.scale(1 + (1 - k) * .5, k); c.translate(-a.x, -a.y); drawBody(c, a); c.restore(); // already being pressed flat
}
function drawBody(c, a) {
  const t = Stage.t, o = { t, f: a.face, ph: a.ph, m: { ...a.m }, rot: 0, s: a.kind === 'cat' ? .92 : 1, pal: a.pal };
  if (a.gone || a.state === 'hole') return; if (a.ash) { ashPile(c, a.x, a.y, a.kind === 'cat' ? .9 : .5, t, Math.sin(t * 5) > .6); return; }
  if (a.state === 'dead') {
    if (a.how === 'eaten') return; if (a.rot) o.rot = a.rot; o.pose = a.how === 'head' ? 'grope' : a.how === 'zap' || a.how === 'rocket' ? 'up' : 'stand'; o.mood = a.how === 'burnt' ? (Math.sin(a.t * 9) > .2 ? 'scared' : 'blink') : a.how === 'split' && a.t < .75 ? (a.t > .3 && a.t < .42 ? 'blink' : 'scared') : a.how === 'zap' || a.how === 'rocket' ? 'scared' : 'dazed';
    if (a.how === 'rocket') { drawAt(c, Props.rocket, a.x, a.y - 34, 1, -Math.PI / 2); } drawActor(c, a.kind, a.x, a.y, o); if (a.how === 'split' && a.t < .75) { c.strokeStyle = gore(); c.lineWidth = 2.5; c.beginPath(); const s = a.kind === 'cat' ? .92 : .5; c.moveTo(a.x + 4 * a.face * s, a.y - 122 * s); c.lineTo(a.x + 4 * a.face * s, a.y - 24 * s); c.stroke(); } return;
  }
  if (a.inv > 0 && Math.sin(t * 30) > .3 && a.state !== 'stun') c.globalAlpha = .45;
  const cat = a.kind === 'cat'; o.pose = a.state === 'windup' ? 'crouch' : a.state === 'pounce' ? 'pounce' : a.state === 'climb' ? 'up' : a.state === 'air' ? 'up' : a.item || a.saw > 0 ? 'hold' : Math.abs(a.vx) > 20 ? 'run' : 'stand';
  o.mood = a.state === 'stun' ? 'dazed' : a.state === 'eat' ? (a.eat > .75 ? 'chomp' : 'happy') : a.saw > 0 && cat ? 'mean' : cat ? (G.mice.some(q => q.saw > 0 && q.f === a.f) ? 'scared' : a.ai.lick > 0 ? 'happy' : 'mean') : a.taunt > 0 || G.cats.some(q => q.state === 'dead') || a.saw > 0 ? 'laugh' : a.state !== 'hole' && G.cats.some(q => q.f === a.f && Math.abs(q.x - a.x) < 150) ? 'scared' : 'grin';
  if (a.state === 'skid') o.rot = .25 * a.face; if (G.over && G.over.why !== 'cat' && !cat) { o.mood = 'laugh'; o.pose = 'up'; } if (G.over && G.over.why === 'cat' && cat) { o.mood = 'happy'; o.pose = 'up'; }
  drawActor(c, a.kind, a.x, a.y, o); c.globalAlpha = 1;
  const hy = a.y - (cat ? 58 : 27), hx = a.x + a.face * (cat ? 30 : 20); if (a.saw > 0) drawAt(c, Props.saw, hx + a.face * 12, hy, cat ? .95 : .8, 0); else if (a.item && a.state !== 'climb') { c.save(); c.translate(hx + a.face * 6, hy - 8); c.scale(a.face, 1); drawAt(c, Props[a.item.type], 0, 0, a.item.type === 'cake' ? .35 : .55); c.restore(); }
  if (a.carry) drawAt(c, Props.cheese, a.x, a.y - 76 - Math.abs(Math.sin(a.ph)) * 4, .95, Math.sin(t * 6) * .1);
}
function hud(c) {
  box(c, 10, 8, 330, 50, 14, 'rgba(20,12,45,.82)', 3); for (let i = 0; i < (G.ml0 > 3 ? 1 : 3); i++) { c.globalAlpha = i < G.ml ? 1 : .2; c.save(); c.translate(38 + i * 38, 37); c.scale(.62, .62); mouseHead(c, {}, MOU, 0, 'grin'); c.restore(); } c.globalAlpha = 1; if (G.ml0 > 3) txt(c, 'x' + Math.max(0, G.ml), 86, 36, 26);
  drawAt(c, Props.cheese, 170, 34, .8); txt(c, `${G.got}/${G.need}`, 215, 34, 28, { fill: '#ffd23f' }); if (!G.party && G.mouse.item) { drawAt(c, Props[G.mouse.item.type], 278, 34, G.mouse.item.type === 'cake' ? .42 : .6); txt(c, 'x' + G.mouse.item.n, 320, 40, 20); }
  box(c, 940, 8, 330, 50, 14, 'rgba(20,12,45,.82)', 3); c.save(); c.translate(1232, 38); c.scale(-.62, .62); catHead(c, {}, CAT, 0, 'mean'); c.restore(); for (let i = 0; i < 9; i++) { c.globalAlpha = i < G.cl ? 1 : .22; blob(c, 1190 - i * 21, 35, 7, 6, '#f28c28', 2); for (const d of [-6, 0, 6]) blob(c, 1190 - i * 21 + d, 26 - (d ? 0 : 3), 2.6, 3, '#f28c28', 1.5); } c.globalAlpha = 1; if (!G.party && G.cat.item) { drawAt(c, Props[G.cat.item.type], 970, 34, G.cat.item.type === 'cake' ? .4 : .55); }
}
function draw(c) {
  const t = Stage.t; if (screen === 'title') return drawTitle(c, t); if (screen === 'lobby') return drawParty(c);
  c.drawImage(bg, 0, 0, W, H); snowfall(c, t, 40, 0, 0, W, 60);
  c.fillStyle = '#ff7b00'; for (let i = 0; i < 5; i++) { const x = 246 + i * 13, h = 26 + Math.sin(t * 11 + i * 2) * 10; c.fillStyle = i % 2 ? '#ffd23f' : '#ff7b00'; c.beginPath(); c.moveTo(x - 8, 541); c.quadraticCurveTo(x - 8, 541 - h * .6, x, 541 - h); c.quadraticCurveTo(x + 8, 541 - h * .6, x + 8, 541); c.fill(); }
  drawTree(c, 530, FL[1], t); garland(c, 44, FL[1] - 150, 640, FL[1] - 150, 9, 18, t); garland(c, 640, FL[1] - 150, 1236, FL[1] - 150, 9, 18, t); garland(c, 44, FL[0] - 134, 640, FL[0] - 134, 8, 16, t + 2); garland(c, 640, FL[0] - 134, 1236, FL[0] - 134, 8, 16, t + 2);
  FX.drawDecal(c);
  for (const h of HOLES) if (G.mice.some(q => q.carry)) { c.globalAlpha = .5 + Math.sin(t * 8) * .4; txt(c, '▼', h.x, FL[h.f] - 104 + Math.sin(t * 8) * 5, 28, { fill: '#ffe45c' }); c.globalAlpha = 1; } for (const q of G.mice) if (q.state === 'hole') { c.save(); c.beginPath(); c.rect(q.x - 28, q.y - 64, 56, 64); c.clip(); drawActor(c, 'mouse', q.x, q.y + 18, { t, mood: 'laugh', pose: 'stand', pal: q.pal }); c.restore(); }
  for (const x of G.cheese) drawAt(c, Props.cheese, x.x, FL[x.f] - 18 - Math.abs(Math.sin(t * 3 + x.x)) * 7, 1.05); for (const p of G.gifts) { const k = p.t < .3 ? easeBack(p.t / .3) : 1 + Math.sin(t * 5 + p.x) * .04; drawAt(c, Props.present, p.x, FL[p.f], Math.max(.05, k * .95), Math.sin(t * 7 + p.x) * .05, p.col); }
  for (const tr of G.traps) garland(c, tr.x - 32, FL[tr.f] - 8, tr.x + 32, FL[tr.f] - 8, 1, 7, t * 2);
  FX.drawGibs(c); const dead = a => a.state === 'dead' && a.kind === 'mouse'; for (const a of [...G.mice.filter(dead), ...G.cats, ...G.mice.filter(a => !dead(a))]) drawA(c, a);
  for (const s of G.shots) { if (s.k === 'axe') drawAt(c, Props.axe, s.x, s.y, .75, s.rot); else if (s.k === 'stuck') drawAt(c, Props.axe, clamp(s.x, 50, 1230), s.y, .75, s.vx > 0 ? .6 : -2 + Math.sin(s.t * 40) * .1 / (1 + s.t * 5)); else if (s.k === 'bomb') drawAt(c, Props.bomb, s.x, s.y, s.fuse < .3 ? 1.15 : .9, s.rot); else if (s.k === 'cake' || s.k === 'cakeDown') { if (s.k === 'cake') { c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(s.tx, FL[s.f] - 2, 20 + 34 * clamp(s.t, 0, 1), 7, 0, 0, TAU); c.fill(); } drawCake(c, s); } else if (s.k === 'rocket') { c.save(); c.translate(s.x, s.y); c.scale(Math.sign(s.vx) * .85, .85); Props.rocket(c); c.restore(); } }
  for (const q of G.ghosts) if (q.kind === 'cat') ghost(c, q.x, q.y, .8, t, q.duel ? q.duel + ' LEFT' : q.left + (q.left === 1 ? ' LIFE LEFT' : ' LIVES LEFT')); FX.draw(c); hud(c); if (G.party) tags(c); if (G.duel && !G.over) duelCard(c);
  if (G.intro > 0) titleCard(c); if (G.over) endCard(c);
}
function duelCard(c) {
  const D = G.duel, one = D.team === 'mice' ? 'MOUSE' : 'CAT', n = standing().length; box(c, 352, 8, 576, 50, 14, 'rgba(20,12,45,.82)', 3); txt(c, n > 1 ? `LAST ${one} STANDING WINS!   ${n} LEFT` : 'AND THE WINNER IS...', W / 2, 35, 25, { fill: '#ffe45c' });
  if (D.t < 3.2) { const k = easeBack(clamp(D.t / .35, 0, 1)); c.globalAlpha = clamp((3.2 - D.t) / .4, 0, 1); box(c, W / 2 - 430 * k, 222, 860 * k, 196, 28, '#7a0f1c', 7); txt(c, `ONLY ${D.team === 'mice' ? 'MICE' : 'CATS'} LEFT!`, W / 2, 282, 68 * k, { fill: '#ffe45c' }); txt(c, 'Now go after each other. One life each.', W / 2, 343, 31 * k); txt(c, D.team === 'mice' ? 'Jump on their heads, or grab a present!' : 'Pounce on them, or grab a present!', W / 2, 387, 27 * k, { fill: '#c9ffd9' }); c.globalAlpha = 1; }
}
function titleCard(c) { const k = clamp(G.intro / .35, 0, 1), k2 = clamp((2.6 - G.intro) / .3, 0, 1); c.globalAlpha = k * .9; c.fillStyle = '#7a0f1c'; c.fillRect(0, 0, W, H); c.globalAlpha = k; blob(c, W / 2, H / 2, 470 * easeBack(k2), 270 * easeBack(k2), '#ffe45c', 8); blob(c, W / 2, H / 2, 430 * easeBack(k2), 238 * easeBack(k2), '#1f7a3f', 6); txt(c, G.mode === 'two' ? 'FIGHT!' : 'EPISODE ' + G.level, W / 2, 250, 40, { fill: '#ffe45c' }); const L = G.title.length; txt(c, '"' + G.title + '"', W / 2, 340, L > 26 ? 42 : 58); txt(c, G.mode === 'cat' ? `Eat the ${G.mice.length > 1 ? 'mice' : 'mouse'} ${G.ml} times before he steals ${G.need} cheeses` : G.mode === 'mouse' ? 'Get ' + G.need + ' cheeses home. ' + (G.cl === 9 ? 'Or use up all 9 of his lives.' : 'He has only ' + G.cl + (G.cl === 1 ? ' life' : ' lives') + ' left!') : `Mouse: ${G.need} cheeses home.   Cat: ${G.ml} mouse dinners.`, W / 2, G.wait ? 412 : 430, 27, { fill: '#c9ffd9' }); if (G.wait) { txt(c, 'Put your fingers on the arrow keys.', W / 2, 466, 27); txt(c, 'Press SPACE to start!', W / 2, 522, 38, { fill: '#ffe45c', sc: 1 + Math.sin(Stage.t * 5) * .04 }); } if (rumble()) txt(c, 'Then the winners fight. The last one standing wins!', W / 2, 482, 25, { fill: '#ffe45c' }); c.globalAlpha = 1; }
const rumble = () => G.party && (G.party.mice.length > 1 || G.party.cats.length > 1);
function endCard(c) {
  const o = G.over, r = lerp(900, 150, easeOut(clamp(o.t / 1.3, 0, 1))), team = o.why === 'cat' ? G.cats : G.mice, w = o.who || team.find(q => q.state === 'hole') || team.find(q => !q.out && q.state !== 'dead') || team[0], wx = o.who ? W / 2 : clamp(w.x, 200, W - 200), wy = o.who ? 385 : clamp(w.y - 50, 170, 420); c.save(); c.beginPath(); c.rect(-40, -40, W + 80, H + 80); c.arc(wx, wy, r, 0, TAU, true); c.fillStyle = '#7a0f1c'; c.fill('evenodd'); c.strokeStyle = '#ffe45c'; c.lineWidth = 12; c.beginPath(); c.arc(wx, wy, r, 0, TAU); c.stroke(); c.restore();
  if (o.who && o.t > .9) { const k = easeBack(clamp((o.t - .9) / .35, 0, 1)), cat = o.who.kind === 'cat'; blob(c, wx, wy, 146 * k, 146 * k, '#1f7a3f', 0); c.save(); c.translate(wx, wy + 98); c.scale(k, k); drawActor(c, o.who.kind, 0, 0, { t: Stage.t, ph: Stage.t * 9, s: cat ? 1.3 : 2.2, mood: cat ? 'happy' : 'laugh', pose: 'up', pal: o.who.pal }); c.restore(); }
  if (o.t > 1) { const y = wy > 330 ? 100 : 560; const last = o.who && `${o.who.name.toUpperCase()} IS THE LAST ${o.who.kind === 'cat' ? 'CAT' : 'MOUSE'} STANDING!`; c.font = `bold 72px ${FONT}`; txt(c, last || (o.why === 'cat' ? 'DINNER IS SERVED' : o.why === 'lives' ? 'NINE LIVES, NINE FUNERALS!' : 'THE CHEESE IS HOME!'), W / 2, y, last ? Math.min(72, 72 * 1180 / c.measureText(last).width) : 72, { fill: '#ffe45c' }); const n = Object.entries(G.kills).filter(([k]) => k.startsWith('cat')).reduce((a, [, v]) => a + v, 0); txt(c, `Cat killed this episode: ${n}      Mice eaten or worse: ${G.ml0 - G.ml}`, W / 2, y + 58, 28); if (G.party) results(c, y > 330); txt(c, G.party ? 'SPACE  next round      Q  lobby      or the buttons on any phone' : G.mode === 'two' ? 'SPACE  rematch      C  change sides' : o.won ? 'SPACE  next episode      C  change sides' : 'SPACE  try again      C  change sides', W / 2, y + 102, 28, { fill: '#c9ffd9' }); }
}
/* One player: what to do, how to move, how to fight. For somebody who has never played a game. The numbers are those of the first episode, see newGame. */
function howTo(c, cat) {
  const a = 548, b = 595, d = 642, L = { align: 'left' }, job = cat ? 'Run into the mouse to eat him. Do it 3 times, before he takes 6 cheeses home.' : 'Pick up a cheese and carry it to a hole marked HOME. Do it 5 times. Keep away from the cat!', head = (s, y) => txt(c, s, 90, y, 24, { fill: '#ffe45c', align: 'left' }); box(c, 60, 522, 1160, 146, 20, 'rgba(20,5,20,.6)', 3);
  head('YOUR JOB', a); c.font = `bold 23px ${FONT}`; txt(c, job, 250, a, Math.min(23, 23 * 945 / c.measureText(job).width), L);
  head('MOVE', b); ['◀', '▶'].forEach((k, i) => keycap(c, 273 + i * 50, b, k)); txt(c, 'run', 358, b, 23, L); ['▲', '▼'].forEach((k, i) => keycap(c, 453 + i * 50, b, k)); txt(c, 'climb a ladder', 538, b, 23, L); keycap(c, 743, b, '▲'); txt(c, 'jump', 778, b, 23, L); txt(c, '(A D W S work too)', 900, b, 20, { ...L, fill: '#ffd9d9' });
  head('FIGHT', d); drawAt(c, Props.present, 273, d + 19, .65); txt(c, 'Run into a present to get a weapon.', 308, d, 23, L); keycap(c, 795, d, 'SPACE', 100); txt(c, cat ? 'use it. No weapon? Pounce!' : 'use it on the cat', 858, d, 23, L);
}
function drawTitle(c, t) {
  c.fillStyle = '#7a0f1c'; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, 330); c.rotate(t * .08); for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#8f1626' : '#7a0f1c'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 900, i / 16 * TAU, (i + 1) / 16 * TAU); c.fill(); } c.restore(); snowfall(c, t, 80);
  txt(c, 'CHEESE HEIST', W / 2, 92, 104, { fill: '#ffe45c', rot: -.02 }); txt(c, 'Who do you want to be? Click a picture to start.', W / 2, 172, 32);
  MODES.forEach((m, i) => { const x = 240 + i * 400, on = sel === i; if (Math.abs(Input.mx - x) < 180 && Math.abs(Input.my - 355) < 140) sel = i; c.save(); c.translate(x, 355); if (on) c.scale(1.05, 1.05); box(c, -180, -140, 360, 290, 24, on ? '#1f7a3f' : '#164f2c', on ? 8 : 4); if (i !== 1) drawActor(c, 'mouse', i === 2 ? -75 : 0, 40, { t, ph: t * 11, s: 1.9, mood: on ? 'laugh' : 'grin', pose: 'run' }); if (i) drawActor(c, 'cat', i === 2 ? 80 : 0, 40, { t, ph: t * 9, s: 1.15, f: i === 2 ? -1 : 1, pose: 'reach' }); txt(c, m.t, 0, 76, 36, { fill: '#ffe45c' }); txt(c, m.s, 0, 118, 22); c.restore(); });
  if (sel === 2) {
    const y = 562, y2 = 618; box(c, 60, 528, 1160, 124, 20, 'rgba(20,5,20,.6)', 3); txt(c, 'MOUSE', 145, y, 24, { fill: '#ffe45c' }); ['A', 'D'].forEach((k, i) => keycap(c, 215 + i * 50, y, k)); txt(c, 'run', 300, y, 22, { align: 'left' }); ['W', 'S'].forEach((k, i) => keycap(c, 375 + i * 50, y, k)); txt(c, 'climb ladders. W also hops!', 460, y, 22, { align: 'left' }); keycap(c, 855, y, 'SPACE', 100); txt(c, 'use weapon', 918, y, 22, { align: 'left' });
    txt(c, 'CAT', 145, y2, 24, { fill: '#ffe45c' }); ['◀', '▶'].forEach((k, i) => keycap(c, 215 + i * 50, y2, k)); txt(c, 'run', 300, y2, 22, { align: 'left' }); ['▲', '▼'].forEach((k, i) => keycap(c, 375 + i * 50, y2, k)); txt(c, 'climb and hop', 460, y2, 22, { align: 'left' }); keycap(c, 855, y2, RETURN, 100); txt(c, 'pounce / use weapon', 918, y2, 22, { align: 'left' });
  } else howTo(c, sel === 1);
  txt(c, 'or choose with the arrow keys and press SPACE      P pause      M sound      N naughty / nice      Esc menu', W / 2, 692, 20, { fill: '#ffd9d9' });
}

/* ---------- the party: everyone on their own phone. js/party.js is only there when the party server shows this page ---------- */
const FP = window.FlatParty, Party = FP ? FP.Party : { on: false }, LILA = 'rgba(20,12,45,.86)';
const seated = a => a.seat.kb === 1 ? wasd(['Space']) : a.seat.kb === 2 ? arrows(['Enter', 'Slash', 'ShiftRight']) : Party.command(a);
const many = (n, w, ws) => `${['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'][n]} ${n === 1 ? w : ws}`, teams = () => { const P = Party.present(), mice = P.filter(p => p.team === 'mouse'), cats = P.filter(p => p.team === 'cat'); return { mice, cats, mode: mice.length && cats.length ? 'two' : cats.length ? 'cat' : mice.length ? 'mouse' : null }; };
const plan = () => { const s = sides(), t = teams(); return s && (t.mice.length > 1 || t.cats.length > 1) ? s + ' The last one standing wins.' : s; };
const sides = () => { const { mice, cats, mode } = teams(), m = many(mice.length, 'mouse', 'mice'), k = many(cats.length, 'cat', 'cats'); return !mode ? '' : mode === 'two' ? `${m} against ${k.toLowerCase()}.` : mode === 'cat' ? `${k}, and the computer is the mouse.` : `${m}, and the computer is the cat.`; };
function lobby() { FX.reset(); Stage.paused = false; screen = 'lobby'; Music.name = null; Music.play('wish'); }
function beginParty(level = 1, lives = 9) { const { mice, cats, mode } = teams(); if (!mode) return lobby(); if (G && level > 1 && G.mode !== mode) { level = 1; lives = 9; } newGame(mode, level, lives, { mice: mice.map(p => ({ ...p })), cats: cats.map(p => ({ ...p })) }); }
function proceed() { const g = G, won = g.mode !== 'two' && g.over.won, level = won ? g.level + 1 : g.level, lives = won && g.mode === 'mouse' && g.cl > 0 ? g.cl : 9; g.party ? beginParty(level, lives) : newGame(g.mode, level, lives); }
function lobbyKeys() {
  if (Party.stopped()) { Music.stop(); if (Input.pressed('Escape')) goTo('index.html'); return; } if (Input.any && !Music.name) Music.play('wish'); for (const n of [1, 2]) if (Input.pressed('Digit' + n, 'Numpad' + n)) Party.keyboard(n); if (Input.pressed('KeyA')) Party.tell({ t: 'address' }); if (Input.pressed('KeyF')) fullScreen(); if (Input.pressed('KeyC')) { location.href = '3d'; return; } if (Input.pressed('Escape')) { goTo('index.html'); return; }
  if (Input.click) Party.players.forEach((p, i) => { const [x, y, w] = FP.cardAt(i); if (Math.hypot(Input.mx - x - w + 16, Input.my - y - 16) < 17) Party.tell(p.kb ? { t: 'kb', kb: p.kb, team: null } : { t: 'kick', n: p.n }); }); if (Input.pressed('Enter', 'NumpadEnter')) Party.go('start');
}
const T2 = (c, s, x, y, z, o = {}) => txt(c, s, x, y, z * .82, { lw: z > 22 ? Math.max(4, z * .16) : 0, ...o }), N2 = (c, s, x, y, z, o = {}) => txt(c, s, x, y, z * .92, { lw: 0, w: 'normal', ...o });
const portrait = (c, look, x, y, s) => { const P = PALS[look]; if (!P) return; c.save(); c.translate(x, y + s * .12); if (P === CAT || 'smoke snow tux'.includes(look)) { c.scale(s / 92, s / 92); catHead(c, {}, P, Stage.t, 'mean'); } else { c.scale(s / 66, s / 66); mouseHead(c, {}, P, Stage.t, 'grin'); } c.restore(); };
function drawParty(c) { FP.drawLobby(c, { T: T2, N: N2, img: portrait, GOLD: '#ffe45c', CREAM: '#fff', plan: Party.stopped() ? '' : plan(), other: '3D version', back: q => { q.drawImage(bg, 0, 0, W, H); snowfall(q, Stage.t, 60); q.fillStyle = 'rgba(18,8,38,.9)'; q.fillRect(0, 0, W, H); } }); }
/* Name tags; tags that would overlap are stacked. */
function tags(c) {
  const put = []; for (const a of all().filter(a => a.seat && !a.out && a.state !== 'hole' && !(a.state === 'dead' && a.t > .6)).sort((p, q) => q.y - p.y || p.x - q.x)) {
    const gone = Party.away(a.seat), s = a.name + (gone ? ' (computer)' : ''), it = a.item; c.font = `bold 17px ${FONT}`; const tw = c.measureText(s).width, w = tw / 2 + 9 + (it ? 17 : 0); let y = a.y - (a.kind === 'cat' ? 148 : a.carry ? 112 : 88); for (let i = 0; i < 8; i++) { const o = put.find(q => Math.abs(q.x - a.x) < q.w + w + 3 && Math.abs(q.y - y) < 26); if (!o) break; y = o.y - 26; } put.push({ x: a.x, y, w });
    c.globalAlpha = gone ? .6 : 1; box(c, a.x - w, y - 12, w * 2, 24, 8, LILA, 2); txt(c, s, a.x - w + 9, y + 1, 17, { lw: 0, align: 'left', fill: Party.colour(a.look) }); if (it) { drawAt(c, Props[it.type], a.x + w - 19, y - 1, it.type === 'cake' ? .28 : .36); if (it.n > 1) txt(c, String(it.n), a.x + w - 5, y + 7, 12, { lw: 3 }); } c.globalAlpha = 1;
  }
}
function results(c, top) { const A = all().filter(q => q.seat), w = Math.min(206, 1240 / A.length), y0 = top ? 10 : 552; A.forEach((q, i) => { const x = 640 + (i - (A.length - 1) / 2) * w, line = (s, y, z, o) => { c.font = `bold ${z}px ${FONT}`; txt(c, s, x, y0 + y, Math.min(z, z * (w - 26) / c.measureText(s).width), { lw: 0, ...o }); }; box(c, x - w / 2 + 4, y0, w - 8, 158, 12, LILA, 3); portrait(c, q.look, x - 4, y0 + 34, 54); line(q.name, 80, 22, { fill: Party.colour(q.look) }); if (FP) line(FP.award(G, q), 103, 17, { fill: '#ffe45c' }); if (q.kind === 'mouse') line(`${q.nHome || 0} cheese${q.nHome === 1 ? '' : 's'} home`, 124, 15); line(`${q.nKill || 0} killed, ${!q.nDead ? 'never died' : q.nDead === 1 ? 'died once' : `died ${q.nDead} times`}`, q.kind === 'mouse' ? 143 : 128, 14); }); }
if (Party.on) {
  Party.game = () => G; Party.scene = () => ({ scr: screen !== 'play' ? 'lobby' : G.over ? G.over.t > 1.6 ? 'over' : 'play' : Stage.paused ? 'pause' : 'play', art: 'flat', plan: plan(), camp: G && G.mode !== 'two' ? 1 : 0, again: 0 });
  Party.go = what => { const s = Party.scene().scr; if (what === 'start' && s === 'lobby') beginParty(1); else if (what === 'next' && s === 'over') proceed(); else if (what === 'pause' && (s === 'play' || s === 'pause') && !G.over) Stage.paused = !Stage.paused; else if (what === 'lobby' && (s === 'over' || s === 'pause')) lobby(); };
}

Input.mx = Input.my = -999;                                        // no pointer until it moves: the title opens on the mouse, not on the card in the middle
const Q = new URLSearchParams(location.search); if (Q.has('watch')) { watch = true; }
Stage.boot({ update, draw, playing: () => screen === 'play' && !G.over, party: () => Party.on, ...(Party.on ? { quit: lobby, again: () => beginParty(G.level) } : {}) });
if (Q.has('watch')) newGame(Q.get('watch') || 'mouse', +Q.get('level') || 1); else if (Party.on) lobby(); window.ready = 1;
