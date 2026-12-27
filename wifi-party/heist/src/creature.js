// Mangles, Gouda and friends in 3D. Bodies are sculpted from blobs (a signed distance field), meshed once at start-up,
// hung on a skeleton and covered in shell fur. The same sculpture also gives us the cross-section for when he is cut in half.
import * as THREE from 'three'; import { fuse } from './fuse.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), clamp = (v, a, b) => v < a ? a : v > b ? b : v, mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const h3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z), L = (a, b, t) => a + (b - a) * t; return L(L(L(h3(X, Y, Z), h3(X + 1, Y, Z), u), L(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), u), v), L(L(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), u), L(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), u), v), w); }

/* ---------- skeletons: name, parent, rest position. Facing +z, feet on y = 0. L is +x. ---------- */
const mirror = (n, p, x, y, z) => [[n + 'L', p[0] === '*' ? p.slice(1) : p + 'L', x, y, z], [n + 'R', p[0] === '*' ? p.slice(1) : p + 'R', -x, y, z]];
const BONES = {
  cat: [['hips', null, 0, .37, 0], ['spine', 'hips', 0, .5, 0], ['chest', 'spine', 0, .64, .01], ['neck', 'chest', 0, .755, .02], ['head', 'neck', 0, .82, .03], ['jaw', 'head', 0, .815, .06],
    ...mirror('arm', '*chest', .125, .69, 0), ...mirror('fore', 'arm', .245, .555, .02), ...mirror('hand', 'fore', .345, .43, .05), ...mirror('leg', '*hips', .085, .33, 0), ...mirror('shin', 'leg', .1, .19, .03), ...mirror('foot', 'shin', .1, .055, 0),
    ['tail0', 'hips', 0, .36, -.11], ['tail1', 'tail0', 0, .33, -.26], ['tail2', 'tail1', 0, .4, -.4], ['tail3', 'tail2', 0, .53, -.47], ['tail4', 'tail3', 0, .67, -.46]],
  mouse: [['hips', null, 0, .33, 0], ['spine', 'hips', 0, .46, .01], ['chest', 'spine', 0, .62, .02], ['neck', 'chest', 0, .73, .03], ['head', 'neck', 0, .79, .03], ['jaw', 'head', 0, .79, .1],
    ...mirror('arm', '*chest', .11, .65, .02), ...mirror('fore', 'arm', .22, .53, .04), ...mirror('hand', 'fore', .31, .42, .07), ...mirror('leg', '*hips', .1, .27, 0), ...mirror('shin', 'leg', .12, .15, .04), ...mirror('foot', 'shin', .12, .045, -.01),
    ['tail0', 'hips', 0, .26, -.17], ['tail1', 'tail0', 0, .16, -.34], ['tail2', 'tail1', 0, .12, -.54], ['tail3', 'tail2', 0, .16, -.74], ['tail4', 'tail3', 0, .27, -.9]],
};
const TAILTIP = { cat: [0, .8, -.38], mouse: [0, .43, -1] };

/* ---------- blobs: bone, from, to, radii, colour, fur length, options ---------- */
const B = (bone, a, b, ra, rb, col, fur, o = {}) => ({ bone, a, b: b || a, ra, rb: rb ?? ra, col, fur, k: o.k ?? .05, s: o.s, part: o.part || bone });
const pair = (bone, a, b, ra, rb, col, fur, o) => [B(bone + 'L', a, b, ra, rb, col, fur, o), B(bone + 'R', [-a[0], a[1], a[2]], b && [-b[0], b[1], b[2]], ra, rb, col, fur, o)];
const BLOBS = {
  cat: [
    B('hips', [0, .385, -.005], [0, .4, 0], .135, .14, 'fur', .034), B('spine', [0, .43, .025], [0, .56, .02], .145, .125, 'fur', .034), B('chest', [0, .62, .01], [0, .69, 0], .12, .1, 'fur', .036), B('neck', [0, .72, .01], [0, .8, .02], .078, .08, 'fur', .034),
    ...pair('leg', [.085, .33, 0], [.1, .19, .035], .085, .055, 'fur', .024), ...pair('shin', [.1, .19, .035], [.1, .055, 0], .05, .038, 'fur', .02), ...pair('foot', [.1, .038, -.005], [.108, .034, .115], .038, .044, 'cream', .012, { k: .025 }),
    ...pair('arm', [.115, .69, 0], [.245, .555, .02], .058, .044, 'fur', .024), ...pair('fore', [.245, .555, .02], [.345, .43, .05], .044, .036, 'fur', .022), ...pair('hand', [.352, .42, .055], [.385, .378, .078], .045, .04, 'cream', .012, { k: .02 }),
    B('head', [0, .915, .02], [0, .915, .035], .158, .15, 'fur', .024, { s: [1.06, .92, 1] }), ...[1, -1].flatMap(d => [B('head', [d * .075, .862, .085], null, .078, 0, 'fur', .026, { part: 'head' }), B('head', [d * .034, .851, .166], null, .045, 0, 'cream', .01, { k: .022, part: 'head' }),
      B('head', [d * .118, .985, .005], [d * .182, 1.115, -.005], .062, .008, 'fur', .01, { k: .03, s: [1, 1, .4], part: 'head' })]), B('head', [0, .884, .197], null, .02, 0, 'nose', 0, { k: .012 }),
    B('tail0', [0, .36, -.1], [0, .33, -.26], .045, .042, 'fur', .04), B('tail1', [0, .33, -.26], [0, .4, -.4], .042, .04, 'fur', .042), B('tail2', [0, .4, -.4], [0, .53, -.47], .04, .038, 'fur', .044), B('tail3', [0, .53, -.47], [0, .67, -.46], .038, .036, 'fur', .046), B('tail4', [0, .67, -.46], TAILTIP.cat, .036, .026, 'fur', .05),
  ],
  mouse: [
    B('hips', [0, .31, 0], [0, .33, .01], .18, .185, 'fur', .024), B('spine', [0, .4, .03], [0, .54, .03], .175, .125, 'fur', .024), B('chest', [0, .6, .02], [0, .66, .015], .11, .09, 'fur', .024), B('neck', [0, .7, .02], [0, .77, .03], .078, .085, 'fur', .024),
    ...pair('leg', [.1, .27, .01], [.12, .15, .05], .095, .058, 'fur', .02), ...pair('shin', [.12, .15, .05], [.12, .045, -.01], .042, .026, 'pink', .004), ...pair('foot', [.12, .026, -.03], [.14, .024, .16], .026, .036, 'pink', 0, { k: .02 }),
    ...pair('arm', [.1, .65, .02], [.22, .53, .04], .046, .034, 'fur', .016), ...pair('fore', [.22, .53, .04], [.31, .42, .07], .032, .022, 'fur', .01), ...pair('hand', [.317, .412, .075], [.347, .372, .1], .03, .026, 'pink', 0, { k: .015 }),
    B('head', [0, .86, .01], [0, .86, .04], .135, .128, 'fur', .02), B('head', [0, .85, .08], [0, .826, .25], .098, .034, 'fur', .012), ...[1, -1].flatMap(d => [B('head', [d * .05, .832, .15], null, .055, 0, 'fur', .014, { part: 'head' }), B('head', [d * .165, 1.02, -.02], null, .125, 0, 'ear', .004, { k: .02, s: [1, 1, .15], part: 'head' })]), B('head', [0, .842, .278], null, .025, 0, 'nose', 0, { k: .01 }),
    B('tail0', [0, .27, -.14], [0, .16, -.34], .034, .022, 'pink', 0), B('tail1', [0, .16, -.34], [0, .12, -.54], .022, .018, 'pink', 0), B('tail2', [0, .12, -.54], [0, .16, -.74], .018, .015, 'pink', 0), B('tail3', [0, .16, -.74], [0, .27, -.9], .015, .012, 'pink', 0), B('tail4', [0, .27, -.9], TAILTIP.mouse, .012, .006, 'pink', 0),
  ],
};
const EYES = { cat: [.068, .925, .142, .053], mouse: [.078, .9, .115, .048] };
const CARVE = { cat: { c: [0, .802, .15], r: [.062, .03, .09] }, mouse: { c: [0, .776, .17], r: [.042, .024, .09] } };
const JAW = { cat: [B('jaw', [0, .795, .06], [0, .79, .158], .052, .036, 'cream', .012)], mouse: [B('jaw', [0, .772, .08], [0, .768, .2], .042, .02, 'fur', .008)] };

export const LOOKS = {
  ginger: { kind: 'cat', fur: '#c07a35', dark: '#6a3412', cream: '#f0dcbc', pink: '#d98a86', nose: '#c96f6a', ear: '#d98a86', iris: '#d9c21a', hat: '#8e1018', stripes: 1 },
  smoke: { kind: 'cat', fur: '#5b5f66', dark: '#1d1f24', cream: '#c9ccd0', pink: '#b08080', nose: '#5a4040', ear: '#b08080', iris: '#7fc94a', hat: '#8e1018', stripes: 1 },
  boss: { kind: 'cat', fur: '#2a2524', dark: '#0f0c0c', cream: '#d8d2c8', pink: '#8a5a5a', nose: '#33201f', ear: '#8a5a5a', iris: '#ff8a1a', hat: '#a00c16', stripes: .3 },
  grey: { kind: 'mouse', fur: '#8d8682', dark: '#5d5753', cream: '#d9d2ca', pink: '#d59a92', nose: '#c66f6c', ear: '#d3a096', iris: '#1b0f08', hat: '#14532d', stripes: 0 },
  snow: { kind: 'cat', fur: '#e6ddd0', dark: '#b9a58e', cream: '#fbf6ee', pink: '#e0a09a', nose: '#d58a86', ear: '#e0a09a', iris: '#4aa8e0', hat: '#8e1018', stripes: .5 },
  tux: { kind: 'cat', fur: '#26262b', dark: '#121215', cream: '#f4efe6', pink: '#c08a88', nose: '#8a5a58', ear: '#b88a88', iris: '#e6c21a', hat: '#8e1018', stripes: 0 },
  white: { kind: 'mouse', fur: '#e4ddd4', dark: '#bdb2a6', cream: '#fbf6ee', pink: '#e2a49c', nose: '#d8807c', ear: '#e2a49c', iris: '#5a0d14', hat: '#6a2f9a', stripes: 0 },
  black: { kind: 'mouse', fur: '#35322f', dark: '#1c1a18', cream: '#8a837b', pink: '#c08a84', nose: '#a86a66', ear: '#b88a82', iris: '#1b0f08', hat: '#c99a12', stripes: 0 },
  sand: { kind: 'mouse', fur: '#c9a468', dark: '#94703a', cream: '#f1e2c4', pink: '#dba092', nose: '#c67a70', ear: '#dba092', iris: '#1b0f08', hat: '#c85a10', stripes: 0 },
  russet: { kind: 'mouse', fur: '#a04a24', dark: '#642a12', cream: '#ecc8a6', pink: '#d99a8a', nose: '#b8605a', ear: '#d0907e', iris: '#1b0f08', hat: '#0f7a78', stripes: 0 },
  brown: { kind: 'mouse', fur: '#7a5230', dark: '#4a2f1a', cream: '#dcc3a0', pink: '#d59a92', nose: '#b5605e', ear: '#c98f82', iris: '#1b0f08', hat: '#1d3f8a', stripes: 0 },
};

const prim = (b, x, y, z) => {
  let ax = b.a[0], ay = b.a[1], az = b.a[2], sx = 1, sy = 1, sz = 1, m = 1; if (b.s) { [sx, sy, sz] = b.s; m = Math.min(sx, sy, sz); }
  const px = (x - ax) / sx, py = (y - ay) / sy, pz = (z - az) / sz, bx = (b.b[0] - ax) / sx, by = (b.b[1] - ay) / sy, bz = (b.b[2] - az) / sz, l = bx * bx + by * by + bz * bz, t = l ? clamp((px * bx + py * by + pz * bz) / l, 0, 1) : 0, qx = px - bx * t, qy = py - by * t, qz = pz - bz * t;
  return (Math.sqrt(qx * qx + qy * qy + qz * qz) - (b.ra + (b.rb - b.ra) * t)) * (b.s ? mix(m, 1, .35) : 1);
};
function field(blobs, carve) {
  return (x, y, z) => {
    let d = 9; for (const b of blobs) { const q = prim(b, x, y, z); if (q > d + b.k) continue; const h = Math.max(0, b.k - Math.abs(d - q)) / b.k; d = Math.min(d, q) - h * h * b.k * .25; }
    if (carve) { const c = carve.c, r = carve.r, l = Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]); d = Math.max(d, -(l - 1) * r[1]); } return d;
  };
}
function bounds(blobs, pad) { const lo = [9, 9, 9], hi = [-9, -9, -9]; for (const b of blobs) for (const [p, r] of [[b.a, b.ra], [b.b, b.rb]]) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], p[i] - r - pad); hi[i] = Math.max(hi[i], p[i] + r + pad); } return [lo, hi]; }

/* Naive surface nets */
function polygonise(f, lo, hi, h) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = n, g = new Float32Array(nx * ny * nz), at = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) g[at(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const id = new Int32Array(g.length).fill(-1), pos = [], idx = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = []; let m = 0; for (let c = 0; c < 8; c++) { v[c] = g[at(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; } if (!m || m === 255) continue;
    let x = 0, y = 0, z = 0, q = 0; for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); x += mix(a & 1, b & 1, t); y += mix(a >> 1 & 1, b >> 1 & 1, t); z += mix(a >> 2, b >> 2, t); q++; }
    id[at(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / q) * h, lo[1] + (j + y / q) * h, lo[2] + (k + z / q) * h);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; flip ? idx.push(a, c, b, b, c, d) : idx.push(a, b, c, b, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = g[at(i, j, k)] < 0;
    if (s !== g[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j - 1, k)], id[at(i, j, k)], !s);
    if (s !== g[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], s);
    if (s !== g[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i - 1, j, k)], id[at(i, j, k)], !s);
  }
  return { pos: new Float32Array(pos), idx };
}
function dress(geo, blobs, f, order) {
  // normals, fur length, and which bones pull on each vertex
  const p = geo.attributes.position, n = p.count, N = new Float32Array(n * 3), fur = new Float32Array(n), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), e = .004;
  for (let i = 0; i < n; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i), g = V(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)).normalize(); N.set([g.x, g.y, g.z], i * 3);
    let fl = 0, fw = 0; const w = {}; for (const b of blobs) { const d = Math.max(0, prim(b, x, y, z)), a = Math.exp(-d * 90); fl += a * b.fur; fw += a; const q = Math.exp(-d * 42); w[b.bone] = Math.max(w[b.bone] || 0, q); }
    const E = EYES[blobs === BLOBS.mouse || blobs.some(b => b.col === 'ear') ? 'mouse' : 'cat'], ed = Math.hypot(Math.abs(x) - E[0], y - E[1], z - E[2]); fur[i] = (fw ? fl / fw : 0) * smooth(E[3] * 1.05, E[3] * 1.75, ed); const top = Object.entries(w).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = top.reduce((a, q) => a + q[1] ** 2, 0) || 1; top.forEach(([bn, q], k) => { si[i * 4 + k] = order.indexOf(bn); sw[i * 4 + k] = q * q / sum; });
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('fur', new THREE.BufferAttribute(fur, 1)); geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); return geo;
}
function toGeo(m) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); g.setIndex(m.idx); return g; }
function paint(geo, blobs, look, carve) {
  const p = geo.attributes.position, nn = geo.attributes.normal, c = new Float32Array(p.count * 3), C = Object.fromEntries(['fur', 'dark', 'cream', 'pink', 'nose', 'ear'].map(k => [k, new THREE.Color(look[k])])), cat = look.kind === 'cat', q = new THREE.Color(), tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nz = nn.getZ(i); let W = 0; q.setRGB(0, 0, 0); let near = null, nd = 9;
    for (const b of blobs) { const d = Math.max(0, prim(b, x, y, z)), a = Math.exp(-d * 130); if (d < nd) { nd = d; near = b; } W += a; tmp.copy(C[b.col === 'ear' ? (nz > .1 ? 'ear' : 'fur') : b.col]); q.r += tmp.r * a; q.g += tmp.g * a; q.b += tmp.b * a; } q.multiplyScalar(1 / W);
    const w = noise(x * 9, y * 9, z * 9), fine = noise(x * 60, y * 60, z * 60); let st = 0;
    if (near.col === 'fur' || near.col === 'ear') {
      if (cat && look.stripes) {
        const limb = /arm|fore|leg|shin/.test(near.bone), tail = /tail/.test(near.bone), head = near.bone === 'head';
        if (head) st = y > .93 && z > -.05 ? smooth(.25, .75, Math.sin(x * 105 + (w - .5) * 2)) * smooth(.93, .97, y) : smooth(.5, .9, Math.sin(y * 85 + w * 4)) * smooth(.07, .14, Math.abs(x)); else if (limb) st = smooth(.3, .8, Math.sin((y - Math.abs(x) * .4) * 75 + w * 3)); else if (tail) st = smooth(.1, .6, Math.sin((y * .7 - z) * 42)); else st = smooth(.25, .75, Math.sin(y * 52 + Math.abs(x) * 14 + w * 4)) * smooth(.06, .0, z);
        if (head && z > .1 && Math.abs(x) > .05 && y < .9 && y > .84) st *= .3; if (tail && y > .76) st = 1; q.lerp(C.dark, st * look.stripes * .85);
        if (head && nz > .25 && y > 1.0 && Math.abs(x) > .085) q.lerp(C.pink, .75);
      } else q.lerp(C.dark, smooth(.05, -.12, z) * .55);
      const belly = smooth(.1, .06, Math.abs(x)) * smooth(.3, .7, nz) * smooth(.26, .34, y) * smooth(.78, .7, y) * (/hips|spine|chest|neck/.test(near.bone) ? 1 : 0); q.lerp(C.cream, belly);
    }
    const sh = .82 + fine * .36; q.multiplyScalar(sh); if (carve) { const l = Math.hypot((x - carve.c[0]) / carve.r[0], (y - carve.c[1]) / carve.r[1], (z - carve.c[2]) / carve.r[2]); if (l < 1.12) q.setRGB(.13, .012, .015); } c.set([q.r, q.g, q.b], i * 3);
  }
  const g = geo.clone(); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
}
/* The slice through the middle: a flat, skinned sheet showing skin, fat, muscle, bone, brain and lunch. */
function section(kind, blobs, f, order) {
  const [lo, hi] = bounds(blobs, .02), h = .0085, ny = Math.ceil((hi[1] - lo[1]) / h), nz = Math.ceil((hi[2] - lo[2]) / h), pos = [], col = [], idx = [], id = new Map(), P = BONES[kind], joint = n => P.find(b => b[0] === n), spine = ['hips', 'spine', 'chest', 'neck', 'head'].map(joint).map(b => [b[3], b[4] - .045]);
  const vert = (j, k) => { const key = j * 4096 + k; if (id.has(key)) return id.get(key); let y = lo[1] + j * h, z = lo[2] + k * h, d = f(0, y, z); if (d > 0) { const e = .003, gy = (f(0, y + e, z) - f(0, y - e, z)) / (2 * e), gz = (f(0, y, z + e) - f(0, y, z - e)) / (2 * e), l = gy * gy + gz * gz || 1; y -= gy * d / l; z -= gz * d / l; d = 0; }
    const D = -d, c = new THREE.Color(), n = noise(y * 60, z * 60, 3), hx = joint('head')[3] + .075, inHead = y > joint('head')[3] + .01; let sd = 9; for (let i = 0; i < 4; i++) { const [ay, az] = spine[i], [by, bz] = spine[i + 1], t = clamp(((y - ay) * (by - ay) + (z - az) * (bz - az)) / ((by - ay) ** 2 + (bz - az) ** 2), 0, 1); sd = Math.min(sd, Math.hypot(y - ay - (by - ay) * t, z - az - (bz - az) * t)); }
    if (D < .008) c.set('#e9b9a2'); else if (D < .018) c.set('#e8c98d'); else if (inHead && Math.hypot(y - .93, z - .005) < .122) { if (D < .034) c.set('#f1e8d2'); else c.set(noise(y * 45, z * 45, 1) > .5 ? '#d99a9a' : '#b86d72'); } else if (sd < .02) c.set(Math.sin(y * 170) > -.3 ? '#f1e8d2' : '#a03030'); else if (D > .045 && y < joint('chest')[3] + .02) c.set(n > .55 ? '#c96a5e' : n > .4 ? '#8d2f3a' : '#6e1420'); else c.set(n > .5 ? '#a01620' : '#7d0d16');
    const i = pos.length / 3; pos.push(0, y, z); col.push(c.r, c.g, c.b); id.set(key, i); return i; };
  for (let j = 0; j < ny; j++) for (let k = 0; k < nz; k++) { const y = lo[1] + (j + .5) * h, z = lo[2] + (k + .5) * h; if (f(0, y, z) < h * .3) { const a = vert(j, k), b = vert(j + 1, k), c = vert(j, k + 1), d = vert(j + 1, k + 1); idx.push(a, b, c, b, d, c); } }
  const g = toGeo({ pos: new Float32Array(pos), idx }); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(col), 3)); dress(g, blobs, f, order); const N = g.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 1, 0, 0); return g;
}

/* ---------- fur, blood, soot and cannonball holes, added to the standard material ---------- */
export const goreTint = { value: new THREE.Color('#5a0207') };
function skin(shared, shell, side, extra = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: shell ? .92 : .8, metalness: 0, side: side ?? THREE.FrontSide, ...extra });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, { uShell: { value: shell } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float fur; varying vec3 vB; varying float vF; uniform float uShell, uLen;').replace('#include <begin_vertex>', '#include <begin_vertex>\n vB = position; vF = fur; transformed += normal * fur * uShell * uLen; transformed.y -= fur * uShell * uShell * .35 * uLen;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vB; varying float vF; uniform float uShell, uGore, uBurn, uHole, uGlow, uSeam; uniform vec3 uGoreC, uHoleC;
      float hh(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
      float nn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      if (uHole > 0. && length((vB.xy - uHoleC.xy)) < uHole) discard;
      if (uShell > 0.) { if (vF < .003) discard; vec3 q = vB * 135.; vec3 c = floor(q), f = fract(q) - .5; float r = hh(c + 7.), o = hh(c + 3.) - .5; float d = length(f - vec3(o, hh(c + 1.) - .5, hh(c + 5.) - .5) * .5); if (r < uShell * .85 || d > .62 * (1.08 - uShell)) discard; diffuseColor.rgb *= mix(.5, 1.25, uShell) * (.8 + .4 * r); }
      else diffuseColor.rgb *= vF > .003 ? .42 : 1.;
      float wet = 0.; if (uGore > 0.) { float g = nn(vB * 13. + 2.) * .65 + nn(vB * 38.) * .35; wet = smoothstep(1. - uGore * .75, 1.06 - uGore * .75, g + .12); diffuseColor.rgb = mix(diffuseColor.rgb, uGoreC, wet * .85); }
      if (uSeam > 0. && abs(vB.x) < .0075 && vB.z > -.02 && vB.y > mix(1.15, .22, uSeam)) { diffuseColor.rgb = uGoreC * 3.; wet = 1.; }
      float ember = 0.; if (uBurn > 0.) { float g = nn(vB * 22.); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.012,.01,.01) + .02 * g, uBurn); ember = smoothstep(.7, .86, nn(vB * 34. + 9.) * .75 + nn(vB * 90.) * .25) * uBurn; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .3, wet);').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(1.6,.32,.03) * ember * uGlow;');
  }; m.customProgramCacheKey = () => 'skin' + (side ?? 0) + (extra.clippingPlanes ? 'c' : ''); return m;
}

/* ---------- small hard parts ---------- */
const std = (color, roughness = .6, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o });
let eyeTex = {}; function irisMap(col, cat) {
  const key = col + cat; if (eyeTex[key]) return eyeTex[key]; const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); x.fillStyle = cat ? '#f3ecd8' : '#efe9e2'; x.fillRect(0, 0, 256, 128); x.strokeStyle = 'rgba(170,40,30,.35)'; for (let i = 0; i < 26; i++) { x.beginPath(); const a = i / 26 * 6.28; x.moveTo(64 + Math.cos(a) * 60, 64 + Math.sin(a) * 60); x.lineTo(64 + Math.cos(a + .1) * 34, 64 + Math.sin(a + .1) * 34); x.stroke(); }
  const g = x.createRadialGradient(64, 64, 4, 64, 64, cat ? 33 : 30); g.addColorStop(0, col); g.addColorStop(.75, col); g.addColorStop(1, '#1a1206'); x.fillStyle = g; x.beginPath(); x.arc(64, 64, cat ? 33 : 30, 0, 7); x.fill(); x.fillStyle = '#050304'; x.beginPath(); cat ? x.ellipse(64, 64, 8, 27, 0, 0, 7) : x.arc(64, 64, 22, 0, 7); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return eyeTex[key] = t;
}
export function makeHat(color) {
  const g = new THREE.Group(), pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14; pts.push(new THREE.Vector2(.128 * (1 - t) ** .75 + .012, t * .3)); }
  const cone = new THREE.LatheGeometry(pts, 22), p = cone.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = y / .3, b = t * t; p.setXYZ(i, p.getX(i) + b * .03 + (noise(p.getX(i) * 30, y * 30, 1) - .5) * .012, y * (1 - b * .55) + (noise(y * 25, p.getZ(i) * 25, 4) - .5) * .012, p.getZ(i) - b * .17); } cone.computeVertexNormals();
  const felt = new THREE.Mesh(cone, std(color, .95)); felt.castShadow = true; g.add(felt);
  const fluff = (geo, amp) => { const q = geo.attributes.position, v = V(), n = geo.attributes.normal; for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i); const k = (noise(v.x * 120 + 5, v.y * 120, v.z * 120) - .35) * amp; q.setXYZ(i, v.x + n.getX(i) * k, v.y + n.getY(i) * k, v.z + n.getZ(i) * k); } geo.computeVertexNormals(); return new THREE.Mesh(geo, std('#f1ece2', 1)); };
  const trim = fluff(new THREE.TorusGeometry(.132, .03, 20, 90), .034); trim.rotation.x = Math.PI / 2; trim.castShadow = true; g.add(trim); const pom = fluff(new THREE.SphereGeometry(.04, 26, 20), .03); pom.position.set(.03, .13, -.18); g.add(pom); fuse(g); return g;
}
function boneMesh(a, b, r = .014) {
  const d = b.clone().sub(a), l = d.length(), g = new THREE.Group(), m = boneMat, s = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l * .9, 8), m); s.position.y = l / 2; g.add(s); for (const y of [.03 * l, l * .97]) for (const x of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(r * 1.25, 8, 6), m); k.position.set(x * r * .8, y, 0); g.add(k); } g.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); g.position.copy(a); return g;
}
export const boneMat = std('#e9dfc6', .55, { emissive: '#e9dfc6', emissiveIntensity: .05 }), fleshMat = std('#7a0a12', .3);
function stumpGeo(r) { const g = new THREE.CircleGeometry(r, 24, 0), G = new THREE.RingGeometry(0.0001, r, 26, 7), p = G.attributes.position, c = []; for (let i = 0; i < p.count; i++) { const q = Math.hypot(p.getX(i), p.getY(i)) / r, C = new THREE.Color(q < .3 ? '#f1e8d2' : q < .36 ? '#a03030' : q > .9 ? '#e8b59c' : noise(p.getX(i) * 90, p.getY(i) * 90, 2) > .5 ? '#9d1420' : '#74101a'); c.push(C.r, C.g, C.b); p.setZ(i, (1 - q * q) * r * .28); } g.dispose(); G.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); G.computeVertexNormals(); return G; }
export const stumpMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .28, side: THREE.DoubleSide });

/* ---------- build once per species ---------- */
const CACHE = {};
export function sculpt(kind) {
  if (CACHE[kind]) return CACHE[kind]; const blobs = BLOBS[kind], order = BONES[kind].map(b => b[0]), f = field(blobs, CARVE[kind]), [lo, hi] = bounds(blobs, .02), geo = dress(toGeo(polygonise(f, lo, hi, .0165)), blobs, f, order);
  const jf = field(JAW[kind]), jb = bounds(JAW[kind], .015), jaw = dress(toGeo(polygonise(jf, ...jb, .011)), JAW[kind], jf, ['jaw']); const g = { blobs, order, geo, jaw, f, cut: section(kind, blobs, field(blobs), order), bits: {} };
  const bit = (name, test, extra = []) => { const bs = [...blobs.filter(test), ...extra], ff = field(bs, name === 'head' ? CARVE[kind] : null), bb = bounds(bs, .02), gg = dress(toGeo(polygonise(ff, ...bb, .0165)), bs, ff, order); g.bits[name] = { geo: gg, blobs: bs }; };
  bit('head', b => b.bone === 'head'); bit('arm', b => /^(fore|hand)L/.test(b.bone)); bit('leg', b => /^(shin|foot|leg)L/.test(b.bone)); bit('tail', b => /^tail/.test(b.bone)); return CACHE[kind] = g;
}
const PAINTED = {}; const painted = (look, name) => { const key = look + name; if (PAINTED[key]) return PAINTED[key]; const L = LOOKS[look], S = sculpt(L.kind); return PAINTED[key] = name === 'body' ? paint(S.geo, S.blobs, L, CARVE[L.kind]) : name === 'jaw' ? paint(S.jaw, JAW[L.kind], L) : paint(S.bits[name].geo, S.bits[name].blobs, L, name === 'head' ? CARVE[L.kind] : null); };
const fresh = () => ({ uLen: { value: 1 }, uGore: { value: 0 }, uBurn: { value: 0 }, uGlow: { value: 1 }, uHole: { value: 0 }, uSeam: { value: 0 }, uHoleC: { value: V(0, .5, 0) }, uGoreC: goreTint });

function face(L, head, jaw, o = {}) {
  // eyes, lids, teeth, tongue, whiskers. Positions are absolute rest coordinates minus the bone's own.
  const cat = L.kind === 'cat', at = (m, x, y, z, base) => { m.position.set(x - base[0], y - base[1], z - base[2]); return m; }, HB = BONES[L.kind].find(b => b[0] === 'head').slice(2), JB = BONES[L.kind].find(b => b[0] === 'jaw').slice(2), out = { eyes: [], lids: [], lidMat: null };
  const [ex, ey, ez, er] = EYES[L.kind], eg = new THREE.SphereGeometry(er, 24, 18), lg = new THREE.SphereGeometry(er * 1.09, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lc = std(L.fur, .9); lc.color.multiplyScalar(.62); out.lidMat = lc; lc.userData.c = lc.color.clone();
  for (const d of [1, -1]) {
    const eye = new THREE.Mesh(eg, new THREE.MeshPhysicalMaterial({ map: irisMap(L.iris, cat), roughness: .12, clearcoat: 1, clearcoatRoughness: .05, emissive: new THREE.Color(L.iris), emissiveMap: irisMap(L.iris, cat), emissiveIntensity: .06 })); at(eye, d * ex, ey, ez, HB); eye.rotation.set(-.04, d * (cat ? .16 : .5), 0); const E = new THREE.Group(); E.position.copy(eye.position); eye.position.set(0, 0, 0); E.add(eye); head.add(E); eye.userData.y0 = eye.rotation.y;
    const up = new THREE.Mesh(lg, lc), dn = new THREE.Mesh(lg, lc); const U = new THREE.Group(), D = new THREE.Group(); U.add(up); D.add(dn); dn.rotation.x = Math.PI; U.rotation.y = D.rotation.y = d * (cat ? .16 : .45); E.add(U, D); out.eyes.push(eye); out.lids.push({ U, D, d });
  }
  const enamel = std('#f4eedc', .25), tooth = (p, x, y, z, r, h, base, flip) => { const t = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8), enamel); at(t, x, y, z, base); if (!flip) t.rotation.x = Math.PI; p.add(t); };
  if (cat) { for (const d of [1, -1]) { tooth(head, d * .032, .817, .176, .009, .042, HB); tooth(jaw, d * .024, .826, .165, .007, .03, JB, 1); for (const q of [.013, 0]) tooth(head, d * q, .824, .186, .005, .014, HB); } } else for (const d of [1, -1]) { const t = new THREE.Mesh(new THREE.BoxGeometry(.017, .044, .008), std('#efe0b0', .3)); at(t, d * .0095, .783, .252, HB); head.add(t); }
  const tongue = new THREE.Mesh(new THREE.SphereGeometry(.03, 14, 10), std('#b8434e', .35)); tongue.scale.set(cat ? .95 : .6, .35, 1.8); at(tongue, 0, cat ? .822 : .792, cat ? .12 : .16, JB); jaw.add(tongue); out.tongue = tongue;
  const wm = std(cat ? '#f7f3ea' : '#3a3330', .5); for (const d of [1, -1]) for (let i = 0; i < 5; i++) { const l = (cat ? .19 : .15) * (.8 + (i % 3) * .12), w = new THREE.Mesh(new THREE.CylinderGeometry(.0006, .0018, l, 4), wm), dir = V(d, (i - 2) * .14 - .05, -.12 + (i % 2) * .12).normalize(); w.quaternion.setFromUnitVectors(V(0, 1, 0), dir); at(w, d * (cat ? .055 : .035), (cat ? .855 : .835) + (i - 2) * .006, cat ? .185 : .235, HB); w.position.addScaledVector(dir, l / 2); head.add(w); }
  for (const p of [head, jaw]) { const g = new THREE.Group(); for (const c of [...p.children]) if (c.isMesh && c !== tongue) g.add(c); fuse(g); p.add(g); } return out;
}

const SHELLS = 9;
export class Creature {
  constructor(lookName, o = {}) {
    const L = this.L = LOOKS[lookName], kind = this.kind = L.kind, S = sculpt(kind); this.look = lookName; this.root = new THREE.Group(); this.body = new THREE.Group(); this.root.add(this.body); this.size = (kind === 'cat' ? .98 : .6) * (o.size || 1); this.body.scale.setScalar(this.size);
    const by = this.b = {}, list = BONES[kind].map(([n, p, x, y, z]) => { const b = new THREE.Bone(); b.name = n; const P = p && BONES[kind].find(q => q[0] === p); b.position.set(x - (P ? P[2] : 0), y - (P ? P[3] : 0), z - (P ? P[4] : 0)); by[n] = b; (p ? by[p] : this.body).add(b); b.userData.rest = b.position.clone(); return b; });
    this.body.scale.setScalar(1); this.root.updateMatrixWorld(true); const skel = this.skel = new THREE.Skeleton(list); this.body.scale.setScalar(this.size);
    this.u = fresh(); this.planes = o.clip ? [new THREE.Plane()] : null; const ex = this.planes ? { clippingPlanes: this.planes, clipShadows: true } : {}; this.meshes = [];
    const add = (geo, sk, parent) => { for (let i = 0; i <= SHELLS; i += sk ? 1 : 3) { const m = sk ? new THREE.SkinnedMesh(geo, skin(this.u, i / SHELLS, undefined, ex)) : new THREE.Mesh(geo, skin(this.u, i / SHELLS, undefined, ex)); if (sk) { m.bind(skel, new THREE.Matrix4()); m.frustumCulled = false; } m.castShadow = i === 0; m.receiveShadow = true; parent.add(m); this.meshes.push(m); } };
    add(painted(lookName, 'body'), true, this.body); const jr = BONES[kind].find(b => b[0] === 'jaw'), jh = new THREE.Group(); jh.position.set(-jr[2], -jr[3], -jr[4]); by.jaw.add(jh); add(painted(lookName, 'jaw'), false, jh);
    this.face = face(L, by.head, by.jaw); this.hat = makeHat(L.hat); const hy = kind === 'cat' ? [0, 1.048 - .82, -.02] : [0, .97 - .79, -.015]; by.head.scale.setScalar(this.hs = kind === 'cat' ? 1.16 : 1.12); this.hat.position.set(...hy); this.hat.rotation.set(-.16, 0, .1); this.hat.scale.setScalar(kind === 'cat' ? .8 : .74); by.head.add(this.hat);
    if (this.planes) { this.cut = new THREE.SkinnedMesh(S.cut, new THREE.MeshStandardMaterial({ color: '#a89090', vertexColors: true, roughness: .62, envMapIntensity: .5, side: THREE.DoubleSide })); this.cut.bind(skel, new THREE.Matrix4()); this.cut.frustumCulled = false; this.body.add(this.cut); this.body.traverse(q => { if (q.material && !q.material.clippingPlanes && q !== this.cut) { q.material = q.material.clone(); q.material.clippingPlanes = this.planes; } }); }
    this.stumps = {}; const st = (n, bone, off, r, dir) => { const m = new THREE.Mesh(stumpGeo(r), stumpMat); m.position.set(...off); m.quaternion.setFromUnitVectors(V(0, 0, 1), V(...dir).normalize()); m.visible = false; by[bone].add(m); this.stumps[n] = m; }; st('head', 'neck', [0, .035, 0], .085, [0, 1, .12]); st('armL', 'chest', [.14, .04, 0], .056, [1, -.6, 0]); st('armR', 'chest', [-.14, .04, 0], .056, [-1, -.6, 0]);
    this.bonesOnly = this.makeBones(kind); this.bonesOnly.forEach(m => m.visible = false); this.tube = new THREE.Mesh(new THREE.CylinderGeometry(.105, .105, .34, 28, 1, true), new THREE.MeshStandardMaterial({ color: '#7a0a12', roughness: .25, side: THREE.BackSide })); this.tube.rotation.x = Math.PI / 2; this.tube.position.set(0, .06, 0); this.tube.visible = false; by.spine.add(this.tube);
    this.grip = new THREE.Group(); by.handR.add(this.grip); this.cur = {}; this.yaw = 0; this.t = Math.random() * 9; this.blink = 2; this.lost = {};
  }
  makeBones(kind) {
    const by = this.b, out = [], P = n => { const q = BONES[kind].find(b => b[0] === n); return V(q[2], q[3], q[4]); }, link = (n, to, r) => { const a = P(n), m = boneMesh(V(0, 0, 0), (to instanceof THREE.Vector3 ? to : P(to)).clone().sub(a), r); by[n].add(m); out.push(m); };
    for (const s of ['L', 'R']) { link('arm' + s, 'fore' + s); link('fore' + s, 'hand' + s, .012); link('leg' + s, 'shin' + s, .017); link('shin' + s, 'foot' + s, .013); link('foot' + s, P('foot' + s).add(V(0, -.02, .12)), .011); link('hand' + s, P('hand' + s).add(V(s === 'L' ? .04 : -.04, -.05, .02)), .01); }
    link('hips', 'spine', .02); link('spine', 'chest', .02); link('chest', 'neck', .02); link('neck', 'head', .018); for (let i = 0; i < 4; i++) link('tail' + i, 'tail' + (i + 1), .009);
    for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(.092 - i * .008, .009, 6, 22), boneMat); r.rotation.x = Math.PI / 2 - .15; r.scale.set(1, .75, 1); r.position.set(0, -.04 + i * .035, .02); by.chest.add(r); out.push(r); }
    const f0 = field([B('h', [0, .92, .01], null, .125, 0, 'fur', 0), B('h', [0, .855, .1], [0, .85, .16], .06, .042, 'fur', 0)]), f = (x, y, z) => Math.max(f0(x, y, z), -(Math.hypot(Math.abs(x) - .056, y - .915, z - .125) - .042), -(Math.hypot(x, (y - .872), z - .2) - .016)), dy = kind === 'cat' ? 0 : -.05, sk = toGeo(polygonise(f, [-.16, .77, -.15], [.16, 1.08, .24], .014)); sk.computeVertexNormals();
    const m = new THREE.Mesh(sk, boneMat), H = BONES[kind].find(b => b[0] === 'head'); m.position.set(0, -H[3] + dy, -H[4]); by.head.add(m); out.push(m); this.skullGeo = sk; const j = boneMesh(V(0, -.02, 0), V(0, -.025, .11), .014); by.jaw.add(j); out.push(j); return out;
  }
  lose(part) { // head, armL, armR
    this.lost[part] = 1; if (this.stumps[part]) this.stumps[part].visible = true; }
  reset() { this.lost = {}; Object.values(this.stumps).forEach(s => s.visible = false); this.xray(false); this.hat.visible = true; this.tube.visible = false; this.u.uBurn.value = 0; this.u.uHole.value = 0; this.u.uSeam.value = 0; this.u.uLen.value = 1; this.body.scale.setScalar(this.size); this.body.rotation.set(0, 0, 0); this.body.position.set(0, 0, 0); this.root.visible = true; this.root.rotation.set(0, 0, 0); this.cur = {}; for (const k in this.b) this.b[k].scale.setScalar(k === 'head' ? this.hs : 1); }
  xray(on) { if (this._x === on) return; this._x = on; this.meshes.forEach(m => m.visible = !on); this.face.eyes.forEach(e => e.parent.visible = !on); this.bonesOnly.forEach(m => m.visible = on); }
  hole(r) { this.u.uHole.value = r; this.u.uHoleC.value.set(0, this.kind === 'cat' ? .555 : .5, 0); this.tube.visible = r > 0; }
  /* Blend towards a pose. T holds joint angles; anything missing relaxes to its default. */
  pose(T, dt, rate = 16) {
    this.t += dt; const c = this.cur, k = 1 - Math.exp(-rate * dt), t = this.t, D = { hipY: 0, hipX: 0, hipY2: 0, hipZ: 0, spX: 0, spY: 0, spZ: 0, chX: 0, hdX: 0, hdY: 0, hdZ: 0, jaw: 0, lid: .3, tilt: 0, aLx: 0, aLz: -.55, aLy: 0, eL: -.35, aRx: 0, aRz: -.55, aRy: 0, eR: -.35, lLx: 0, lLz: 0, kL: 0, fL: 0, lRx: 0, lRz: 0, kR: 0, fR: 0, tail: 0, tlX: 0, look: 0 };
    for (const n in D) { const v = T[n] ?? D[n]; c[n] = c[n] === undefined ? v : c[n] + (v - c[n]) * k; } const b = this.b, r = (n, x, y = 0, z = 0) => b[n].rotation.set(x, y, z), rest = b.hips.userData.rest;
    b.hips.position.set(rest.x, rest.y + c.hipY, rest.z); r('hips', c.hipX, c.hipY2, c.hipZ); r('spine', c.spX * .5, c.spY * .5, c.spZ * .5); r('chest', c.spX * .5 + c.chX + Math.sin(t * 2.2) * .015, c.spY * .5, c.spZ * .5); r('neck', c.hdX * .35, c.hdY * .35, c.hdZ * .3); r('head', c.hdX * .65, c.hdY * .65, c.hdZ * .7); r('jaw', c.jaw);
    r('armL', c.aLx, c.aLy, c.aLz); r('armR', c.aRx, -c.aRy, -c.aRz); r('foreL', c.eL); r('foreR', c.eR); r('legL', c.lLx, 0, c.lLz); r('legR', c.lRx, 0, -c.lRz); r('shinL', c.kL); r('shinR', c.kR); r('footL', c.fL); r('footR', c.fR);
    for (let i = 0; i < 5; i++) r('tail' + i, c.tlX * (i ? .5 : 1) + Math.sin(t * 3 - i * .8) * .06, Math.sin(t * 2.6 - i * .7) * (.12 + i * .06) * (1 + c.tail * 2)); for (const p in this.lost) { const n = p === 'head' ? 'head' : p; b[n].scale.setScalar(.001); }
    this.face.lidMat.color.copy(this.face.lidMat.userData.c).multiplyScalar(1 - .96 * this.u.uBurn.value); this.blink -= dt; if (this.blink < -.12) this.blink = 1.5 + Math.random() * 4; const shut = T.shut ? 1 : this.blink < 0 && !T.wide ? 1 : 0, open = shut ? 0 : 1 - clamp(c.lid, 0, 1); for (const { U, D: dn, d } of this.face.lids) { U.rotation.x = -open * 1.25 + .08; U.rotation.z = c.tilt * d; dn.rotation.x = open * .85; } for (const e of this.face.eyes) e.rotation.y = e.userData.y0 + c.look * .4;
    if (this.face.tongue) this.face.tongue.scale.z = T.tongue ? 3 : 1.8;
  }
  clipTo(side) { // keep the half on this side (+1 is his left)
    this.root.updateMatrixWorld(true); const m = this.body.matrixWorld, n = V(side, 0, 0).transformDirection(m), p = V(0, 0, 0).applyMatrix4(m); this.planes[0].setFromNormalAndCoplanarPoint(n, p); }
  copyPose(o) { for (const n in o.b) { this.b[n].quaternion.copy(o.b[n].quaternion); this.b[n].position.copy(o.b[n].position); } this.u.uGore.value = o.u.uGore.value; }
}
/* A loose, furry piece: head, arm, leg or tail */
export function furryBit(look, name) {
  const g = new THREE.Group(), L = LOOKS[look], S = sculpt(L.kind), geo = painted(look, name); geo.computeBoundingBox(); const c = geo.boundingBox.getCenter(V()), u = fresh(), inner = new THREE.Group(); u.uGore.value = .45; inner.position.copy(c).negate(); for (let i = 0; i <= 4; i++) { const m = new THREE.Mesh(geo, skin(u, i / 4)); m.castShadow = !i; inner.add(m); } g.add(inner);
  const cap = (x, y, z, r, d) => { const m = new THREE.Mesh(stumpGeo(r), stumpMat); m.position.set(x, y, z); m.quaternion.setFromUnitVectors(V(0, 0, 1), V(...d).normalize()); inner.add(m); }, cat = L.kind === 'cat';
  if (name === 'head') { const H = new THREE.Group(), J = new THREE.Group(), hb = BONES[L.kind].find(b => b[0] === 'head'), jb = BONES[L.kind].find(b => b[0] === 'jaw'); H.position.set(hb[2], hb[3], hb[4]); J.position.set(jb[2], jb[3], jb[4]); inner.add(H, J); const F = face(L, H, J); for (const { U, D, d } of F.lids) { U.rotation.x = -.95; U.rotation.z = -.25 * d; D.rotation.x = .8; } F.eyes.forEach((e, i) => e.rotation.y += i ? .5 : -.5); F.tongue.scale.z = 3; J.rotation.x = .5; const jg = new THREE.Group(); jg.position.copy(J.position).negate(); J.add(jg); for (let i = 0; i < 3; i++) jg.add(new THREE.Mesh(painted(look, 'jaw'), skin(u, i / 3))); cap(0, cat ? .79 : .75, .01, .08, [0, -1, -.1]); }
  else if (name === 'arm') cap(cat ? .235 : .21, cat ? .568 : .54, .02, .042, [-.7, .7, 0]); else if (name === 'leg') cap(.085, cat ? .4 : .34, 0, .07, [0, 1, 0]); else cap(0, cat ? .37 : .28, -.06, .042, [0, 0, 1]);
  g.scale.setScalar(cat ? .98 : .6); g.userData.look = look; return g;
}
export function skullMesh() { const s = Object.values(CACHE)[0]; return s; }
