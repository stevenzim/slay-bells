'use strict';
/* SLAY BELLS - shared engine: canvas, input, sound, music, gore.
   Plain scripts, no build step, no network. Opens by double-click. */

const W = 1280, H = 720, TAU = Math.PI * 2, INK = '#1b1020';
const FONT = '"Marker Felt","Chalkboard SE","Comic Sans MS",fantasy';
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const pick = a => a[Math.random() * a.length | 0];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - (1 - t) ** 3;
const easeBack = t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;
const shuffle = a => { a = a.slice(); for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- saved settings ---------- */
const Store = {
  get(k, d) { try { const v = localStorage.getItem('slaybells.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('slaybells.' + k, JSON.stringify(v)); } catch { /* private window: play on */ } },
};
const Opt = { nice: Store.get('nice', false), mute: Store.get('mute', false) };

/* Where the other pages live. The one-file version keeps them all in itself and answers here instead. */
const goTo = p => { location.href = window.SLAY_PAGE ? window.SLAY_PAGE(p) : p; };
const fullScreen = () => { const d = document, e = d.documentElement; if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { const f = e.requestFullscreen || e.webkitRequestFullscreen, p = f && f.call(e); if (p && p.catch) p.catch(() => { }); } };
const RETURN = /Mac|iP/.test(navigator.platform || '') ? 'RETURN' : 'ENTER';

/* ---------- input ---------- */
const Input = {
  down: new Set(), hit: new Set(), mx: W / 2, my: H / 2, mdown: false, click: false, rclick: false, up: false, any: false,
  key(...c) { return c.some(k => this.down.has(k)); },
  pressed(...c) { return c.some(k => this.hit.has(k)); },
  endStep() { this.hit.clear(); this.click = this.rclick = this.up = this.any = false; },
};

/* ---------- stage: canvas, loop, shake, slow motion ---------- */
const Stage = {
  t: 0, shake: 0, freeze: 0, slow: 0, paused: false, scene: null, cv: null, c: null, k: 1,
  boot(scene) {
    this.scene = scene;
    const cv = this.cv = document.createElement('canvas'); document.body.appendChild(cv);
    this.c = cv.getContext('2d');
    const fit = () => {
      const s = Math.min(innerWidth / W, innerHeight / H), d = Math.min(devicePixelRatio || 1, 2);
      cv.style.width = W * s + 'px'; cv.style.height = H * s + 'px';
      cv.width = Math.round(W * s * d); cv.height = Math.round(H * s * d); this.k = cv.width / W;
    };
    addEventListener('resize', fit); fit();
    const pos = e => { const r = cv.getBoundingClientRect(); Input.mx = (e.clientX - r.left) / r.width * W; Input.my = (e.clientY - r.top) / r.height * H; };
    addEventListener('mousemove', pos);
    addEventListener('mousedown', e => { pos(e); Snd.init(); if (e.button === 2) Input.rclick = true; else { Input.click = Input.mdown = true; } Input.any = true; });
    addEventListener('mouseup', e => { pos(e); if (e.button !== 2) { Input.mdown = false; Input.up = true; } });
    addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey) return;
      if (/^(Arrow|Space|Tab|Slash|Quote)/.test(e.code)) e.preventDefault();
      Snd.init(); if (e.repeat) return;
      if (e.code === 'KeyM') { Opt.mute = !Opt.mute; Store.set('mute', Opt.mute); Snd.applyMute(); return; }
      if (e.code === 'KeyN') { Opt.nice = !Opt.nice; Store.set('nice', Opt.nice); FX.reset(); FX.toast(Opt.nice ? 'NICE MODE: he is only a stuffed toy' : 'NAUGHTY MODE: oh dear'); return; }
      if (!scene.isMenu) {
        if (this.paused && e.code === 'Escape') { if (scene.quit) { this.paused = false; scene.quit(); } else goTo('index.html'); return; }
        if (this.paused && e.code === 'KeyR') { if (scene.again) { this.paused = false; scene.again(); } else location.reload(); return; }
        const live = this.paused || !scene.playing || scene.playing(); if (e.code === 'Escape' && !live && !scene.quit) { goTo('index.html'); return; }
        if ((e.code === 'Escape' || e.code === 'KeyP') && live) { this.paused = !this.paused; return; }
      }
      Input.down.add(e.code); Input.hit.add(e.code); Input.any = true;
    });
    addEventListener('keyup', e => Input.down.delete(e.code));
    addEventListener('blur', () => { Input.down.clear(); Input.mdown = false; if (!scene.isMenu && scene.playing && scene.playing() && !(scene.party && scene.party())) this.paused = true; });
    let last = performance.now(), acc = 0;
    const frame = now => {
      acc += Math.min(.1, (now - last) / 1000); last = now;
      while (acc >= 1 / 60) { acc -= 1 / 60; this.step(1 / 60); }
      this.draw(); Music.tick(); requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  },
  step(dt) {
    FX.toastT -= dt;
    if (this.paused) { Input.endStep(); return; }
    this.shake = Math.max(0, this.shake - dt * 40);
    if (this.freeze > 0) { this.freeze -= dt; return; }        // hit-stop: keys pressed now are kept
    if (this.slow > 0) { this.slow -= dt; dt *= .35; }
    this.t += dt; this.scene.update(dt); FX.update(dt); Input.endStep();
  },
  draw() {
    const c = this.c; c.setTransform(this.k, 0, 0, this.k, 0, 0); c.lineJoin = c.lineCap = 'round';
    c.save();
    if (this.shake > 0) { const q = this.shake * .7, z = 1 + q / 300; c.translate(W / 2 + rnd(-1, 1) * q, H / 2 + rnd(-1, 1) * q); c.scale(z, z); c.translate(-W / 2, -H / 2); }
    this.scene.draw(c); c.restore();
    if (FX.toastT > 0) txt(c, FX.toastS, W / 2, 690, 30, { fill: '#ffe45c' });
    if (this.paused && this.scene.drawPaused) this.scene.drawPaused(c); else if (this.paused) {
      c.fillStyle = 'rgba(10,5,25,.78)'; c.fillRect(0, 0, W, H);
      txt(c, 'PAUSED', W / 2, 260, 110, { fill: '#ffe45c' });
      txt(c, 'P  carry on        R  start again        Esc  main menu', W / 2, 380, 34);
      txt(c, 'M  sound ' + (Opt.mute ? 'on' : 'off') + '        N  ' + (Opt.nice ? 'naughty' : 'nice') + ' mode', W / 2, 440, 28, { fill: '#bfe3ff' });
    }
  },
  hit(shake = 14, freeze = .07, slow = .25) { this.shake = Math.max(this.shake, shake); this.freeze = freeze; this.slow = slow; },
};

/* ---------- drawing helpers ---------- */
function txt(c, s, x, y, size, o = {}) {
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.sc) c.scale(o.sc, o.sc);
  c.font = `${o.w || 'bold'} ${size}px ${o.font || FONT}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (o.lw !== 0) { c.strokeStyle = o.stroke || INK; c.lineWidth = o.lw || Math.max(4, size * .2); c.strokeText(s, 0, 0); }
  c.fillStyle = o.fill || '#fff'; c.fillText(s, 0, 0); c.restore();
}
function ink(c, fill, lw = 3.5) { if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.stroke(); } }
function blob(c, x, y, rx, ry, fill, lw = 3.5, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); ink(c, fill, lw); }
function poly(c, pts, fill, lw = 3.5) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); ink(c, fill, lw); }
function box(c, x, y, w, h, r, fill, lw = 3.5) { c.beginPath(); c.roundRect(x, y, w, h, r); ink(c, fill, lw); }
function limb(c, x1, y1, qx, qy, x2, y2, w, fill, lw = 3.5) {
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(qx, qy, x2, y2);
  c.strokeStyle = INK; c.lineWidth = w + lw * 2; c.stroke(); c.strokeStyle = fill; c.lineWidth = w; c.stroke();
}
function keycap(c, x, y, label, w = 46) { box(c, x - w / 2, y - 23, w, 46, 9, '#fff', 3); box(c, x - w / 2 + 4, y - 21, w - 8, 36, 7, '#e8ecf5', 0); txt(c, label, x, y - 3, label.length > 1 ? 18 : 24, { fill: INK, lw: 0 }); }
function offscreen(paint, k = 2, w = W, h = H) { const o = document.createElement('canvas'); o.width = w * k; o.height = h * k; const c = o.getContext('2d'); c.scale(k, k); c.lineJoin = c.lineCap = 'round'; paint(c); return o; }
function snowfall(c, t, n = 90, x0 = 0, y0 = 0, w = W, h = H) {
  c.fillStyle = '#fff';
  for (let i = 0; i < n; i++) { const sp = 22 + i * 7 % 40, x = x0 + (i * 137.5 + Math.sin(t + i) * 14 + w) % w, y = y0 + (i * 71.3 + t * sp) % h; c.globalAlpha = .4 + i % 5 * .12; c.beginPath(); c.arc(x, y, 1.4 + i % 3, 0, TAU); c.fill(); }
  c.globalAlpha = 1;
}
const BULBS = ['#ff3b3b', '#ffd23f', '#3bd16f', '#4aa8ff', '#ff6bd6'];
function garland(c, x1, y1, x2, y2, sag, n, t) {
  c.strokeStyle = '#14532d'; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2); c.stroke();
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = (1 - u) ** 2 * x1 + 2 * (1 - u) * u * (x1 + x2) / 2 + u * u * x2, y = (1 - u) ** 2 * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag * 2) + u * u * y2;
    const on = Math.sin(t * 4 + i * 1.9) > -.2; c.fillStyle = BULBS[i % 5]; c.globalAlpha = on ? 1 : .35;
    if (on) { c.globalAlpha = .28; c.beginPath(); c.arc(x, y + 6, 11, 0, TAU); c.fill(); c.globalAlpha = 1; } c.beginPath(); c.ellipse(x, y + 6, 4, 6, 0, 0, TAU); c.fill(); c.globalAlpha = 1;
  }
}

/* ---------- sound: everything is synthesised, no files ---------- */
const Snd = {
  ac: null, out: null, nb: null,
  init() {
    if (this.ac) { if (this.ac.state === 'suspended') this.ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    this.build(new AC());
  },
  build(ac) {
    this.ac = ac; const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 8;
    this.out = ac.createGain(); this.out.gain.value = Opt.mute ? 0 : .6; this.out.connect(comp); comp.connect(ac.destination);
    this.nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = this.nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  },
  applyMute() { if (this.out) this.out.gain.value = Opt.mute ? 0 : .6; FX.toast(Opt.mute ? 'Silent night (sound off)' : 'Sound on'); },
  env(g, t, d, v, a = .005) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(v * .06, t + Math.max(a + .01, d * .85)); g.gain.linearRampToValueAtTime(0, t + Math.max(a + .02, d)); },
  tone(f, d, o = {}) {
    if (!this.ac) return; const ac = this.ac, t = (o.when || ac.currentTime) + (o.at || 0), osc = ac.createOscillator(), g = ac.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t);
    if (o.path) o.path.forEach(([u, hz]) => osc.frequency.linearRampToValueAtTime(hz, t + u * d)); else if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + d);
    if (o.vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.vib[0]; lg.gain.value = o.vib[1]; l.connect(lg); lg.connect(osc.frequency); l.start(t); l.stop(t + d); }
    let node = osc; if (o.bp) { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = o.bp; b.Q.value = o.q || 2; osc.connect(b); node = b; }
    this.env(g, t, d, (o.v || .25) * (o.bp ? 1.5 : 1) * (o.when ? .8 : 1.25), o.a); node.connect(g); g.connect(this.out); osc.start(t); osc.stop(t + d + .02);
  },
  noise(d, o = {}) {
    if (!this.ac) return; const ac = this.ac, t = (o.when || ac.currentTime) + (o.at || 0), s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = this.nb; s.loop = true; f.type = o.type || 'lowpass'; f.frequency.setValueAtTime(o.f || 1000, t); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d); f.Q.value = o.q || 1;
    this.env(g, t, d, (o.v || .3) * (o.type === 'bandpass' ? 2.6 : 1) * (o.when ? .8 : 1), o.a); s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random()); s.stop(t + d + .02);
  },
};
const Sfx = {
  boom() { Snd.noise(1.1, { f: 1400, to: 50, v: .9 }); Snd.tone(130, .7, { to: 28, v: .8 }); Snd.noise(.12, { type: 'highpass', f: 2500, v: .4 }); },
  chop() { Snd.noise(.07, { type: 'highpass', f: 3000, v: .5 }); Snd.tone(240, .14, { type: 'square', to: 60, v: .35 }); Sfx.splat(.06); },
  splat(at = 0) { Snd.noise(.24, { type: 'bandpass', f: 900, to: 220, q: 1.4, v: .95, at }); Snd.noise(.2, { type: 'bandpass', f: 420, to: 1300, q: 2.2, v: .8, at: at + .07 }); },
  whoosh() { Snd.noise(.22, { type: 'bandpass', f: 500, to: 2200, q: 1.4, v: .6, a: .06 }); },
  yowl() { const p = rnd(.85, 1.2); for (const [bp, v] of [[950, .8], [2100, .5]]) Snd.tone(420 * p, .85, { type: 'sawtooth', path: [[.15, 900 * p], [.45, 1050 * p], [1, 330 * p]], bp, q: 2.5, v, vib: [9, 45], a: .04 }); },
  meow() { for (const [bp, v] of [[800, .5], [1700, .3]]) Snd.tone(380, .5, { type: 'sawtooth', path: [[.3, 680], [1, 340]], bp, q: 3, v, a: .05 }); },
  hiss() { Snd.noise(.5, { type: 'highpass', f: 3800, v: .22, a: .05 }); },
  laugh() { for (let i = 0; i < 7; i++) { const f = 1150 - i * 55 + rnd(-30, 30); Snd.tone(f, .1, { type: 'triangle', path: [[.3, f * 1.35], [1, f * .8]], v: .3, at: i * .12 }); Snd.noise(.05, { type: 'bandpass', f: 3000, q: 2, v: .07, at: i * .12 }); } },
  squeak() { Snd.tone(1500, .13, { type: 'triangle', path: [[.4, 2500], [1, 1700]], v: .5 }); },
  eek() { Snd.tone(1400, .55, { type: 'triangle', path: [[.2, 2700], [1, 1200]], vib: [16, 150], v: .3 }); },
  hop() { Snd.tone(330, .16, { type: 'triangle', to: 760, v: .3 }); },
  boing() { Snd.tone(170, .55, { type: 'triangle', path: [[.15, 420], [.3, 200], [.45, 380], [.6, 220], [.8, 330], [1, 240]], v: .35 }); },
  whistle(d = .9) { Snd.tone(1900, d, { path: [[1, 420]], v: .2, a: .05 }); },
  zap() { for (let i = 0; i < 9; i++) { Snd.tone(rnd(80, 130), .07, { type: 'sawtooth', v: .2, at: i * .1 }); Snd.noise(.05, { type: 'highpass', f: 4200, v: .2, at: i * .1 }); } },
  crunch() { for (let i = 0; i < 5; i++) { Snd.noise(.08, { type: 'bandpass', f: rnd(700, 1700), q: 1.5, v: .5, at: i * .2 }); Snd.tone(100, .07, { type: 'square', to: 50, v: .16, at: i * .2 }); } },
  burp() { Snd.tone(95, .6, { type: 'sawtooth', path: [[.3, 135], [1, 60]], bp: 420, q: 1.5, v: .9, vib: [28, 26] }); },
  raspberry() { Snd.tone(115, .55, { type: 'sawtooth', path: [[.5, 90], [1, 70]], bp: 520, q: 1, v: .7, vib: [36, 40] }); },
  bell() { [2093, 2637, 3136].forEach((f, i) => Snd.tone(f, .5, { v: .1, at: i * .05 })); },
  ding() { Snd.tone(1318, .5, { v: .2 }); Snd.tone(1976, .6, { v: .14, at: .09 }); },
  chain() { Snd.tone(rnd(85, 110), .1, { type: 'sawtooth', v: .3 }); Snd.noise(.09, { type: 'bandpass', f: 1700, q: 1, v: .16 }); },
  freeze() { [2600, 3100, 3700, 4400].forEach((f, i) => Snd.tone(f, .3, { v: .07, at: i * .05 })); Snd.noise(.5, { type: 'highpass', f: 5000, v: .15 }); },
  shatter() { for (let i = 0; i < 10; i++) Snd.tone(rnd(1800, 5200), .18, { v: .09, at: i * .025 }); Snd.noise(.35, { type: 'highpass', f: 3500, v: .4 }); },
  thud() { Snd.tone(95, .3, { to: 32, v: .9 }); Snd.noise(.16, { f: 420, v: .6 }); },
  fire() { Snd.noise(.8, { f: 700, to: 2600, v: .45, a: .1 }); },
  bones() { for (let i = 0; i < 9; i++) Snd.tone(rnd(500, 1100), .05, { type: 'square', v: .14, at: i * .06 + rnd(.02) }); },
  tada() { [[523, 0], [659, 0], [784, 0], [523, .16], [659, .16], [784, .16], [1046, .16]].forEach(([f, at]) => Snd.tone(f, at ? .8 : .13, { type: 'sawtooth', v: .1, at })); },
  wahwah() { [311, 294, 277, 262].forEach((f, i) => Snd.tone(f, i === 3 ? 1.1 : .3, { type: 'sawtooth', bp: 700, q: 1, v: .5, at: i * .34, vib: [6, i === 3 ? 14 : 4] })); },
  hoho() { for (let i = 0; i < 3; i++) for (const bp of [450, 800]) Snd.tone(150 - i * 8, .24, { type: 'sawtooth', path: [[.3, 165 - i * 8], [1, 105]], bp, q: 3, v: .7, at: i * .3, a: .03 }); },
  click() { Snd.tone(900, .06, { type: 'square', v: .16 }); },
};

/* ---------- music: public-domain carols on a toy orchestra ---------- */
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = n => { const m = /^([A-G])([#b]?)(\d)$/.exec(n); return m ? NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12 : null; };
const parseTune = s => s.trim().split(/\s+/).filter(x => x !== '|').map(x => { const [n, d] = x.split(':'); return [midi(n), d ? +d : 1]; });
const chordOf = s => { const m = /^([A-G][#b]?)(m?)$/.exec(s), r = midi(m[1] + '2'); return [r, r + (m[2] ? 15 : 16), r + 19]; };
const Songs = {
  jingle: { bpm: 190, bar: 4, mel: `E5 E5 E5:2 | E5 E5 E5:2 | E5 G5 C5:1.5 D5:.5 | E5:4 | F5 F5 F5:1.5 F5:.5 | F5 E5 E5 E5:.5 E5:.5 | E5 D5 D5 E5 | D5:2 G5:2 |
    E5 E5 E5:2 | E5 E5 E5:2 | E5 G5 C5:1.5 D5:.5 | E5:4 | F5 F5 F5:1.5 F5:.5 | F5 E5 E5 E5:.5 E5:.5 | G5 G5 F5 D5 | C5:4 |
    G4 E5 D5 C5 | G4:3 G4:.5 G4:.5 | G4 E5 D5 C5 | A4:4 | A4 F5 E5 D5 | B4:4 | G5 G5 F5 D5 | E5:4 |
    G4 E5 D5 C5 | G4:4 | G4 E5 D5 C5 | A4:3 A4 | A4 F5 E5 D5 | G5 G5 G5 G5 | A5 G5 F5 D5 | C5:2 G5:2`,
    ch: 'C C C C F C D G C C C C F C G C C C C F F G G C C C C F F G G C' },
  bells: { bpm: 186, bar: 3, mel: `Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 | Bb4 A4:.5 Bb4:.5 G4 |
    D5 C5:.5 D5:.5 Bb4 | D5 C5:.5 D5:.5 Bb4 | D5 C5:.5 D5:.5 Bb4 | D5 C5:.5 D5:.5 Bb4 | Bb5 A5:.5 Bb5:.5 G5 | Bb5 A5:.5 Bb5:.5 G5 | Bb5 A5:.5 Bb5:.5 G5 | Bb5 A5:.5 Bb5:.5 G5`,
    ch: 'Gm F Eb D Gm F Eb D Gm F Eb D Gm F Eb D' },
  wish: { bpm: 176, bar: 3, mel: `G4 | C5 C5:.5 D5:.5 C5:.5 B4:.5 | A4 A4 A4 | D5 D5:.5 E5:.5 D5:.5 C5:.5 | B4 G4 G4 | E5 E5:.5 F5:.5 E5:.5 D5:.5 | C5 A4 G4:.5 G4:.5 | A4 D5 B4 | C5:2 G4 |
    C5 C5 C5 | B4:2 B4 | C5 B4 A4 | G4:2 D5 | E5 D5 C5 | G5 G4 G4:.5 G4:.5 | A4 D5 B4 | C5:2`, pick: 1, ch: 'C F D G E Am F C C G Am G C C F C' },
  sugar: { bpm: 104, bar: 2, mel: `G5:.25 E5:.25 G5:.5 F#5:.5 D#5:.5 | E5:.5 D5:.25 D5:.25 D5:.5 C#5:.25 C#5:.25 | C#5:.5 C5:.25 C5:.25 C5:.5 B4:.25 E5:.25 | C5:.25 E5:.25 B4:1.5 |
    G4:.25 E4:.25 G4:.5 F#4:.5 C5:.5 | B4:.5 G5:.25 G5:.25 G5:.5 F#5:.25 F#5:.25 | F#5:.5 E5:.25 E5:.25 E5:.5 D#5:.25 F#5:.25 | E5:.25 F#5:.25 D#5:1.5`, ch: 'Em Em Am B Em Em Am B' },
};
for (const s of Object.values(Songs)) { s.mel = parseTune(s.mel); s.ch = s.ch.split(' ').map(chordOf); s.len = s.ch.length * s.bar; }
const Music = {
  song: null, rate: 1, next: 0, beat: 0, ev: [], i: 0,
  play(name, rate = 1) {
    this.rate = rate; if (this.name === name) return; this.name = name; const s = this.song = Songs[name]; if (!s) return;
    const ev = []; let b = s.pick ? -s.pick : 0;
    for (const [n, d] of s.mel) { ev.push([b, 'm', n, d]); b += d; }
    s.ch.forEach((ch, k) => { const b0 = k * s.bar; ev.push([b0, 'b', ch[0], 1]); for (let j = 1; j < s.bar; j++) if (s.bar === 4 && j === 2) ev.push([b0 + j, 'b', ch[2] - 12, 1]); else ev.push([b0 + j, 'c', ch, .5]); for (let j = 0; j < s.bar; j++) ev.push([b0 + j, 's', 0, 0]); });
    this.ev = ev.map(e => [(e[0] + s.len) % s.len, ...e.slice(1)]).sort((a, b) => a[0] - b[0]); this.i = 0; this.beat = 0; this.next = 0;
  },
  stop() { this.song = null; this.name = null; },
  tick() {
    const ac = Snd.ac; if (!ac || !this.song || Stage.paused || ac.state !== 'running') { this.next = 0; return; }
    if (!this.next || this.next < ac.currentTime - .3) this.next = ac.currentTime + .08;
    const spb = 60 / this.song.bpm / this.rate;
    for (; ;) {
      const e = this.ev[this.i]; let db = e[0] - this.beat; if (db < 0) db += this.song.len;
      const when = this.next + db * spb; if (when > ac.currentTime + .2) break;
      this.next = when; this.beat = e[0]; this.i = (this.i + 1) % this.ev.length;
      const hz = m => 440 * 2 ** ((m - 69) / 12);
      if (e[1] === 'm') { Snd.tone(hz(e[2]), Math.max(.12, e[3] * spb * .95), { when, type: 'square', v: .055 }); Snd.tone(hz(e[2] + 12), .35, { when, v: .05 }); }
      else if (e[1] === 'b') Snd.tone(hz(e[2]), .26, { when, type: 'triangle', v: .2 });
      else if (e[1] === 'c') for (const n of e[2]) Snd.tone(hz(n + 12), .1, { when, type: 'triangle', v: .05 });
      else Snd.noise(.06, { when, type: 'highpass', f: 7500, v: .06 });
    }
  },
};

/* ---------- gore (or stuffing and sweets, in Nice mode) ---------- */
const CANDY = ['#ff5d8f', '#ffd166', '#2ddc97', '#4cc9f0', '#ffffff'];
const gore = () => Opt.nice ? pick(CANDY) : pick(['#d3121f', '#b30d18', '#e8283a', '#8f0a12']);
const FX = {
  p: [], g: [], w: [], r: [], toastS: '', toastT: 0, floorAt: () => H - 20, decal: null, dc: null,
  toast(s) { this.toastS = s; this.toastT = 1.8; },
  reset() { this.p = []; this.g = []; this.w = []; this.r = []; if (this.decal) this.dc.clearRect(0, 0, W, H); },
  initDecal() { this.decal = document.createElement('canvas'); this.decal.width = W; this.decal.height = H; this.dc = this.decal.getContext('2d'); },
  splat(x, y, r, col = gore(), sq = .35) {
    if (!this.decal) this.initDecal(); const c = this.dc; c.fillStyle = col; c.globalAlpha = .9;
    c.beginPath(); c.ellipse(x, y, r, r * sq, 0, 0, TAU); c.fill();
    for (let i = 0; i < 4; i++) { const a = rnd(TAU), d = rnd(r, r * 1.9), q = rnd(1, r * .35); c.beginPath(); c.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * sq, q, q * Math.max(sq, .5), 0, 0, TAU); c.fill(); }
    c.globalAlpha = 1;
  },
  wall(x, y, r = 30) { if (r <= 0) return; for (let i = 0; i < 9 + r / 7; i++) { const a = rnd(TAU), d = Math.sqrt(Math.random()) * r, q = rnd(3, Math.min(24, 5 + r * .2)), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d, col = gore(); this.splat(X, Y, q, col, .85); if (q > 8 && !Opt.nice) { const h = rnd(20, 90), c = this.dc; c.fillStyle = col; c.beginPath(); c.roundRect(X - q * .2, Y, q * .4, h, q * .2); c.fill(); c.beginPath(); c.arc(X, Y + h, q * .3, 0, TAU); c.fill(); } } },
  blood(x, y, n = 20, o = {}) {
    for (let i = 0; i < n; i++) {
      const a = o.dir !== undefined ? o.dir + rnd(-1, 1) * (o.spread ?? .5) : rnd(TAU), v = rnd(.3, 1) * (o.v || 420);
      this.p.push({ k: 'b', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.lift || 0), r: rnd(2, o.r || 6) * (o.s || 1), col: gore(), fl: o.floor ?? this.floorAt(x, y), g: 1300 * (o.s || 1), rot: rnd(TAU) });
    }
    if (this.p.length > 900) this.p.splice(0, this.p.length - 900);
  },
  puff(x, y, n = 10, o = {}) { for (let i = 0; i < n; i++) { const a = rnd(TAU), v = rnd(o.v || 120); this.p.push({ k: 's', x: x + rnd(-8, 8), y: y + rnd(-8, 8), vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 30), r: rnd(6, o.r || 20), col: o.col || pick(['#555', '#777', '#3b3b3b']), life: rnd(.4, 1), age: 0 }); } },
  spark(x, y, n = 10, col, v = 380) { for (let i = 0; i < n; i++) { const a = rnd(TAU), q = rnd(.3, 1) * v; this.p.push({ k: 'z', x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q, r: rnd(2, 4), col: col || pick(BULBS), life: rnd(.3, .9), age: 0 }); } },
  gib(kind, x, y, o = {}) { this.g.push({ kind, x, y, vx: o.vx ?? rnd(-330, 330), vy: o.vy ?? rnd(-720, -260), rot: rnd(TAU), vr: o.vr ?? rnd(-12, 12), s: o.s || 1, fl: o.floor ?? this.floorAt(x, y), age: 0, life: o.life || 6, n: 0, drip: o.drip ?? true, trail: 0, data: o.data }); if (this.g.length > 90) this.g.shift(); },
  gibs(kind, x, y, n = 10, o = {}) {
    const set = Opt.nice ? ['candy', 'cane', 'stuffing', 'bauble', 'ginger', 'stuffing', 'candy', 'cane'] : ['arm', 'leg', 'eye', 'eye', 'guts', 'bone', 'steak', 'ribs', 'tail', 'arm', 'leg', 'bone'];
    for (let i = 0; i < n; i++) this.gib(set[i % set.length], x + rnd(-15, 15), y + rnd(-25, 10), { ...o, vx: o.vx !== undefined ? o.vx + rnd(-200, 200) : undefined, vy: o.vy !== undefined ? o.vy + rnd(-150, 150) : undefined, s: (o.s || 1) * (kind === 'mouse' ? .6 : 1) });
  },
  word(s, x, y, o = {}) { this.w.push({ s, x: clamp(x, 130, W - 130), y: clamp(y, 60, H - 40), age: 0, life: o.life || 1.1, size: o.size || 44, col: o.col || pick(['#ffe45c', '#ff6b6b', '#7dfc9a', '#8fd3ff']), rot: o.rot ?? rnd(-.15, .15), still: o.still }); if (this.w.length > 8) this.w.shift(); },
  ring(x, y, r = 130, col = '#fff3b0') { this.r.push({ x, y, r, age: 0, col }); },
  boom(x, y, r = 130, o = {}) { Sfx.boom(); this.ring(x, y, r); this.puff(x, y, 22, { v: r * 2.2, r: 34, up: 60 }); this.puff(x, y, 14, { v: r * 1.6, r: 26, col: '#ff9f1c' }); this.spark(x, y, 24, '#ffd23f', r * 5); Stage.hit(o.shake || 20, .06, .15); },
  update(dt) {
    for (const p of this.p) {
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.k === 'b') { p.vy += p.g * dt; p.rot += dt * 9; if (p.y >= p.fl && p.vy > 0) { p.dead = 1; if (Math.random() < .6) this.splat(p.x, p.fl + rnd(-1, 4), p.r * 1.7, p.col); } }
      else { p.age += dt; const d = p.k === 's' ? .94 : .97; p.vx *= d; p.vy *= d; if (p.k === 's') { p.r += dt * 22; p.vy -= 40 * dt; } if (p.age > p.life) p.dead = 1; }
    }
    this.p = this.p.filter(p => !p.dead);
    for (const g of this.g) {
      g.age += dt; if (g.rest) continue; g.vy += 1500 * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.rot += g.vr * dt;
      if (g.x < 15 || g.x > W - 15) { g.vx *= -.6; g.x = clamp(g.x, 15, W - 15); }
      if (g.drip && (g.trail += dt) > .05 && g.n < 2) { g.trail = 0; this.p.push({ k: 'b', x: g.x, y: g.y, vx: g.vx * .3, vy: g.vy * .3, r: rnd(1.5, 4) * g.s, col: gore(), fl: g.fl, g: 1300, rot: 0 }); }
      const R = (/Head|Face|skull/.test(g.kind) ? 23 : 6) * g.s; if (g.y > g.fl - R && g.vy > 0) { g.y = g.fl - R; g.vy *= -.42; g.vx *= .6; g.vr *= .5; if (g.n++ < 2) { this.splat(g.x, g.fl, rnd(6, 13) * g.s); if (g.n === 1 && Math.random() < .3) Sfx.splat(); } if (g.n > 3) g.rest = 1; }
    }
    this.g = this.g.filter(g => g.age < g.life);
    for (const w of this.w) { w.age += dt; if (!w.still) w.y -= 36 * dt; } this.w = this.w.filter(w => w.age < w.life);
    for (const r of this.r) r.age += dt * 3.2; this.r = this.r.filter(r => r.age < 1);
  },
  drawDecal(c) { if (this.decal) c.drawImage(this.decal, 0, 0, W, H); },
  drawGibs(c) { for (const g of this.g) { c.save(); c.globalAlpha = clamp((g.life - g.age) * 2, 0, 1); c.translate(g.x, g.y); c.rotate(g.rot); c.scale(g.s, g.s); (Gibs[g.kind] || Gibs.bone)(c, g.data); c.restore(); } },
  draw(c) {
    for (const p of this.p) {
      if (p.k === 'b') { c.fillStyle = p.col; if (Opt.nice) { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); c.restore(); } else { c.beginPath(); c.ellipse(p.x, p.y, p.r, p.r * (1 + Math.min(1.2, Math.abs(p.vy) / 700)), Math.atan2(p.vy, p.vx) + Math.PI / 2, 0, TAU); c.fill(); } }
      else { c.globalAlpha = clamp(1 - p.age / p.life, 0, 1) * (p.k === 's' ? .75 : 1); c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); c.globalAlpha = 1; }
    }
    for (const r of this.r) { c.globalAlpha = 1 - r.age; c.strokeStyle = r.col; c.lineWidth = 26 * (1 - r.age); c.beginPath(); c.arc(r.x, r.y, r.r * easeOut(r.age), 0, TAU); c.stroke(); if (r.age < .25) { c.fillStyle = '#fff'; c.beginPath(); c.arc(r.x, r.y, r.r * .7, 0, TAU); c.fill(); } c.globalAlpha = 1; }
    for (const w of this.w) { const k = w.age < .16 ? easeBack(w.age / .16) : 1; c.globalAlpha = clamp((w.life - w.age) * 4, 0, 1); txt(c, w.s, w.x, w.y, w.size, { fill: w.col, rot: w.rot, sc: Math.max(.01, k) }); c.globalAlpha = 1; }
  },
};
