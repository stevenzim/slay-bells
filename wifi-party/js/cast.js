'use strict';
/* The cast: Mangles the cat, Gouda the mouse, their insides, and the weapons.
   Every injury is a modifier (flat, burnt, split, frozen, skel, ...) so they stack in any order. */

const CAT = { fur: '#f28c28', dark: '#c4600f', belly: '#ffe2b3', eye: '#fff48a', nose: '#ff7b9c' };
const MOU = { fur: '#cbbfe0', dark: '#9d8cbd', belly: '#f5effc', eye: '#ffffff', nose: '#ff5d7a' };
const KID = { fur: '#8f97a8', dark: '#5c6475', belly: '#e6eaf2', eye: '#c8ff9a', nose: '#ff7b9c' };
const FAT = { fur: '#5a4a6b', dark: '#3a2d49', belly: '#cdb9e0', eye: '#ffcf5c', nose: '#ff7b9c' };
const ASH = { fur: '#2c2729', dark: '#171315', belly: '#3d3639', eye: '#ffffff', nose: '#1b1718' };
const ICE = { fur: '#8fc7ea', dark: '#5a9cc9', belly: '#d8f0fc', eye: '#eefaff', nose: '#7fb4d6' };
const pal = (base, m) => m.frozen ? ICE : m.burnt ? ASH : m.green ? { ...base, fur: '#a8c23a', dark: '#6f8a1e', belly: '#e6f0a8' } : m.nog ? { ...base, fur: '#f4d690', dark: '#cfa658', belly: '#fff6dc' } : base;
const flesh = () => Opt.nice ? '#fff4fa' : '#c4121f';
const boneC = () => Opt.nice ? '#ff9cc4' : '#fff7e6';

function hat(c, x, y, s, rot, t, col = '#d81e2c', burnt) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const w = Math.sin(t * 6) * 3; if (burnt) col = '#3a2226';
  c.beginPath(); c.moveTo(-19, 0); c.quadraticCurveTo(-14, -30, -4 , -34); c.quadraticCurveTo(-24, -36, -32, -14 + w); c.quadraticCurveTo(-24, -26, -14, -24); c.quadraticCurveTo(4, -40, 19, 0); c.closePath(); ink(c, col, 3.2);
  blob(c, -32, -11 + w, 7, 7, burnt ? '#777' : '#fff', 3); box(c, -23, -6, 46, 11, 5.5, burnt ? '#8a8a8a' : '#fff', 3); c.restore();
}
function eyes(c, x, y, gap, r, mood, col, t, look = 2) {
  for (const i of [0, 1]) {
    const ex = x + i * gap, rr = r * (i ? .92 : 1);
    if (mood === 'dead') { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.moveTo(ex - 6, y - 6); c.lineTo(ex + 6, y + 6); c.moveTo(ex + 6, y - 6); c.lineTo(ex - 6, y + 6); c.stroke(); continue; }
    if (mood === 'blink') { c.strokeStyle = INK; c.lineWidth = 3.5; c.beginPath(); c.moveTo(ex - rr * .8, y); c.lineTo(ex + rr * .8, y); c.stroke(); continue; }
    if (mood === 'happy') { c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(ex, y + 3, rr * .8, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); continue; }
    const big = mood === 'scared' ? 1.28 : 1; blob(c, ex, y, rr * .84 * big, rr * big, col, 3);
    if (mood === 'dazed') { c.strokeStyle = INK; c.lineWidth = 2.2; c.beginPath(); for (let a = 0; a < 12; a += .4) { const q = a * rr * .06; c.lineTo(ex + Math.cos(a + t * 9) * q, y + Math.sin(a + t * 9) * q); } c.stroke(); continue; }
    c.fillStyle = INK; c.beginPath(); if (mood === 'scared') c.arc(ex + look * .5, y, 2.2, 0, TAU); else c.ellipse(ex + look, y + 1, rr * .28, rr * .6, 0, 0, TAU); c.fill();
  }
  if (mood === 'mean') { c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x - r, y - r * 1.25); c.lineTo(x + r * .75, y - r * .6); c.moveTo(x + gap + r, y - r * 1.25); c.lineTo(x + gap - r * .55, y - r * .6); c.stroke(); }
}
function catHead(c, m, P, t, mood) {
  // side-on, looking right, centred on (0,0)
  for (const [a, b] of [[-21, -5], [5, 20]]) { poly(c, [[a, -14], [(a + b) / 2 - 3, -42], [b, -17]], P.fur); poly(c, [[a + 5, -17], [(a + b) / 2 - 2, -33], [b - 4, -19]], m.burnt ? ASH.dark : '#ffb3c1', 0); }
  blob(c, 0, 0, 29, 26, P.fur); c.fillStyle = P.dark; for (const y of [-6, 3, 12]) { c.beginPath(); c.moveTo(-28, y - 3); c.lineTo(-14, y); c.lineTo(-28, y + 3); c.fill(); }
  const open = mood === 'mean' || mood === 'scared' || mood === 'chomp';
  if (open) { const g = mood === 'chomp' ? 6 + Math.abs(Math.sin(t * 14)) * 12 : 13; c.beginPath(); c.moveTo(2, 8); c.quadraticCurveTo(14, 10 + g * 2, 27, 7); c.closePath(); ink(c, '#6b0f1a', 3); c.fillStyle = '#fff'; for (const x of [6, 12, 18]) { c.beginPath(); c.moveTo(x, 9); c.lineTo(x + 5, 9); c.lineTo(x + 2.5, 16); c.fill(); } }
  blob(c, 15, 6, 14, 8, P.belly, 3); blob(c, 26, 1, 5, 4, P.nose, 2.5);
  c.strokeStyle = m.burnt ? '#888' : INK; c.lineWidth = 1.6; c.beginPath(); for (const d of [-4, 1, 6]) { c.moveTo(12, 5 + d * .4); c.lineTo(-8, 5 + d * 1.6); c.moveTo(20, 7 + d * .4); c.lineTo(40, 6 + d * 1.7); } c.stroke();
  if (mood === 'dead' || mood === 'dazed') { c.beginPath(); c.ellipse(20, 17, 5, 9, .2, 0, TAU); ink(c, '#ff6b8a', 2.5); }
  eyes(c, 3, -7, 15, 9.5, mood, P.eye, t, 2.5);
  if (!m.nohat) hat(c, -5, -22, .95, -.18, t, P.hat || '#d81e2c', m.burnt);
}
function skull(c) { for (const [a, b] of [[-20, -5], [4, 18]]) poly(c, [[a, -12], [(a + b) / 2 - 3, -36], [b, -15]], boneC(), 3); blob(c, 0, -2, 25, 21, boneC()); box(c, 0, 9, 24, 12, 3, boneC(), 3); c.fillStyle = INK; for (const x of [3, 17]) { c.beginPath(); c.ellipse(x, -4, 6, 7, 0, 0, TAU); c.fill(); } c.beginPath(); c.moveTo(22, 6); c.lineTo(26, 2); c.lineTo(28, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); for (const x of [6, 12, 18]) { c.moveTo(x, 9); c.lineTo(x, 20); } c.stroke(); }
function boneLine(c, x1, y1, x2, y2) { c.strokeStyle = INK; c.lineWidth = 10; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = boneC(); c.lineWidth = 5; c.stroke(); }
function skeleton(c, o) {
  const s = Math.sin(o.ph || 0) * 15, t = o.t || 0; boneLine(c, -14, -36, -42, -52); boneLine(c, -42, -52, -44, -82 + Math.sin(t * 5) * 5);
  boneLine(c, -4, -34, -4 - s, -4); boneLine(c, 5, -34, 5 + s, -4); boneLine(c, 0, -36, 3, -70);
  c.strokeStyle = INK; for (const y of [-66, -57, -48]) { c.lineWidth = 9; c.beginPath(); c.ellipse(3, y, 15, 5, 0, 0, TAU); c.stroke(); c.strokeStyle = boneC(); c.lineWidth = 4; c.stroke(); c.strokeStyle = INK; }
  boneLine(c, 4, -66, 26 + s * .4, -50); boneLine(c, 0, -66, -18 - s * .4, -46); if (!(o.m && o.m.headless)) { c.save(); c.translate(8, -92); skull(c); if (!(o.m && o.m.nohat)) hat(c, -5, -20, .95, -.18, t); c.restore(); }
}
function neck(c, x, y, r) { blob(c, x, y, r, r * .5, flesh(), 3); blob(c, x, y - 1, r * .35, r * .22, boneC(), 2); }

function drawCat(c, o) {
  // feet at (0,0), about 125 tall, facing right
  const m = o.m || {}, P = pal(o.pal || CAT, m), ph = o.ph || 0, t = o.t || 0, pose = o.pose || 'run', s = Math.sin(ph), k = Math.cos(ph);
  const crouch = pose === 'crouch' ? 12 : 0, wig = pose === 'crouch' ? Math.sin(t * 38) * 3 : 0, bob = pose === 'run' ? Math.abs(k) * 4 : Math.sin(t * 3) * 1.2;
  const leg = (hx, sw, up) => { const fx = hx + sw * 18, fy = -5 - Math.max(0, up) * 10; limb(c, hx, -34 + crouch, hx + sw * 6 + 5, -18, fx, fy, 11, P.fur); blob(c, fx + 5, fy, 11, 6, P.belly, 3); };
  limb(c, -16 + wig, -38 + crouch, -50, -30, -46 + Math.sin(t * 5) * 7, -82, 9, P.fur);
  if (pose === 'pounce') { limb(c, -14, -44, -30, -36, -46, -26, 11, P.fur); limb(c, -8, -40, -26, -28, -40, -14, 11, P.fur); } else { leg(-9 + wig, -s, -k); leg(8 + wig, s, k); }
  const arm = (dx, sw, far) => {
    const sx = dx, sy = -70 - bob + crouch; let hx, hy;
    if (pose === 'pounce') { hx = sx + 46; hy = sy + (far ? -8 : 6); } else if (pose === 'up') { hx = sx + (far ? -20 : 22) + Math.sin(t * 25 + dx) * 4; hy = sy - 42; }
    else if (pose === 'reach' || pose === 'crouch') { hx = sx + 38; hy = sy + (far ? -2 : 8) + Math.sin(ph + dx) * 4; } else if (pose === 'hold') { hx = sx + 26; hy = sy + 12; } else if (pose === 'grope') { hx = sx + 34 + Math.sin(t * 11 + dx) * 9; hy = sy - 8 + Math.cos(t * 9 + dx) * 13; }
    else { hx = sx + sw * 20 + 4; hy = sy + 28; }
    limb(c, sx, sy, (sx + hx) / 2, (sy + hy) / 2 + 9, hx, hy, 9.5, P.fur); blob(c, hx, hy, 8, 7.5, P.belly, 3);
  };
  arm(8, -s, true);
  c.save(); c.translate(wig, -bob + crouch); c.beginPath(); c.moveTo(-7, -80); c.bezierCurveTo(-24, -66, -30, -26, -4, -25); c.bezierCurveTo(24, -25, 26, -58, 13, -80); c.closePath(); ink(c, P.fur);
  c.beginPath(); c.ellipse(8, -47, 11, 18, -.1, 0, TAU); c.fillStyle = P.belly; c.fill(); c.fillStyle = P.dark; for (const y of [-66, -54, -42]) { c.beginPath(); c.moveTo(-21 - (y + 66) * .12, y - 4); c.lineTo(-8, y); c.lineTo(-22 - (y + 66) * .12, y + 4); c.fill(); }
  if (m.headless) neck(c, 3, -80, 13); else { c.translate(9, -96); if (o.headRot) c.rotate(o.headRot); catHead(c, m, P, t, o.mood || 'mean'); } c.restore();
  arm(-3, s, false);
}
function mouseHead(c, m, P, t, mood) {
  blob(c, -9, -15, 11, 12, P.fur); blob(c, -9, -15, 6.5, 7.5, '#ffb3c8', 0); blob(c, 11, -17, 10, 11, P.fur); blob(c, 11, -17, 6, 7, '#ffb3c8', 0);
  c.beginPath(); c.moveTo(-15, 0); c.bezierCurveTo(-15, -19, 9, -19, 14, -6); c.quadraticCurveTo(26, 0, 27, 4); c.bezierCurveTo(20, 15, -15, 17, -15, 0); ink(c, P.fur, 3.2); blob(c, 27, 3, 4, 3.6, P.nose, 2.4);
  const op = mood === 'laugh' ? 6 + Math.abs(Math.sin(t * 16)) * 7 : mood === 'scared' ? 9 : 5;
  c.beginPath(); c.moveTo(0, 6); c.quadraticCurveTo(10, 8 + op * 2, 20, 6); c.closePath(); ink(c, '#6b0f1a', 2.4); c.fillStyle = '#fff'; c.fillRect(10, 6.5, 7, 5); c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(13.5, 6.5); c.lineTo(13.5, 11.5); c.stroke();
  eyes(c, 2, -5, 11, 7, mood === 'laugh' ? 'happy' : mood === 'grin' ? 'x' : mood, P.eye, t, 2); if (mood === 'grin') { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-4, -15); c.lineTo(5, -10); c.moveTo(19, -15); c.lineTo(11, -10); c.stroke(); }
  if (!m.nohat) hat(c, -1, -14, .62, -.12, t, P.hat || '#1f9d4d', m.burnt);
}
function drawMouse(c, o) {
  // feet at (0,0), about 62 tall, facing right
  const m = o.m || {}, P = pal(o.pal || MOU, m), ph = o.ph || 0, t = o.t || 0, pose = o.pose || 'run', s = Math.sin(ph), k = Math.cos(ph), bob = pose === 'run' ? Math.abs(k) * 3 : Math.sin(t * 4) * .8, laugh = o.mood === 'laugh';
  limb(c, -9, -12, -26, -2, -34, -18 + Math.sin(t * 7) * 6, 3, '#ff9db5', 2.4);
  for (const [hx, sw, up] of [[-4, -s, -k], [5, s, k]]) { const fx = hx + sw * 10, fy = -3 - Math.max(0, up) * 6; limb(c, hx, -14, hx + sw * 3, -8, fx, fy, 5, P.fur, 2.6); blob(c, fx + 4, fy, 7.5, 4, '#ff9db5', 2.4); }
  const arm = (x, sw) => { let hx = x + sw * 11 + 3, hy = -14; if (pose === 'up') { hx = x + (x < 0 ? -9 : 14); hy = -48; } else if (pose === 'hold') { hx = x + 14; hy = -26; } else if (laugh) { hx = x + 9; hy = -17; } limb(c, x, -26 - bob, (x + hx) / 2, (hy - 26) / 2 + 3, hx, hy - bob, 4.5, P.fur, 2.6); blob(c, hx, hy - bob, 4, 4, '#ffd3dd', 2.2); };
  arm(4, -s); blob(c, 0, -19 - bob, 12, 14, P.fur, 3.2); blob(c, 4, -18 - bob, 6.5, 9, P.belly, 0);
  if (m.headless) neck(c, 1, -31 - bob, 7); else { c.save(); c.translate(3, -42 - bob); if (laugh) c.rotate(-.35 + Math.sin(t * 16) * .08); mouseHead(c, m, P, t, o.mood || 'grin'); c.restore(); }
  arm(-4, s);
}
function iceBlock(c, big) { c.save(); c.scale(big, big); c.globalAlpha = .5; box(c, -52, -142, 108, 146, 12, '#a9e2ff', 3.5); c.globalAlpha = .85; c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(-40, -110); c.lineTo(-40, -60); c.moveTo(-28, -124); c.lineTo(-10, -124); c.stroke(); c.restore(); }
function drawActor(c, kind, x, y, o = {}) {
  const m = o.m || {}, t = o.t || 0; c.save(); c.translate(x, y); const s = o.s || 1; c.scale(s * (o.f || 1), s); if (o.rot) c.rotate(o.rot);
  const big = kind === 'mouse' ? .5 : 1;
  if (m.stretch) c.scale(1 - m.stretch * .4, 1 + m.stretch);
  if (m.gas) { c.scale(1 + m.gas * .55, 1 + m.gas * .12); }
  if (m.flat) { const w = 1 + Math.sin(t * 20) * .1 * (m.wob ?? 0); c.scale(1.65 * w, .27 / w); }
  const xr = m.xray && Math.sin(t * 55) > 0, body = () => { if (m.skel || xr) { if (xr) { c.fillStyle = 'rgba(255,255,160,.9)'; c.beginPath(); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, r = i % 2 ? 105 : 70; c.lineTo(Math.cos(a) * r * big, -60 * big + Math.sin(a) * r * big); } c.fill(); } c.save(); c.scale(big, big); skeleton(c, o); c.restore(); } else (kind === 'cat' ? drawCat : drawMouse)(c, o); if (m.frozen) iceBlock(c, big); };
  if (m.split) {
    const q = m.split, h = 150 * big, mid = 4 * big;
    for (const sd of [-1, 1]) {
      c.save(); c.translate(sd * q * 20 * big, 0); c.rotate(sd * q * (o.fall ?? .3)); c.save(); c.beginPath(); c.rect(sd < 0 ? -90 * big + mid : mid, -h, 90 * big, h + 12); c.clip(); body(); c.restore();
      const top = (m.headless ? -80 : -121) * big, bot = -26 * big; c.beginPath(); c.moveTo(mid, top); c.quadraticCurveTo(mid - sd * 9 * big, (top + bot) / 2, mid, bot); c.quadraticCurveTo(mid + sd * 3, (top + bot) / 2, mid, top); ink(c, m.frozen ? '#c9ecff' : flesh(), 2.5);
      if (!m.frozen) { c.fillStyle = boneC(); for (let y = top + 14 * big; y < bot - 4; y += 11 * big) c.fillRect(mid - sd * 4 * big - 2.5 * big, y, 5 * big, 4 * big); } c.restore();
    }
  } else body();
  if (m.lit) garland(c, -28 * big, -78 * big, 30 * big, -52 * big, 4, 6, t), garland(c, -26 * big, -46 * big, 28 * big, -30 * big, 4, 6, t + 1);
  if (m.flat && !m.skel) for (const d of [-1, 1]) { const ex = (14 + d * 13) * big, ey = (-34 + Math.sin(t * 13 + d) * 2) * big; c.save(); c.scale(1 / 1.65, 1 / .27); c.scale(1, 1); eyes(c, ex * 1.65, ey, 0, 11 * big, 'dazed', '#fff', t); c.restore(); }
  c.restore();
}
/* A cat seen from the front, with detachable parts. Feet at (0,0), 135 tall. */
function drawCatFront(c, o) {
  const m = o.m || {}, P = pal(o.pal || CAT, m), a = o.parts, ph = o.ph || 0, t = o.t || 0, s = Math.sin(ph), stump = (x, y, r = 8) => { blob(c, x, y, r, r * .8, flesh(), 3); blob(c, x, y, r * .35, r * .3, boneC(), 1.5); };
  limb(c, 10, -34, 52, -30, 46 + Math.sin(t * 4) * 8, -84, 9, P.fur);
  if (a.ll) { const u = Math.max(0, s) * 13; limb(c, -13, -30, -17, -16, -15, -6 - u, 13, P.fur); blob(c, -16, -5 - u, 13, 8, P.belly, 3); } else stump(-12, -26);
  if (a.lr) { const u = Math.max(0, -s) * 13; limb(c, 13, -30, 17, -16, 15, -6 - u, 13, P.fur); blob(c, 16, -5 - u, 13, 8, P.belly, 3); } else stump(12, -26);
  c.beginPath(); c.moveTo(-14, -84); c.bezierCurveTo(-34, -64, -34, -22, 0, -22); c.bezierCurveTo(34, -22, 34, -64, 14, -84); c.closePath(); ink(c, P.fur); c.beginPath(); c.ellipse(0, -46, 16, 20, 0, 0, TAU); c.fillStyle = P.belly; c.fill();
  c.fillStyle = P.dark; for (const y of [-66, -54, -42]) for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 25, y - 4); c.lineTo(d * 14, y); c.lineTo(d * 26, y + 4); c.fill(); }
  for (const [k, d] of [['al', -1], ['ar', 1]]) if (a[k]) { const hx = d * (30 + Math.sin(t * 5 + d) * 5), hy = -98 - Math.cos(t * 6 + d) * 8; limb(c, d * 17, -74, d * 40, -66, hx + d * 10, hy, 11, P.fur); blob(c, hx + d * 10, hy, 10, 9, P.belly, 3); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); for (const q of [-6, 0, 6]) { c.moveTo(hx + d * 10 + q, hy - 7); c.lineTo(hx + d * 10 + q * 1.4, hy - 15); } c.stroke(); } else stump(d * 20, -72);
  if (o.holes) for (const h of o.holes) { c.save(); c.translate(h.x, h.y); c.rotate(h.r); blob(c, 0, 4, 8, 4, flesh(), 0); c.scale(.62, .62); Props.axe(c); c.restore(); }
  if (!a.head) { neck(c, 0, -84, 15); return; }
  c.save(); c.translate(0, -106 + Math.abs(s) * 3); catFace(c, m, P, t, o.mood || 'mean'); c.restore();
}
function catFace(c, m, P, t, mood) {
  for (const d of [-1, 1]) { poly(c, [[d * 28, -10], [d * 26, -44], [d * 6, -23]], P.fur); poly(c, [[d * 24, -16], [d * 23, -34], [d * 12, -23]], '#ffb3c1', 0); }
  blob(c, 0, 0, 33, 27, P.fur); c.fillStyle = P.dark; for (const d of [-1, 1]) for (const y of [-2, 7]) { c.beginPath(); c.moveTo(d * 32, y - 3); c.lineTo(d * 20, y); c.lineTo(d * 32, y + 3); c.fill(); }
  c.beginPath(); c.moveTo(-15, 9); c.quadraticCurveTo(0, mood === 'mean' ? 34 + Math.sin(t * 7) * 3 : 24, 15, 9); c.closePath(); ink(c, '#6b0f1a', 3); c.fillStyle = '#fff'; for (const x of [-11, -4, 3]) { c.beginPath(); c.moveTo(x, 10); c.lineTo(x + 7, 10); c.lineTo(x + 3.5, 18); c.fill(); }
  blob(c, -8, 7, 10, 7, P.belly, 2.6); blob(c, 8, 7, 10, 7, P.belly, 2.6); blob(c, 0, 1, 5.5, 4, P.nose, 2.5);
  c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); for (const d of [-1, 1]) for (const q of [-4, 1, 6]) { c.moveTo(d * 14, 6 + q * .4); c.lineTo(d * 42, 4 + q * 2); } c.stroke();
  eyes(c, -11, -9, 22, 10, mood, P.eye, t, 0); if (!m.nohat) hat(c, 0, -23, 1.05, -.06, t, '#d81e2c', m.burnt);
}

/* ---------- loose parts ---------- */
const sausage = (c, col) => { for (const [x, y, r] of [[-20, 3, .4], [-4, -4, -.3], [13, 2, .35]]) blob(c, x, y, 11, 6.5, col, 3, r); };
const Gibs = {
  catHead: (c, d) => catHead(c, {}, (d && d.pal) || CAT, Stage.t, 'dazed'), catFace: (c, d) => catFace(c, {}, (d && d.pal) || CAT, Stage.t, 'dazed'), mouseHead: (c, d) => mouseHead(c, {}, (d && d.pal) || MOU, Stage.t, 'scared'), skull: c => skull(c),
  arm: (c, d) => { const P = (d && d.pal) || CAT; limb(c, -15, 0, 0, 7, 14, 0, 9, P.fur); blob(c, 16, 0, 8, 7.5, P.belly, 3); blob(c, -17, 0, 5, 6, flesh(), 2.5); blob(c, -18, 0, 2, 2.4, boneC(), 0); },
  leg: (c, d) => { const P = (d && d.pal) || CAT; limb(c, -14, -2, 0, 3, 8, 0, 11, P.fur); blob(c, 14, 4, 7, 11, P.belly, 3); blob(c, -17, -2, 5, 7, flesh(), 2.5); blob(c, -18, -2, 2, 2.6, boneC(), 0); },
  tail: (c, d) => limb(c, -24, 0, 0, -18, 24, 4, 8, ((d && d.pal) || CAT).fur),
  eye: c => { blob(c, 0, 0, 9, 9, '#fff', 3); blob(c, 4, 0, 4, 4, '#2b8a3e', 0); blob(c, 5, 0, 2, 2, INK, 0); c.strokeStyle = flesh(); c.lineWidth = 3; c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(-16, 5, -21, -2); c.stroke(); },
  guts: c => sausage(c, '#ff8fa3'), steak: c => { blob(c, 0, 0, 15, 11, '#d6334a', 3, .3); blob(c, 2, 0, 9, 6, '#f7a1ad', 0, .3); blob(c, 5, -1, 3.5, 3, '#fff7e6', 2); },
  bone: c => { boneLine(c, -12, 0, 12, 0); for (const x of [-13, 13]) for (const y of [-4, 4]) blob(c, x, y, 4.5, 4.5, boneC(), 2.5); blob(c, 0, 0, 12, 2.6, boneC(), 0); },
  ribs: c => { boneLine(c, 0, -14, 0, 14); c.strokeStyle = INK; for (const y of [-9, 0, 9]) { c.lineWidth = 8; c.beginPath(); c.arc(0, y - 6, 13, .3, Math.PI - .3); c.stroke(); c.strokeStyle = boneC(); c.lineWidth = 3.5; c.stroke(); c.strokeStyle = INK; } },
  hat: c => hat(c, 0, 6, 1, 0, Stage.t), axe: c => Props.axe(c), ice: c => { poly(c, [[-14, 8], [-6, -13], [12, -7], [10, 11]], '#c5ecff', 3); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-5, 3); c.lineTo(0, -6); c.stroke(); },
  candy: c => { poly(c, [[-9, 0], [-20, -8], [-20, 8]], '#ff5d8f', 2.5); poly(c, [[9, 0], [20, -8], [20, 8]], '#ff5d8f', 2.5); blob(c, 0, 0, 11, 10, '#fff', 3); c.strokeStyle = '#ff5d8f'; c.lineWidth = 3.5; c.beginPath(); c.arc(-2, 0, 6, -1, 1); c.arc(3, 0, 6, 2, 4); c.stroke(); },
  cane: c => { for (const [w, col, dash] of [[13, INK, []], [8, '#fff', []], [8, '#e3202f', [5, 7]]]) { c.setLineDash(dash); c.lineCap = dash.length ? 'butt' : 'round'; c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(-18, 5); c.lineTo(10, 5); c.arc(10, -4, 9, Math.PI / 2, -Math.PI / 2, true); c.stroke(); } c.setLineDash([]); c.lineCap = 'round'; },
  bauble: c => { box(c, -4, -16, 8, 6, 2, '#ffd23f', 2.5); blob(c, 0, 0, 12, 12, '#3b82f6', 3); blob(c, -4, -4, 3, 3, '#dbeafe', 0); },
  ginger: c => { limb(c, 0, -2, 0, 4, 0, 6, 12, '#b5713a', 3); limb(c, -11, 0, 0, -2, 11, 0, 5, '#b5713a', 3); limb(c, -7, 15, 0, 6, 7, 15, 5, '#b5713a', 3); blob(c, 0, -11, 8, 8, '#b5713a', 3); c.fillStyle = '#fff'; for (const [x, y] of [[-3, -12], [3, -12], [0, 0], [0, 6]]) { c.beginPath(); c.arc(x, y, 1.6, 0, TAU); c.fill(); } },
  stuffing: c => { for (const [x, y, r] of [[-9, 2, 8], [0, -5, 10], [10, 1, 9], [1, 5, 9]]) blob(c, x, y, r, r, '#fff', 2.5); c.fillStyle = '#fff'; c.beginPath(); c.arc(1, 0, 10, 0, TAU); c.fill(); },
};
/* ---------- weapons and scenery bits, centred on (0,0) ---------- */
const Props = {
  axe: c => { limb(c, -26, 16, 0, 0, 22, -14, 6, '#a0622d', 3); c.beginPath(); c.moveTo(8, -18); c.quadraticCurveTo(6, -38, 24, -44); c.quadraticCurveTo(44, -26, 40, -4); c.quadraticCurveTo(24, 2, 20, -6); c.closePath(); ink(c, '#cfd8e3', 3); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(27, -38); c.quadraticCurveTo(38, -24, 36, -9); c.stroke(); poly(c, [[10, -18], [20, -24], [27, -8], [18, -5]], '#d81e2c', 2.5); },
  bomb: (c, lit = 1) => { c.strokeStyle = '#c9a46a'; c.lineWidth = 4; c.beginPath(); c.moveTo(6, -17); c.quadraticCurveTo(10, -32, 20, -28); c.stroke(); blob(c, 0, 0, 19, 19, '#262238'); box(c, -2, -24, 13, 9, 2, '#4a4563', 3); blob(c, -7, -7, 5, 4, '#7d77a3', 0); c.fillStyle = '#fff'; c.beginPath(); c.arc(1, 2, 7, 0, TAU); c.fill(); c.fillStyle = '#262238'; c.fillRect(-3, 0, 3, 3); c.fillRect(2, 0, 3, 3); c.fillRect(-1, 5, 4, 5); if (lit) { c.fillStyle = Math.sin(Stage.t * 40) > 0 ? '#ffd23f' : '#ff7b00'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + Stage.t * 9, r = i % 2 ? 11 : 4; c.lineTo(20 + Math.cos(a) * r, -28 + Math.sin(a) * r); } c.fill(); } },
  lights: c => garland(c, -28, -4, 28, -4, 6, 6, Stage.t), cake: c => { c.beginPath(); c.moveTo(-42, 26); c.quadraticCurveTo(-44, -22, 0, -24); c.quadraticCurveTo(44, -22, 42, 26); c.closePath(); ink(c, '#6b3716', 4); c.beginPath(); c.moveTo(-38, -2); c.quadraticCurveTo(-30, -28, 0, -28); c.quadraticCurveTo(32, -28, 38, -2); c.quadraticCurveTo(30, 10, 22, -2); c.quadraticCurveTo(12, 14, 2, -1); c.quadraticCurveTo(-10, 12, -18, -2); c.quadraticCurveTo(-28, 12, -38, -2); ink(c, '#fff', 3.5); blob(c, -5, -33, 6, 6, '#e3202f', 3); blob(c, 7, -33, 6, 6, '#e3202f', 3); txt(c, '1 TON', 0, 15, 15, { fill: '#ffe45c', lw: 4 }); },
  rocket: c => { poly(c, [[-26, -8], [-40, -17], [-34, 0], [-40, 17], [-26, 8]], '#2ddc97', 3); box(c, -28, -10, 50, 20, 4, '#d81e2c', 3.5); poly(c, [[22, -12], [44, 0], [22, 12]], '#ffd23f', 3.5); c.fillStyle = '#fff'; for (const x of [-18, -4, 10]) c.fillRect(x, -8, 6, 16); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-28, 13); c.lineTo(-62, 13); c.stroke(); },
  saw: c => { const v = Math.sin(Stage.t * 90) * 1.5; box(c, 4, -8 + v, 54, 15, 7, '#cfd8e3', 3); c.fillStyle = INK; for (let x = 8 + (Stage.t * 120) % 8; x < 58; x += 8) { c.fillRect(x, -11 + v, 4, 4); c.fillRect(x, 6 + v, 4, 4); } box(c, -24, -14 + v, 32, 27, 6, '#d81e2c', 3.5); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(-8, -14 + v, 11, Math.PI, 0); c.stroke(); },
  cheese: c => { poly(c, [[-20, 6], [16, -14], [22, 4], [22, 16], [-20, 16]], '#ffc929'); poly(c, [[-20, 6], [16, -14], [22, 4]], '#ffe27a', 3); c.fillStyle = '#d99a0b'; for (const [x, y, r] of [[-8, 11, 3], [6, 9, 4], [16, 12, 2.5], [8, -2, 3]]) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } },
  present: (c, col = '#d81e2c', rib = '#ffe45c') => { box(c, -20, -34, 40, 34, 3, col); c.fillStyle = rib; c.fillRect(-4, -34, 8, 34); box(c, -24, -40, 48, 11, 3, col); c.fillStyle = rib; c.fillRect(-5, -39, 10, 9); blob(c, -9, -46, 9, 6, rib, 3, .5); blob(c, 9, -46, 9, 6, rib, 3, -.5); },
  star: c => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, r = i % 2 ? 12 : 28; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); ink(c, '#ffd23f'); },
  halo: c => { c.strokeStyle = '#ffe45c'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 18, 6, 0, 0, TAU); c.stroke(); },
};
function drawAt(c, fn, x, y, s = 1, rot = 0, ...a) { c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(s, Math.abs(s)); fn(c, ...a); c.restore(); }
function ashPile(c, x, y, s, t, blink) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-42, 0); c.quadraticCurveTo(-20, -6, -10, -26); c.quadraticCurveTo(4, -38, 14, -22); c.quadraticCurveTo(24, -6, 44, 0); c.closePath(); ink(c, '#3b3639'); eyes(c, -6, -15, 15, 8, blink ? 'blink' : 'scared', '#fff', t); hat(c, 2, -30, .8, .1, t, '#d81e2c', true); c.restore(); }
function ghost(c, x, y, s, t, label) { c.save(); c.globalAlpha = .72; c.translate(x + Math.sin(t * 3) * 14, y); c.scale(s, s); for (const d of [-1, 1]) { c.beginPath(); c.moveTo(d * 12, -62); c.quadraticCurveTo(d * 58, -100 + Math.sin(t * 14) * 14, d * 62, -50 + Math.sin(t * 14) * 14); c.quadraticCurveTo(d * 40, -48, d * 12, -48); ink(c, '#fff', 3); } drawCat(c, { t, pose: 'hold', mood: 'happy', pal: { fur: '#eaf6ff', dark: '#bcd8ee', belly: '#fff', eye: '#fff', nose: '#bcd8ee' }, m: { nohat: 1 } }); drawAt(c, Props.halo, 8, -140); c.restore(); if (label) txt(c, label, x, y + 24, 26, { fill: '#dff1ff' }); }
