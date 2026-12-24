'use strict';
/* TOY 2 - SILENT NIGHT, VIOLENT NIGHT. You are in the mouse hole. They want the cheese. You have axes. */

const VP = { x: 640, y: 235 }, scaleAt = z => 1 / (.5 + 2 * z), px = c => VP.x + c.lx * scaleAt(c.z), py = z => VP.y + 235 * scaleAt(z);
const BEST = 'night.best';
let G = null, screen = 'title', watch = new URLSearchParams(location.search).has('watch');
const SAY = {
  arm: ['ARMLESS FUN!', 'HANDS OFF!', 'NEED A HAND?', 'UN-ARMED!'], leg: ['HOP ALONG!', 'LEG IT!', 'BREAK A LEG!', 'YULE BE HOPPING!'], head: ['HEADS UP!', 'OFF WITH IT!', 'HE LOST HIS HEAD!', 'NOGGIN BOGGIN\'!'],
  body: ['AXE-IDENT!', 'RIGHT IN THE STUFFING!', 'THUNK!'], split: ['SLICED HAM!', 'HALF CAT!', 'SPLIT PERSONALITY!'], bomb: ['KA-BLAM-HUMBUG!', 'KITTY CONFETTI!'], flat: ['CATPANCAKE!', 'SPLAT!'], none: ['HARMLESS!'], tree: ['TIMBER!'],
};
function newGame() { FX.reset(); G = { t: 0, wave: 0, left: 0, spawn: 0, rest: 1.2, cats: [], shots: [], gifts: [], giftT: 7, cheese: 5, bombs: 3, score: 0, combo: 0, comboT: 0, cd: 0, rapid: 0, lens: [], ghosts: [], lamp: { y: 0, v: 0, st: 'up', t: 0, sw: 0 }, sleigh: null, kills: 0, over: null, throwT: 0, banner: null }; screen = 'play'; Music.name = null; Music.play('bells', .9); }
function spawn(type) {
  const w = G.wave, T = { normal: { s: 1, hp: 3, v: 1, pal: CAT }, kid: { s: .68, hp: 1, v: 1.75, pal: KID }, fat: { s: 1.32, hp: 5, v: .62, pal: FAT }, gift: { s: 1, hp: 3, v: .95, pal: CAT, shell: 1 }, snow: { s: 1.05, hp: 3, v: .85, pal: KID, shell: 2 }, boss: { s: 1.85, hp: 9, v: .4, pal: CAT, boss: 1 } }[type];
  const b = T.boss ? 3 : 1; G.cats.push({ type, ...T, lx: rnd(-270, 270) * (T.boss ? .3 : 1), z: .86, parts: { head: b + (T.boss ? 3 : 0), al: b, ar: b, ll: b, lr: b }, ph: rnd(6), t: rnd(5), st: 'walk', st_t: 0, holes: [], m: {}, v: T.v * (.2 + w * .014), drift: rnd(TAU), pop: 0 }); Sfx.meow();
}
function nextWave() { G.wave++; G.left = 3 + G.wave * 2; G.spawn = .4; G.boss = G.wave % 5 === 0; G.banner = { s: 'WAVE ' + G.wave, sub: G.boss ? 'SANTA CLAWS IS COMING TO TOWN' : { 1: 'Here, kitty kitty...', 2: 'Beware of cats bearing gifts', 3: 'Big-boned kitty', 4: 'Do you want to kill a snowman?' }[G.wave] || pick(['They brought friends', 'More of them. Obviously.', 'Fresh meat']), t: 0 }; Music.play('bells', .9 + G.wave * .05); }
const legs = k => (k.parts.ll > 0) + (k.parts.lr > 0), arms = k => (k.parts.al > 0) + (k.parts.ar > 0);
const sunk = k => legs(k) ? 0 : 24;
function score(n, x, y, s, size = 38) { size *= clamp(.5 + (y - 180) / 420, .62, 1.1); G.score += n * Math.max(1, G.combo); FX.word(s, x, y, { size }); }
function kill(k) { if (k.dead) return; k.dead = 1; G.kills++; G.combo = G.comboT > 0 ? G.combo + 1 : 1; G.comboT = 2.2; if (k.cheese) { k.cheese = 0; G.cheese = Math.min(5, G.cheese + 1); FX.word('CHEESE RESCUED!', px(k), py(k.z) - 60, { col: '#ffd23f', size: 34 }); Sfx.ding(); } if (G.combo > 1) FX.word(`x${G.combo} COMBO!`, 640, 170, { size: 40 + G.combo * 4, col: '#ff6bd6' }); if (Math.random() < .45) Sfx.laugh(); }
function lens(n) { for (let i = 0; i < n; i++) G.lens.push({ x: rnd(W), y: rnd(H * .8), r: rnd(8, 34), t: 0, col: gore() }); if (G.lens.length > 40) G.lens.splice(0, G.lens.length - 40); }

/* where did it land? */
function partAt(k, mx, my) {
  const s = scaleAt(k.z) * k.s, x = (mx - px(k)) / s, y = (my - py(k.z)) / s - sunk(k), pad = 6 / s; if (k.st === 'dead' || k.z > .98) return null;
  if (k.shell) return Math.abs(x) < 48 && y > -140 && y < 6 ? 'shell' : null;
  const P = k.parts; if (P.head > 0 && (x / 32) ** 2 + ((y + 110) / 38) ** 2 < 1 + pad * .02) return 'head';
  if (Math.abs(x) > 21 && Math.abs(x) < 58 + pad && y > -118 && y < -56) { const a = x < 0 ? 'al' : 'ar'; if (P[a] > 0) return a; }
  if (y > -28 && y < 10 && Math.abs(x) < 34 + pad) { const l = x < 0 ? 'll' : 'lr', o = x < 0 ? 'lr' : 'll'; if (P[l] > 0) return l; if (P[o] > 0) return o; }
  return Math.abs(x) < 34 + pad && y > -92 && y < 8 ? 'body' : null;
}
function axeHit(k, part, x, y) {
  const s = scaleAt(k.z) * k.s, fl = py(k.z), d = part === 'al' || part === 'll' ? -1 : 1, g = { s, floor: fl, data: { pal: k.pal } }; k.flash = .12;
  if (part === 'shell') { k.shell--; Sfx.thud(); if (k.shell <= 0) { Sfx.meow(); FX.word(k.type === 'gift' ? 'SURPRISE!' : 'NOT A SNOWMAN!', x, y - 50, { size: 34 }); for (let i = 0; i < 9; i++) FX.gib(k.type === 'gift' ? 'candy' : 'ice', x, y, { s: s * .8, floor: fl, drip: false }); FX.puff(x, y, 14, { col: '#fff' }); } return; }
  Sfx.chop(); Stage.hit(5 + s * 3, .035, 0); FX.blood(x, y, 16 + s * 8, { floor: fl, s: Math.max(.5, s * .8), v: 380 * s, lift: 120 * s });
  if (part === 'body') {
    k.hp--; k.z = Math.min(1, k.z + .035 / k.s); k.holes.push({ x: clamp((x - px(k)) / s, -18, 18), y: clamp((y - fl) / s - sunk(k), -72, -34), r: rnd(-.6, .6) });
    if (k.hp > 0) { score(5, x, y - 50 * s, pick(SAY.body), 26 + s * 6); if (Math.random() < .6) Sfx.yowl(); } else { kill(k); k.st = 'dead'; k.how = 'split'; k.st_t = 0; score(20, x, y - 80 * s, pick(SAY.split), 44); Sfx.yowl(); Stage.hit(12, .1, .2); if (s > 1) lens(5); } return;
  }
  k.parts[part]--; if (k.parts[part] > 0) { FX.word('OW!', x, y - 40, { size: 30 }); Sfx.yowl(); return; }
  if (part === 'head') { kill(k); FX.gib('catFace', x, y, { ...g, vx: rnd(-160, 160) * s, vy: -620 * Math.sqrt(s), vr: rnd(-10, 10), life: 7 }); k.st = 'blind'; k.st_t = 0; score(25, x, y - 60 * s, pick(SAY.head), 46); Stage.hit(12, .09, .2); if (s > 1) lens(5); }
  else if (part[0] === 'a') { FX.gib('arm', x, y, { ...g, vx: d * rnd(150, 330) * s, vy: -480 * Math.sqrt(s) }); score(10, x, y - 50 * s, pick(SAY.arm)); Sfx.yowl(); if (!arms(k)) FX.word('NOW WHAT?', px(k), fl - 170 * s, { size: 28, col: '#fff' }); }
  else { FX.gib('leg', x, y, { ...g, vx: d * rnd(120, 280) * s, vy: -420 * Math.sqrt(s) }); score(10, x, y - 70 * s, legs(k) ? pick(SAY.leg) : 'LEGLESS!'); Sfx.yowl(); Sfx.boing(); }
}
function smash(k, how, x) { const s = scaleAt(k.z) * k.s, X = px(k), Y = py(k.z); if (k.st === 'dead') return; k.shell = 0; if (k.boss && how !== 'flat' && k.hp > 4) { k.hp -= 4; k.m.burnt = 1; FX.word('THAT TICKLED!', X, Y - 150 * s); return; }
  kill(k); k.st = 'dead'; k.how = how; k.st_t = 0; if (how === 'gone') { FX.gibs('cat', X, Y - 60 * s, 9, { s: s * .9, floor: Y, vx: (X - x) * 2, data: { pal: k.pal } }); FX.gib('catFace', X, Y - 100 * s, { s, floor: Y, data: { pal: k.pal }, vy: -760 }); FX.blood(X, Y - 50 * s, 50, { floor: Y, s: Math.max(.6, s), v: 560 * s, lift: 100 }); score(20, X, Y - 110 * s, pick(SAY.bomb), 44); } else { k.m.flat = 1; k.m.wob = 1.5; FX.blood(X, Y - 6, 36, { floor: Y, s, v: 480 * s, lift: 40 }); FX.gib('eye', X, Y - 10, { s, floor: Y }); score(20, X, Y - 60 * s, pick(SAY.flat), 42); Sfx.splat(); } if (s > 1) lens(6); }

function throwAxe(x, y) { G.shots.push({ k: 'axe', x0: 640 + (x - 640) * .25, y0: 770, x, y, t: 0, T: .19 }); G.throwT = .16; Sfx.whoosh(); }
function throwBomb(x, y) { if (G.bombs <= 0) { FX.word('NO BOMBS! Shoot a present', 640, 600, { size: 30 }); Sfx.click(); return; } G.bombs--; G.throwT = .16; G.shots.push({ k: 'bomb', x0: 640, y0: 760, x, y: Math.max(y, 335), t: 0, T: .5 }); Sfx.whistle(.5); }

function update(dt) {
  if (screen === 'title') { if (Input.pressed('Escape')) goTo('index.html'); if (Input.click || Input.pressed('Space', 'Enter')) newGame(); return; }
  const g = G; g.t += dt; g.throwT -= dt; for (const l of g.lens) { l.t += dt; l.y += dt * 26 * (l.r / 20); } g.lens = g.lens.filter(l => l.t < 4); for (const q of g.ghosts) { q.t += dt; q.y -= 80 * dt; } g.ghosts = g.ghosts.filter(q => q.y > -80);
  if (g.over) { g.over.t += dt; if (g.over.t > 1.4 && (Input.click || Input.pressed('Space', 'Enter'))) newGame(); }
  if (g.banner) { g.banner.t += dt; if (g.banner.t > 2.4) g.banner = null; }
  let aim = { x: Input.mx, y: Input.my, fire: Input.click || (g.rapid > 0 && Input.mdown), bomb: Input.rclick || Input.pressed('Space') };
  if (watch && !g.over) { g.bt = (g.bt || 0) - dt; aim.fire = false; const k = g.cats.filter(k => k.st !== 'dead' && k.st !== 'blind' && k.z < .95).sort((a, b) => a.z - b.z)[0]; if (g.bt < 0) { const q = g.gifts[0]; g.bt = +new URLSearchParams(location.search).get('watch') || .5; if (q && Math.random() < .4) { aim.x = q.x; aim.y = q.y; aim.fire = true; } else if (k) { const s = scaleAt(k.z) * k.s, o = pick([[0, -108], [38, -90], [-38, -90], [14, -10], [-14, -10], [0, -50], [0, -50]]); aim.x = px(k) + o[0] * s + rnd(-9, 9); aim.y = py(k.z) + (o[1] + sunk(k)) * s + rnd(-9, 9); if (k.z < .25 && g.bombs && Math.random() < .3) aim.bomb = true; else aim.fire = true; } } g.aim = aim; }
  g.cd -= dt; g.rapid -= dt; g.comboT -= dt; if (g.comboT <= 0) g.combo = 0;
  if (!g.over) {
    if (aim.fire && g.cd <= 0) { g.cd = g.rapid > 0 ? .08 : .26; throwAxe(aim.x + (g.rapid > 0 ? rnd(-14, 14) : 0), aim.y + (g.rapid > 0 ? rnd(-14, 14) : 0)); }
    if (aim.bomb) throwBomb(aim.x, aim.y);
    if (g.left <= 0 && !g.cats.some(k => !k.dead)) { g.rest -= dt; if (g.rest <= 0) { if (g.wave) { g.bombs = Math.min(6, g.bombs + 1); } g.rest = 1.6; nextWave(); } }
    else if (g.left > 0 && (g.spawn -= dt) < 0) { g.spawn = Math.max(.65, 2.5 - g.wave * .16) * rnd(.6, 1.3); g.left--; if (g.boss) { g.boss = false; spawn('boss'); Sfx.hoho(); } else { const w = g.wave, r = Math.random(); spawn(w >= 2 && r < .2 ? 'gift' : w >= 2 && r < .38 ? 'kid' : w >= 3 && r < .52 ? 'fat' : w >= 4 && r < .66 ? 'snow' : 'normal'); } }
    if ((g.giftT -= dt) < 0) { g.giftT = rnd(9, 14); g.gifts.push({ x: pick([-30, W + 30]), y: rnd(120, 210), t: 0, d: 0, col: pick(['#d81e2c', '#1f9d4d', '#3b6fd8']), what: pick(['bombs', 'bombs', 'rapid', 'sleigh']) }); g.gifts.at(-1).d = g.gifts.at(-1).x < 0 ? 1 : -1; }
  }
  for (const p of g.gifts) { p.t += dt; p.x += p.d * 105 * dt; p.yy = p.y + Math.sin(p.t * 2.4) * 22; if (p.x < -60 || p.x > W + 60) p.dead = 1; } g.gifts = g.gifts.filter(p => !p.dead);
  for (const s of g.shots) { s.t += dt; if (s.t < s.T) continue; s.dead = 1; land(s); } g.shots = g.shots.filter(s => !s.dead);
  lamp(dt); if (g.sleigh) { const S = g.sleigh; S.x += 900 * dt; if ((S.b = (S.b || 0) - dt) < 0) { S.b = .1; Sfx.bell(); FX.spark(S.x - 180, 470, 6); } for (const k of g.cats) if (!k.dead && k.z < .98 && px(k) < S.x + 120) smash(k, 'flat', S.x); if (S.x > W + 700) g.sleigh = null; }
  for (const k of g.cats) stepCat(k, dt); g.cats = g.cats.filter(k => !k.gone);
}
function land(s) {
  const g = G, c = scaleAt(.5); if (s.k === 'bomb') { FX.boom(s.x, s.y - 20, 190); const near = g.cats.filter(k => k.st !== 'dead').map(k => [k, Math.hypot(px(k) - s.x, (py(k.z) - s.y) * 1.6)]); for (const [k, d] of near) if (d < 150 * Math.max(.75, scaleAt(k.z))) smash(k, 'gone', s.x); for (const p of g.gifts) if (Math.hypot(p.x - s.x, p.yy - s.y) < 130) openGift(p); return; }
  for (const p of g.gifts) if (Math.abs(p.x - s.x) < 40 && s.y > p.yy - 74 && s.y < p.yy + 34) { openGift(p); return; }
  if (g.lamp.st === 'up' && Math.abs(s.x - 640 - g.lamp.sw * 40) < 125 && s.y < 148) { if (Math.abs(s.x - 640) < 26 || s.y > 70) { g.lamp.st = 'fall'; g.lamp.v = 0; Sfx.shatter(); FX.word('TIMBER!', 640, 210); return; } }
  for (const k of g.cats.slice().sort((a, b) => a.z - b.z)) { const part = partAt(k, s.x, s.y); if (part) { axeHit(k, part, s.x, s.y); return; } }
  Sfx.thud(); FX.puff(s.x, s.y, 4, { col: '#c9a27a', r: 9 }); FX.gib('axe', s.x, s.y, { s: clamp((s.y - 200) / 300, .35, 1.2), vx: 0, vy: 0, vr: 0, floor: s.y, drip: false, life: 1.4 });
}
function openGift(p) { p.dead = 1; Sfx.tada(); FX.spark(p.x, p.yy, 26); if (p.what === 'bombs') { G.bombs += 3; FX.word('+3 BOMBS!', p.x, p.yy, { size: 46 }); } else if (p.what === 'rapid') { G.rapid = 6; FX.word('AXE-O-MATIC! Hold the button!', 640, p.yy + 40, { size: 46, life: 2 }); } else { G.sleigh = { x: -600 }; Sfx.hoho(); FX.word('HO HO HO!', 640, 300, { size: 80, life: 1.8 }); } }
function lamp(dt) { const l = G.lamp; l.t += dt; if (l.st === 'up') { l.sw = Math.sin(l.t * 1.3) * .06; l.y += (0 - l.y) * .08; } else if (l.st === 'fall') { l.v += 2400 * dt; l.y += l.v * dt; if (l.y > 400) { l.y = 400; l.st = 'down'; l.t = 0; Sfx.shatter(); Sfx.thud(); Stage.hit(22, .08, .2); FX.spark(640, 540, 40, '#ffe9a8', 700); for (const k of G.cats) if (!k.dead && k.z < .62 && Math.abs(px(k) - 640) < 190) smash(k, 'flat', 640); } } else if (l.t > 1.2) { l.st = 'gone'; if (l.t > 13) { l.st = 'up'; l.y = -300; l.t = 0; } } }
function stepCat(k, dt) {
  k.t += dt; k.st_t += dt; k.flash = (k.flash || 0) - dt; const s = scaleAt(k.z) * k.s, L = legs(k), v = k.v * (L === 2 ? 1 : L === 1 ? .72 : .42), X = px(k), Y = py(k.z); if (k.m.wob) k.m.wob = Math.max(0, k.m.wob - dt);
  const leak = (x, y, n = 1) => FX.blood(x, y, n, { floor: Y + 2, s: Math.max(.4, s * .7), v: 130 * s, lift: 40 });
  if (k.st === 'walk') {
    k.z -= v * dt * .5; k.ph += dt * (L === 2 ? 7 : 11) * Math.min(1.6, k.v * 4); k.lx = clamp(k.lx + Math.sin(k.t * .9 + k.drift) * 34 * dt, -290, 290);
    if (!k.parts.al && Math.random() < .2) leak(X - 20 * s, Y - 72 * s); if (!k.parts.ar && Math.random() < .2) leak(X + 20 * s, Y - 72 * s); if (!L && Math.random() < .5) FX.splat(X + rnd(-14, 14) * s, Y + 2, rnd(4, 11) * s);
    if (k.z <= 0) { k.z = 0; k.st = 'grab'; k.st_t = 0; Sfx.hiss(); }
  } else if (k.st === 'grab') {
    k.lx += (clamp(k.lx, -210, 210) - k.lx) * .1; if (k.st_t > .75) { if (!arms(k)) { k.st = 'flee'; k.sad = 1; kill(k); score(30, X, 300, 'HARMLESS!', 56); Sfx.wahwah(); } else if (!G.over) { G.cheese--; k.cheese = 1; k.st = 'flee'; Sfx.crunch(); Stage.hit(16, .1, 0); FX.word(k.boss ? 'HO HO MINE!' : 'MINE!', X, 330, { size: 60, col: '#ff6b6b' }); G.combo = 0; if (G.cheese <= 0) { G.over = { t: 0, best: G.score > Store.get(BEST, 0) }; if (G.over.best) Store.set(BEST, G.score); Music.stop(); Sfx.wahwah(); } } }
  } else if (k.st === 'flee') { k.z += v * dt * (k.sad ? 1.1 : .85) + .06 * dt; k.ph += dt * 12; if (k.z > 1.02) k.gone = 1; }
  else if (k.st === 'blind') { k.lx = clamp(k.lx + Math.sin(k.st_t * 5) * 210 * dt, -290, 290); k.ph += dt * 13; if (Math.random() < .85) FX.blood(px(k), Y - (86 - sunk(k)) * s, 2, { dir: -Math.PI / 2, spread: .35, v: 430 * Math.sqrt(s), floor: Y, s: Math.max(.45, s * .8) }); if (k.st_t > 1.7) { k.st = 'dead'; k.how = 'topple'; k.st_t = 0; Sfx.thud(); } }
  else if (k.st === 'dead') { if (k.how === 'split' && k.st_t > .3 && k.st_t < 1.1) FX.blood(X + rnd(-20, 20) * s, Y - rnd(20, 100) * s, 3, { dir: -Math.PI / 2, spread: .8, v: 360 * Math.sqrt(s), floor: Y, s: Math.max(.45, s * .8) }); if (k.st_t > (k.how === 'gone' ? .05 : 1.7)) { k.gone = 1; if (G.ghosts.length < 5) G.ghosts.push({ x: X, y: Y - 40 * s, s: clamp(s * .7, .3, .9), t: 0 }); } }
}

/* ---------- painting ---------- */
const bg = offscreen(c => {
  let g = c.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, '#2c1b4d'); g.addColorStop(1, '#5a3678'); c.fillStyle = g; c.fillRect(0, 0, W, 330); c.fillStyle = 'rgba(255,255,255,.05)'; for (let x = 0; x < W; x += 80) c.fillRect(x, 0, 38, 330);
  g = c.createLinearGradient(0, 320, 0, H); g.addColorStop(0, '#5d3420'); g.addColorStop(1, '#a5683c'); c.fillStyle = g; c.fillRect(0, 322, W, 400); c.strokeStyle = 'rgba(40,15,5,.55)'; c.lineWidth = 3; for (let i = -16; i <= 16; i++) { c.beginPath(); c.moveTo(640 + i * 44, 322); c.lineTo(640 + i * 250, H); c.stroke(); }
  box(c, -10, 300, W + 20, 24, 0, '#f2e6d0', 4);
  c.beginPath(); c.ellipse(640, 505, 430, 118, 0, 0, TAU); ink(c, '#8f1626', 5); c.beginPath(); c.ellipse(640, 505, 385, 98, 0, 0, TAU); ink(c, '#b8283a', 4); c.beginPath(); c.ellipse(640, 505, 300, 72, 0, 0, TAU); ink(c, '#1f7a3f', 4);
  box(c, 175, 70, 170, 254, 6, '#150d22', 6); box(c, 163, 58, 194, 16, 4, '#8a5a34', 4); poly(c, [[345, 74], [420, 100], [420, 352], [345, 322]], '#8a5a34', 5); blob(c, 405, 226, 6, 7, '#ffd23f', 3);          // doorway
  box(c, 520, 118, 240, 206, 4, '#9c4a32', 5); c.strokeStyle = '#7a3522'; c.lineWidth = 2; for (let q = 0; q < 12; q++) { c.beginPath(); c.moveTo(523, 136 + q * 16); c.lineTo(757, 136 + q * 16); c.stroke(); } box(c, 575, 190, 130, 134, 10, '#160b0d', 5); box(c, 500, 104, 280, 20, 5, '#e8dcc3', 5);
  for (const [x, col] of [[545, '#d81e2c'], [735, '#1f9d4d']]) { c.beginPath(); c.moveTo(x - 11, 126); c.lineTo(x + 11, 126); c.lineTo(x + 11, 160); c.quadraticCurveTo(x + 30, 163, x + 25, 176); c.lineTo(x - 6, 173); c.closePath(); ink(c, col, 4); box(c, x - 14, 120, 28, 11, 5, '#fff', 3); }
  box(c, 885, 84, 160, 150, 6, '#16225a', 7); c.fillStyle = '#fff6cf'; c.beginPath(); c.arc(1000, 128, 22, 0, TAU); c.fill(); c.strokeStyle = '#f2e6d0'; c.lineWidth = 8; c.beginPath(); c.moveTo(965, 84); c.lineTo(965, 234); c.moveTo(885, 160); c.lineTo(1045, 160); c.stroke(); box(c, 873, 230, 184, 16, 6, '#fff', 5);
  box(c, 60, 130, 74, 92, 4, '#8a5a34', 5); box(c, 70, 140, 54, 72, 2, '#cbbfe0', 3); c.save(); c.translate(95, 186); c.scale(.95, .95); mouseHead(c, { nohat: 1 }, MOU, 0, 'grin'); c.restore(); txt(c, 'DAD', 97, 232, 12, { lw: 3 });
});
function drawBigTree(c, t) { const x = 1140, y = 440; box(c, x - 16, y - 40, 32, 46, 3, '#6b3f26', 5); for (const [w, a, b] of [[150, -30, -170], [120, -118, -250], [84, -202, -330]]) poly(c, [[x - w, y + a], [x, y + b], [x + w, y + a]], '#1f7a3f', 6); garland(c, x - 112, y - 56, x + 112, y - 70, 14, 11, t); garland(c, x - 86, y - 142, x + 86, y - 154, 11, 9, t + 1); garland(c, x - 54, y - 222, x + 54, y - 230, 8, 6, t + 2); drawAt(c, Props.star, x, y - 338, 1.2, Math.sin(t * 2) * .12); for (const [dx, col] of [[-90, '#3b6fd8'], [-40, '#d81e2c'], [70, '#8e3bd8']]) drawAt(c, Props.present, x + dx, y + 14, 1.05, 0, col); }
function drawLamp(c, t) { const l = G.lamp; if (l.st === 'gone') return; c.save(); c.translate(640, l.y); c.rotate(l.st === 'up' ? l.sw : .1); if (l.st === 'up') { c.strokeStyle = INK; c.lineWidth = 9; c.beginPath(); c.moveTo(0, -20); c.lineTo(0, 80); c.stroke(); c.strokeStyle = '#ffd23f'; c.lineWidth = 4; c.setLineDash([9, 5]); c.stroke(); c.setLineDash([]); } limb(c, -100, 92, 0, 160, 100, 92, 9, '#ffd23f', 4); limb(c, -55, 100, 0, 145, 55, 100, 8, '#ffd23f', 4); blob(c, 0, 128, 16, 18, '#ffd23f', 4); for (const x of [-100, -55, 0, 55, 100]) { const y = x === 0 ? 104 : Math.abs(x) > 60 ? 88 : 96; box(c, x - 6, y - 26, 12, 26, 3, '#fff', 3); c.fillStyle = '#ff9f1c'; c.beginPath(); c.ellipse(x, y - 36 + Math.sin(t * 13 + x) * 2, 5, 9, 0, 0, TAU); c.fill(); c.fillStyle = '#ffe9a8'; c.beginPath(); c.ellipse(x, y - 34, 2.5, 5, 0, 0, TAU); c.fill(); } c.restore(); }
function drawK(c, k) {
  if (k.how === 'gone') return; const s = scaleAt(k.z) * k.s, x = px(k), y = py(k.z), L = legs(k), hop = L === 1 && (k.st === 'walk' || k.st === 'flee') ? Math.abs(Math.sin(k.ph)) * 26 : 0; c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 0, 36 * s, 8 * s, 0, 0, TAU); c.fill();
  if (k.st === 'dead' && k.st_t > 1.35) c.globalAlpha = Math.max(0, (1.7 - k.st_t) / .35); c.scale(s, s); if (k.how === 'topple') c.rotate(easeOut(clamp(k.st_t / .35, 0, 1)) * 1.5); if (k.st === 'walk' && L === 2) c.rotate(Math.sin(k.ph) * .06); c.translate(0, sunk(k) - hop); if (k.st === 'grab') { const q = 1 + Math.sin(k.st_t * 20) * .03; c.scale(q, q); }
  if (k.shell) { c.save(); const u = Math.sin(k.ph); for (const d of [-1, 1]) blob(c, d * 16, -4 - Math.max(0, d * u) * 10, 13, 8, k.pal.belly, 3); if (k.type === 'gift') { drawAt(c, Props.present, 0, -10, 2.15, u * .05); } else { blob(c, 0, -34, 40, 34, '#fff', 4); blob(c, 0, -92, 29, 27, '#fff', 4); poly(c, [[0, -92], [34, -86], [0, -84]], '#ff8c1a', 3); box(c, -26, -126, 52, 9, 3, '#262238', 3); box(c, -17, -154, 34, 30, 3, '#262238', 3); for (const q of [-50, -34, -18]) blob(c, 0, q, 3.5, 3.5, INK, 0); limb(c, 34, -40, 50, -44, 56, -56 + Math.sin(k.t * 5) * 6, 8, k.pal.fur, 3); } c.save(); c.beginPath(); c.rect(-24, k.type === 'gift' ? -66 : -108, 48, 17); c.clip(); c.fillStyle = INK; c.fillRect(-24, k.type === 'gift' ? -66 : -108, 48, 17); eyes(c, -10, k.type === 'gift' ? -57 : -99, 20, 9, 'mean', k.pal.eye, k.t, Math.sin(k.t * 3) * 2); c.restore(); c.restore(); c.restore(); return; }
  const o = { parts: { head: k.parts.head > 0, al: k.parts.al > 0, ar: k.parts.ar > 0, ll: k.parts.ll > 0, lr: k.parts.lr > 0 }, ph: k.ph, t: k.t, pal: k.pal, holes: k.holes, m: k.m, mood: k.flash > 0 || k.st === 'dead' ? 'scared' : k.sad ? 'dazed' : k.cheese ? 'happy' : 'mean' };
  const body = () => { drawCatFront(c, o); if (k.boss && o.parts.head) { c.save(); c.translate(0, -90); c.beginPath(); c.moveTo(-30, -8); c.quadraticCurveTo(-34, 34, 0, 46 + Math.sin(k.t * 4) * 3); c.quadraticCurveTo(34, 34, 30, -8); c.quadraticCurveTo(0, 14, -30, -8); ink(c, '#fff', 3.5); c.restore(); } };
  if (k.m.flat) { const w = 1 + Math.sin(k.t * 22) * .12 * (k.m.wob || 0); c.scale(1.6 * w, .22 / w); body(); }
  else if (k.how === 'split') { const q = easeOut(clamp((k.st_t - .25) / .5, 0, 1)); for (const d of [-1, 1]) { c.save(); c.translate(d * q * 24, 0); c.rotate(d * q * .55); c.save(); c.beginPath(); c.rect(d < 0 ? -110 : 0, -180, 110, 200); c.clip(); body(); c.restore(); if (q > .02) { const top = o.parts.head ? -130 : -84; c.beginPath(); c.moveTo(0, top); c.quadraticCurveTo(-d * 13, (top - 24) / 2, 0, -24); c.closePath(); ink(c, flesh(), 2.5); c.fillStyle = boneC(); for (let y = top + 14; y < -30; y += 12) c.fillRect(-d * 5 - 3, y, 6, 5); } c.restore(); } }
  else body(); if (k.cheese) drawAt(c, Props.cheese, 0, -160, 1.2, Math.sin(k.t * 9) * .15); c.restore();
}
function drawSleigh(c, x, t) { const y = 520 + Math.sin(t * 20) * 5; c.save(); c.translate(x, y); for (let i = 0; i < 2; i++) { c.save(); c.translate(150 + i * 150, -30 + Math.sin(t * 22 + i * 2) * 12); limb(c, -30, 0, -34, 30, -46 + Math.sin(t * 30) * 14, 52, 9, '#8a5a34', 3); limb(c, 30, 0, 34, 30, 46 - Math.sin(t * 30) * 14, 52, 9, '#8a5a34', 3); blob(c, 0, -8, 48, 24, '#a9713c', 4); limb(c, 36, -18, 52, -40, 60, -50, 18, '#a9713c', 4); blob(c, 68, -56, 24, 15, '#a9713c', 4, .2); blob(c, 92, -52, 8, 8, '#ff2b2b', 3); c.strokeStyle = '#5b3524'; c.lineWidth = 6; c.beginPath(); c.moveTo(56, -68); c.lineTo(42, -104); c.moveTo(50, -86); c.lineTo(66, -98); c.stroke(); blob(c, 70, -62, 4, 5, INK, 0); c.restore(); }
  c.beginPath(); c.moveTo(-150, -110); c.quadraticCurveTo(-160, 20, -90, 24); c.lineTo(50, 24); c.quadraticCurveTo(100, 20, 96, -50); c.quadraticCurveTo(70, -20, 30, -34); c.lineTo(-90, -34); c.quadraticCurveTo(-120, -50, -150, -110); ink(c, '#d81e2c', 6); for (const q of [-90, 40]) limb(c, q, 22, q, 34, q, 46, 6, '#ffd23f', 3); limb(c, -150, 48, 0, 52, 120, 40, 7, '#ffd23f', 4); blob(c, -30, -78, 46, 48, '#d81e2c', 5); box(c, -76, -74, 92, 15, 3, INK, 0); blob(c, -26, -138, 28, 26, '#ffd9bd', 4); c.beginPath(); c.moveTo(-54, -138); c.quadraticCurveTo(-50, -84, -20, -88); c.quadraticCurveTo(8, -92, 2, -136); c.quadraticCurveTo(-24, -118, -54, -138); ink(c, '#fff', 4); eyes(c, -30, -146, 16, 6, 'x', '#fff', t, 1); hat(c, -28, -160, 1.4, 0, t); c.restore(); }
function hole(c) { c.save(); c.beginPath(); c.rect(-40, -40, W + 80, H + 80); c.moveTo(-10, H + 50); c.lineTo(28, 330); c.bezierCurveTo(60, -60, W - 60, -60, W - 28, 330); c.lineTo(W + 10, H + 50); c.closePath(); c.fillStyle = '#1a0f1c'; c.fill('evenodd'); c.strokeStyle = '#4a2a1a'; c.lineWidth = 16; c.stroke(); c.restore(); }
function draw(c) {
  const t = Stage.t; c.drawImage(bg, 0, 0, W, H); for (let i = 0; i < 7; i++) { const x = 594 + i * 15, h = 44 + Math.sin(t * 11 + i * 2) * 16; c.fillStyle = i % 2 ? '#ffd23f' : '#ff7b00'; c.beginPath(); c.moveTo(x - 10, 322); c.quadraticCurveTo(x - 10, 322 - h * .6, x, 322 - h); c.quadraticCurveTo(x + 10, 322 - h * .6, x + 10, 322); c.fill(); } garland(c, 0, 30, 640, 30, 26, 18, t); garland(c, 640, 30, W, 30, 26, 18, t); FX.drawDecal(c); drawBigTree(c, t);
  if (screen === 'title') { hole(c); return drawTitle(c, t); }
  const ks = G.cats.slice().sort((a, b) => b.z - a.z); for (const k of ks.filter(k => k.z > .5)) drawK(c, k); if (G.lamp.st === 'down') drawLamp(c, t); for (const k of ks.filter(k => k.z <= .5)) drawK(c, k); if (G.lamp.st !== 'down') drawLamp(c, t); FX.drawGibs(c);
  for (const q of G.ghosts) ghost(c, q.x, q.y, q.s, t); for (const p of G.gifts) { const y = p.yy || p.y; c.strokeStyle = INK; c.lineWidth = 2; for (const d of [-32, 0, 32]) { c.beginPath(); c.moveTo(p.x + d, y - 52); c.lineTo(p.x, y - 8); c.stroke(); } c.beginPath(); c.arc(p.x, y - 52, 38, Math.PI, 0); c.closePath(); ink(c, '#fff', 4); c.fillStyle = '#e3202f'; c.beginPath(); c.arc(p.x, y - 52, 36, Math.PI * 1.33, Math.PI * 1.66); c.lineTo(p.x, y - 53); c.fill(); drawAt(c, Props.present, p.x, y + 30, 1, Math.sin(p.t * 3) * .1, p.col); }
  for (const s of G.shots) { const u = s.t / s.T, x = lerp(s.x0, s.x, u), end = clamp((s.y - 200) / 260, .35, 1.4); if (s.k === 'axe') drawAt(c, Props.axe, x, lerp(s.y0, s.y, easeOut(u)), lerp(2.4, end, u), s.t * 34); else drawAt(c, Props.bomb, x, lerp(s.y0, s.y, u) - Math.sin(u * Math.PI) * 150, lerp(2.6, end, u), s.t * 9); }
  if (G.sleigh) drawSleigh(c, G.sleigh.x, t); FX.draw(c); hole(c);
  for (const l of G.lens) { c.globalAlpha = clamp((4 - l.t) / 1.5, 0, .85); c.fillStyle = l.col; c.beginPath(); c.arc(l.x, l.y, l.r, 0, TAU); c.fill(); c.fillRect(l.x - l.r * .3, l.y - l.t * 14 * l.r / 20, l.r * .6, l.t * 14 * l.r / 20); c.globalAlpha = 1; }
  for (let i = 0; i < 5; i++) if (i < G.cheese) drawAt(c, Props.cheese, 86 + i % 3 * 52 + (i > 2 ? 26 : 0), 676 - (i > 2 ? 36 : 0), 1.35);
  const A = watch && G.aim ? G.aim : { x: Input.mx, y: Input.my }, th = Math.max(0, G.throwT) / .16, hx = 640 + (A.x - 640) * .25; limb(c, hx + 40, 780, hx + 34, 720, hx + 10, 690 - th * 46, 26, MOU.fur, 5); blob(c, hx + 10, 684 - th * 46, 21, 19, '#ffd3dd', 5); if (th <= 0) drawAt(c, Props.axe, hx + 14, 662, 1.7, -.75 + (A.x - 640) * .0005);
  box(c, 1010, 632, 250, 74, 16, 'rgba(20,10,30,.8)', 4); drawAt(c, Props.bomb, 1052, 674, 1.05); txt(c, 'x' + G.bombs, 1104, 672, 34); txt(c, 'right-click', 1190, 660, 18, { fill: '#ffd9d9' }); txt(c, 'or SPACE', 1190, 684, 18, { fill: '#ffd9d9' });
  txt(c, String(G.score), 640, 34, 44, { fill: '#ffe45c' }); txt(c, 'best ' + Math.max(G.score, Store.get(BEST, 0)), 640, 68, 18, { fill: '#ffd9d9' }); if (G.rapid > 0) { box(c, 540, 86, 200, 14, 7, '#333', 3); box(c, 540, 86, 200 * G.rapid / 6, 14, 7, '#ff6bd6', 0); }
  if (G.banner) { const u = G.banner.t, k = u < .25 ? easeBack(u / .25) : u > 2 ? 1 - (u - 2) / .4 : 1; txt(c, G.banner.s, 640, 300, 110, { fill: '#ffe45c', sc: Math.max(.01, k) }); txt(c, G.banner.sub, 640, 385, 40, { sc: Math.max(.01, k) }); }
  if (G.over) { c.fillStyle = `rgba(60,5,15,${clamp(G.over.t, 0, .82)})`; c.fillRect(0, 0, W, H); if (G.over.t > .7) { txt(c, 'THEY ATE ALL THE CHEESE', 640, 210, 78, { fill: '#ffe45c' }); txt(c, `${G.score} points${G.over.best ? '   NEW BEST!' : ''}`, 640, 320, 60); txt(c, `${G.kills} cats ruined  ·  wave ${G.wave}`, 640, 395, 36, { fill: '#c9ffd9' }); txt(c, 'Click to go again      Esc for the menu', 640, 500, 32); } }
  cross(c, A.x, A.y, t);
}
function cross(c, x, y, t) { c.save(); c.translate(x, y); c.rotate(t * .8); for (const [col, w] of [[INK, 7], ['#fff', 3]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, C = Math.cos(a), S = Math.sin(a); c.moveTo(C * 7, S * 7); c.lineTo(C * 23, S * 23); c.moveTo(C * 17 - S * 5, S * 17 + C * 5); c.lineTo(C * 13, S * 13); c.lineTo(C * 17 + S * 5, S * 17 - C * 5); } c.stroke(); } c.restore(); c.fillStyle = '#ff2b2b'; c.beginPath(); c.arc(x, y, 3.5, 0, TAU); c.fill(); }
function drawTitle(c, t) {
  c.fillStyle = 'rgba(20,5,30,.55)'; c.fillRect(0, 0, W, H); drawK(c, { z: .22, s: 1.15, lx: -330, parts: { head: 1, al: 1, ar: 1, ll: 1, lr: 1 }, ph: t * 5, t, pal: CAT, holes: [{ x: 8, y: -52, r: .3 }], m: {}, st: 'walk', st_t: 0 });
  txt(c, 'SILENT NIGHT,', 640, 92, 88, { rot: -.02 }); txt(c, 'VIOLENT NIGHT', 640, 184, 104, { fill: '#ff5a5a', rot: .02 });
  box(c, 470, 262, 770, 340, 24, 'rgba(20,10,30,.85)', 5); const L = [['MOVE THE MOUSE', 'to aim'], ['LEFT CLICK', 'throw an axe (you have lots)'], ['RIGHT CLICK or SPACE', 'throw a bomb'], ['HIT PRESENTS', 'for bombs, Axe-o-matic or Santa'], ['HIT THE CHANDELIER', 'when they stand under it']]; L.forEach(([a, b], i) => { txt(c, a, 800, 304 + i * 46, 24, { fill: '#ffe45c', align: 'right' }); txt(c, b, 820, 304 + i * 46, 24, { align: 'left' }); }); txt(c, 'Bits come off. Cats keep coming. No arms, no cheese!', 850, 545, 26, { fill: '#c9ffd9' });
  txt(c, 'CLICK TO START', 640, 650, 50, { fill: '#ffe45c', sc: 1 + Math.sin(t * 5) * .04 }); cross(c, Input.mx, Input.my, t);
}
document.body.style.cursor = 'none';
Stage.boot({ update, draw, playing: () => screen === 'play' && !G.over }); if (watch) newGame();
