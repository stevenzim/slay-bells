// Blood, bits, smoke, fire and flashes in 3D. Callers use the game's own coordinates (pixels, y down); W() converts.
import * as THREE from 'three'; import { fuse } from './fuse.js'; import { furryBit, boneMat, makeHat, LOOKS, goreTint, stumpMat } from './creature.js';
export const FL = [696, 543, 390, 237], X = x => (x - 640) / 100, Y = y => (696 - y) / 100, WALL = -1.46, EDGE = .55, GROUND = -.16;
const R = (a, b) => a + Math.random() * (b - a), one = a => a[Math.random() * a.length | 0], V = (x, y, z) => new THREE.Vector3(x, y, z), RED = ['#780a0e', '#66060a', '#8a0d12', '#560408'], SWEET = ['#ff7fa8', '#ffd166', '#6fe0b0', '#7cc8f0', '#ffffff'];
export const holesIn = []; // [floor, x0, x1] gaps in the floors, filled in by the house
const floorsY = FL.map(Y); export const floorUnder = (x, y, z) => { if (z > EDGE) return GROUND; for (let f = 3; f >= 0; f--) if (y >= floorsY[f] - .05 && Math.abs(x) < (f === 3 ? 5.6 : 6)) { if (z > -.3 && z < .32 && holesIn.some(h => h[0] === f && x > h[1] && x < h[2])) continue; return floorsY[f]; } return GROUND; };

function splatAtlas() { // 4 x 4 blots; the bottom row has drips for walls
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'); x.fillStyle = '#fff';
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const cx = i * 256 + 128, cy = j * 256 + (j === 3 ? 62 : 128), big = j === 3 ? 38 : R(44, 60); x.beginPath(); for (let k = 0; k <= 40; k++) { const a = k / 40 * 6.283, r = big * (1 + .22 * Math.sin(a * 3 + i * 2 + j) + .16 * Math.sin(a * 7 + i) + R(-.06, .06)); x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.fill();
    for (let k = 0; k < 26; k++) { const a = R(0, 6.28), d = R(big, j === 3 ? 58 : 112), r = R(1.5, 9) * (1.3 - d / 130); x.beginPath(); x.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, Math.max(.8, r * 1.5), Math.max(.8, r), a, 0, 7); x.fill(); if (Math.random() < .4) { x.lineWidth = r * .8; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(cx + Math.cos(a) * big * .8, cy + Math.sin(a) * big * .8); x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); x.stroke(); } }
    if (j === 3) for (let k = 0; k < 6; k++) { const px = cx + R(-34, 34), l = R(40, 150), w = R(3, 7); x.beginPath(); x.roundRect(px - w / 2, cy, w, l, w / 2); x.fill(); x.beginPath(); x.arc(px, cy + l, w * .85, 0, 7); x.fill(); } }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t;
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S3 = V(1, 1, 1), P3 = V(0, 0, 0), UP = V(0, 1, 0), C3 = new THREE.Color();

class Decals {
  constructor(scene, max = 900) {
    this.max = max; this.n = 0; this.live = []; const g = new THREE.PlaneGeometry(1, 1); this.cell = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2); g.setAttribute('cell', this.cell);
    const m = new THREE.MeshStandardMaterial({ alphaMap: splatAtlas(), transparent: true, depthWrite: false, roughness: .22, envMapIntensity: 1.6, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 cell;').replace('#include <uv_vertex>', '#include <uv_vertex>\n vAlphaMapUv = (uv + cell) * .25;'); };
    this.mesh = new THREE.InstancedMesh(g, m, max); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.setColorAt(0, C3.set('#fff')); this.mesh.renderOrder = 2; scene.add(this.mesh);
  }
  add(p, normal, size, col, o = {}) {
    const i = this.n++ % this.max, wall = o.wall; this.mesh.count = Math.min(this.n, this.max); this.cell.setXY(i, Math.random() * 4 | 0, wall ? 0 : 1 + (Math.random() * 3 | 0)); this.cell.needsUpdate = true; Q.setFromUnitVectors(V(0, 0, 1), normal); const q = Q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), wall ? 0 : R(0, 6.28)));
    this.mesh.setColorAt(i, C3.set(col)); this.mesh.instanceColor.needsUpdate = true; const d = { i, p: p.clone().addScaledVector(normal, .003 + (i % 40) * .00012), q, s: size, grow: o.grow || .12, t: 0, wall }; this.live = this.live.filter(l => l.i !== i); this.live.push(d); this.place(d);
  }
  place(d) { const k = Math.min(1, d.t / d.grow), e = 1 - (1 - k) ** 3; const sx = d.s * (d.wall ? 1 : .25 + .75 * e), sy = d.s * (.35 + .65 * e); P3.copy(d.p); if (d.wall) P3.y += (d.s - sy) * .25 * 1; M4.compose(P3, d.q, S3.set(sx, sy, 1)); this.mesh.setMatrixAt(d.i, M4); this.mesh.instanceMatrix.needsUpdate = true; }
  update(dt) { for (const d of this.live) { d.t += dt; this.place(d); } this.live = this.live.filter(d => d.t < d.grow); }
  clear() { this.n = 0; this.live = []; this.mesh.count = 0; }
}
class Drops {
  constructor(scene, fx, max = 1400) { this.fx = fx; this.max = max; this.p = []; this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: .12 }), max); this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.castShadow = false; this.mesh.setColorAt(0, C3.set('#fff')); scene.add(this.mesh); }
  add(p, v, r, col) { if (this.p.length >= this.max) this.p.shift(); this.p.push({ p, v, r, c: new THREE.Color(col), col, life: 5 }); }
  update(dt) {
    const f = this.fx; for (const d of this.p) { const y0 = d.p.y; d.v.y -= 11 * dt; d.p.addScaledVector(d.v, dt); d.life -= dt; if (d.p.z < WALL && d.p.y > 0 && Math.abs(d.p.x) < 6 && d.p.y < 6) { d.life = 0; if (Math.random() < .75) f.decals.add(V(d.p.x, d.p.y, WALL + .004), V(0, 0, 1), d.r * R(18, 34), d.col, { wall: d.r > .02, grow: d.r > .02 ? R(1, 4) : .1 }); }
      else { const fl = floorUnder(d.p.x, y0, d.p.z); if (d.p.y <= fl && d.v.y < 0) { d.life = 0; if (Math.random() < .85) f.decals.add(V(d.p.x, fl, d.p.z), UP, d.r * R(16, 32), d.col); } } }
    this.p = this.p.filter(d => d.life > 0); let i = 0; for (const d of this.p) { const sp = d.v.length(), st = 1 + Math.min(2.6, sp * .3); Q.setFromUnitVectors(UP, P3.copy(d.v).normalize()); M4.compose(d.p, Q, S3.set(d.r, d.r * st, d.r)); this.mesh.setMatrixAt(i, M4); this.mesh.setColorAt(i, d.c); i++; } this.mesh.count = i; this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
/* Camera-facing puffs: smoke, fire, sparks, flashes. add = 1 glows, add = 0 is solid. */
class Puffs {
  constructor(scene, max = 1600) {
    this.max = max; this.p = []; const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2); g.index = q.index; g.setAttribute('position', q.attributes.position); this.a = ['a0', 'a1', 'a2'].map(n => { const b = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; }); this.g = g;
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { uT: { value: 0 } },
      vertexShader: 'attribute vec4 a0,a1,a2; varying vec2 u; varying vec4 c; varying vec4 k; void main(){ u=position.xy; c=a1; k=a2; float s=sin(a2.x), o=cos(a2.x); vec4 m=viewMatrix*vec4(a0.xyz,1.); m.xy += mat2(o,s,-s,o)*(position.xy*vec2(a0.w, a0.w*a2.w)); gl_Position=projectionMatrix*m; }',
      fragmentShader: `varying vec2 u; varying vec4 c; varying vec4 k; float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        void main(){ float r=length(u); if(r>1.) discard; float a; if(k.z<.5){ float w=n(u*2.2+k.y)*.6+n(u*5.+k.y*2.)*.4; a=smoothstep(1.,.15,r+(w-.5)*.9); } else a=pow(1.-r,2.2); a*=c.a; gl_FragColor=vec4(c.rgb*a*(k.z<.5?(.7+.5*n(u*3.+k.y)):1.), k.z<.5?a:0.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; scene.add(this.mesh);
  }
  add(p, v, o) { if (this.p.length >= this.max) this.p.shift(); this.p.push({ p, v, r: .2, grow: .6, life: 1, drag: 2, g: 0, add: 0, a: .8, ys: 1, col: [.3, .3, .3], ...o, t: 0, rot: R(0, 6.28), seed: R(0, 50), spin: R(-1, 1) }); }
  update(dt) { let i = 0; const [A, B, C] = this.a; for (const q of this.p) { q.t += dt; const k = Math.exp(-q.drag * dt); q.v.multiplyScalar(k); q.v.y += q.g * dt; q.p.addScaledVector(q.v, dt); q.r += q.grow * dt; q.rot += q.spin * dt; } this.p = this.p.filter(q => q.t < q.life);
    for (const q of this.p) { const u = q.t / q.life, f = Math.min(1, u * 12) * (1 - u) ** (q.add ? 1.1 : 1.6), c = q.cool ? [q.col[0], q.col[1] * (1 - u * .75), q.col[2] * (1 - u)] : q.col; A.setXYZW(i, q.p.x, q.p.y, q.p.z, q.r); B.setXYZW(i, c[0], c[1], c[2], q.a * f); C.setXYZW(i, q.rot, q.seed, q.add ? 1 : 0, q.ys); i++; } this.g.instanceCount = i; for (const b of this.a) b.needsUpdate = true; }
}

/* ---------- loose bits ---------- */
const std = (color, roughness = .5, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, ...o }), MT = {};
const meshy = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; return m; };
function makeBit(kind, data) {
  const g = new THREE.Group(), add = (geo, mat, x = 0, y = 0, z = 0, f) => { const m = meshy(geo, mat); m.position.set(x, y, z); if (f) f(m); g.add(m); return m; }, meat = MT.meat ||= std('#8e1420', .25), fat = MT.fat ||= std('#e8c9a0', .4), gut = MT.gut ||= std('#c0606a', .22), white = MT.white ||= std('#f6f0e6', .15);
  if (/^(head|arm|leg|tail)$/.test(kind)) return furryBit(data || 'ginger', kind);
  if (kind === 'bone') { add(new THREE.CylinderGeometry(.016, .016, .2, 8), boneMat); for (const y of [-.1, .1]) for (const x of [-.017, .017]) add(new THREE.SphereGeometry(.024, 10, 8), boneMat, x, y); }
  else if (kind === 'ribs') { add(new THREE.CylinderGeometry(.014, .014, .22, 8), boneMat); for (let i = 0; i < 4; i++) add(new THREE.TorusGeometry(.085, .01, 6, 18, 4.6), boneMat, 0, -.08 + i * .05, .07, m => { m.rotation.set(Math.PI / 2, 0, .8); }); add(new THREE.SphereGeometry(.05, 10, 8), meat, 0, 0, .04); }
  else if (kind === 'eye') { add(new THREE.SphereGeometry(.045, 18, 14), white); add(new THREE.SphereGeometry(.026, 14, 10), std('#b59a10', .1), 0, 0, .026); add(new THREE.SphereGeometry(.013, 10, 8), std('#050303', .1), 0, 0, .043); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, 0, -.04), V(.02, .01, -.08), V(-.01, -.01, -.13)]), 10, .009, 6), meat); }
  else if (kind === 'guts') { const pts = []; for (let i = 0; i < 16; i++) pts.push(V(Math.sin(i * 1.7) * .07 + i * .012 - .09, Math.cos(i * 2.1) * .045, Math.sin(i * 1.1 + 1) * .06)); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, .024, 8), gut); }
  else if (kind === 'steak') { add(new THREE.CylinderGeometry(.085, .08, .03, 20), meat, 0, 0, 0, m => m.scale.z = .75); add(new THREE.TorusGeometry(.08, .012, 8, 26), fat, 0, 0, 0, m => { m.rotation.x = Math.PI / 2; m.scale.y = .75; }); add(new THREE.CylinderGeometry(.018, .018, .034, 12), boneMat, .03, 0, 0); }
  else if (kind === 'sausage') { for (let i = 0; i < 3; i++) add(new THREE.CapsuleGeometry(.03, .1, 6, 12), MT.saus ||= std('#a8573f', .3), -.13 + i * .13, Math.abs(i - 1) * -.02, 0, m => m.rotation.z = Math.PI / 2 + (i - 1) * .4); }
  else if (kind === 'hat') { const h = makeHat(data || '#8e1018'); g.add(h); h.position.y = -.05; }
  else if (kind === 'skull') { add(new THREE.SphereGeometry(.12, 18, 14), boneMat); add(new THREE.BoxGeometry(.1, .06, .1), boneMat, 0, -.09, .06); for (const x of [-.045, .045]) add(new THREE.SphereGeometry(.033, 12, 10), std('#120a08', 1), x, -.005, .1); }
  else if (kind === 'ash') { add(new THREE.IcosahedronGeometry(R(.03, .07), 0), MT.ash ||= std('#15120f', 1)); }
  else if (kind === 'ice') add(new THREE.IcosahedronGeometry(.05, 0), MT.ice ||= std('#cfeaff', .05, { transparent: true, opacity: .7 }));
  else if (kind === 'candy') { const c = one(SWEET); add(new THREE.SphereGeometry(.055, 16, 12), std(c, .15)); for (const d of [-1, 1]) add(new THREE.ConeGeometry(.04, .06, 10), std(c, .3), d * .075, 0, 0, m => m.rotation.z = d * Math.PI / 2); }
  else if (kind === 'cane') { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 8; const q = cv.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, 64, 8); q.fillStyle = '#c4101c'; for (let i = 0; i < 8; i++) q.fillRect(i * 8, 0, 4, 8); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const pts = [V(0, -.13, 0), V(0, .08, 0)]; for (let i = 1; i <= 6; i++) pts.push(V(-.05 + Math.cos(i / 6 * Math.PI) * .05, .08 + Math.sin(i / 6 * Math.PI) * .05, 0)); add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .018, 10), MT.cane ||= std('#fff', .15, { map: t })); }
  else if (kind === 'bauble') { add(new THREE.SphereGeometry(.06, 20, 16), std(one(['#a01018', '#c8952c', '#1c5c9c']), .08, { metalness: .7 })); add(new THREE.CylinderGeometry(.016, .016, .02, 10), std('#c8a040', .3, { metalness: 1 }), 0, .065); }
  else { for (let i = 0; i < 6; i++) add(new THREE.IcosahedronGeometry(R(.03, .06), 1), MT.fluff ||= std('#fbf7f2', 1), R(-.05, .05), R(-.03, .03), R(-.05, .05)); }
  return g;
}
const RAD = { head: .15, hat: .06, bone: .025, ash: .03, eye: .045 };

export class FX3 {
  constructor(scene) { this.scene = scene; this.decals = new Decals(scene); this.drops = new Drops(scene, this); this.puffs = new Puffs(scene); this.bits = []; this.pool = {}; this.words = []; this.lights = [0, 1, 2].map(() => { const l = new THREE.PointLight('#ffb060', 0, 9, 1.4); scene.add(l); return { l, t: 0, d: 1, i: 0 }; }); this.shake = 0; this.later = []; }
  col() { return Opt.nice ? one(SWEET) : one(RED); }
  reset() { this.drops.p = []; this.puffs.p = []; for (const b of this.bits) this.free(b); this.bits = []; this.words = []; this.later = []; this.decals.clear(); goreTint.value.set(Opt.nice ? '#ff9cc4' : '#5a0207'); stumpMat.color.set(Opt.nice ? '#ffd9e8' : '#ffffff'); }
  /* game-pixel helpers, same names as the old engine */
  blood(x, y, n = 20, o = {}) { const s = o.s || 1; if (n >= 40) this.splash(x, y, n * s, o); for (let i = 0; i < n; i++) { const a = o.dir !== undefined ? o.dir + R(-1, 1) * (o.spread ?? .5) : R(0, 6.28), v = R(.25, 1) * (o.v || 420) / 100; this.drops.add(V(X(x) + R(-.04, .04), Y(y) + R(-.04, .04), (o.z || 0) + R(-.06, .06)), V(Math.cos(a) * v, -Math.sin(a) * v + (o.lift || 0) / 100, R(-1, .3) * Math.min(1.9, o.zv ?? 1.6) * Math.min(1, v / 3)), R(.008, .03) * s * (Math.random() < .12 ? 1.6 : 1), this.col()); } }
  splash(x, y, n, o = {}) { // blood that reaches the wall behind, a moment later
    const w = Math.min(1.5, (o.v || 420) / 480), dx = o.dir === undefined ? 0 : Math.cos(o.dir), dy = o.dir === undefined ? 0 : -Math.sin(o.dir), cx = X(x), cy = Y(y); if (Math.abs(cx) > 5.9) return;
    for (let i = 0; i < Math.min(26, n / 5); i++) { const far = R(0, 1), px = cx + dx * far * w + (R(-1, 1) + R(-1, 1)) * .34 * w, py = cy + dy * far * .5 * w + (R(-1, 1) + R(-1, 1)) * .22 * w, f = floorsY.findLast(q => cy > q - .1) ?? 0; if (py < f + .05 || py > f + 1.32) continue; const big = Math.random() < .35; this.later.push({ t: .1 + far * .22, p: V(px, py, WALL + .012), s: big ? R(.45, .95) : R(.12, .38), big, c: this.col() }); }
  }
  pool_(x, y, r = .5, z = 0) { const fl = floorUnder(X(x), Y(y) + .05, z); this.decals.add(V(X(x), fl, z), UP, r * 3.6, this.col(), { grow: 3.2 }); }
  gib(kind, x, y, o = {}) { if (Opt.nice && !/^(hat|ash|ice|candy|cane|bauble|stuffing|head)$/.test(kind)) kind = one(['candy', 'cane', 'bauble', 'stuffing', 'candy']); const key = kind + (o.data || ''), free = (this.pool[key] ||= []).pop() || (() => { const m = makeBit(kind, o.data); if (!/^(head|arm|leg|tail)$/.test(kind)) fuse(m); return m; })(); this.scene.add(free); free.visible = true; const b = { key, o: free, p: V(X(x), Y(y), (o.z || 0) + R(-.05, .1)), v: V((o.vx ?? R(-330, 330)) / 100, -(o.vy ?? R(-720, -260)) / 100, o.vz ?? R(-.9, 1.3)), w: V(R(-9, 9), R(-9, 9), R(-9, 9)), r: RAD[kind] || .04, t: 0, life: o.life || 14, n: 0, drip: !Opt.nice && !/hat|bone|skull|ash|ice/.test(kind), s: (o.s || 1) }; free.userData.base ??= free.scale.x; free.scale.setScalar(free.userData.base * b.s); free.rotation.set(R(0, 6), R(0, 6), R(0, 6)); this.bits.push(b); if (this.bits.length > 64) this.free(this.bits.shift()); return b; }
  free(b) { this.scene.remove(b.o); this.pool[b.key].push(b.o); }
  gibs(look, x, y, n = 10, o = {}) { const small = LOOKS[look].kind === 'mouse', set = small ? ['arm', 'leg', 'bone', 'eye', 'guts', 'tail', 'steak', 'bone'] : ['arm', 'leg', 'eye', 'guts', 'bone', 'steak', 'ribs', 'tail', 'arm', 'leg', 'eye', 'bone', 'guts', 'steak']; for (let i = 0; i < n; i++) { const k = set[i % set.length]; this.gib(k, x + R(-12, 12), y + R(-25, 12), { ...o, data: /arm|leg|tail/.test(k) ? look : undefined, s: small && !/arm|leg|tail/.test(k) ? .6 : 1 }); } }
  puff(x, y, n = 10, o = {}) { for (let i = 0; i < n; i++) { const a = R(0, 6.28), v = R(.2, 1) * (o.v || 120) / 100; this.puffs.add(V(X(x) + R(-.08, .08), Y(y) + R(-.08, .08), (o.z ?? .1) + R(-.15, .15)), V(Math.cos(a) * v, Math.sin(a) * v + (o.up || 30) / 100, R(-.5, .5) * v), { r: R(.05, .14) * (o.r || 1), grow: R(.2, .5) * (o.r || 1), life: R(.5, 1.3) * (o.life || 1), col: o.col || [.1, .09, .085], a: o.a || .55, add: o.add || 0, cool: o.cool, g: o.g ?? .4 }); } }
  fire(x, y, n = 1, o = {}) { for (let i = 0; i < n; i++) this.puffs.add(V(X(x) + R(-1, 1) * (o.w || .1), Y(y), (o.z || 0) + R(-.08, .08)), V((o.vx || 0) / 100 + R(-.2, .2), R(.5, 1.5) * (o.up || 1), (o.vz || 0) + R(-.15, .15)), { r: R(.07, .15) * (o.r || 1), grow: -.03, life: R(.25, .6), add: 1, cool: 1, col: [3.2, 1.25, .3], a: .8, drag: 1, ys: 1.5 }); }
  spark(x, y, n = 10, o = {}) { for (let i = 0; i < n; i++) { const a = R(0, 6.28), v = R(.3, 1) * (o.v || 380) / 100; this.puffs.add(V(X(x), Y(y), (o.z ?? .1)), V(Math.cos(a) * v, Math.sin(a) * v, R(-.6, .6) * v), { r: R(.012, .03), grow: 0, life: R(.25, .8), add: 1, col: o.col || [5, 2.6, .8], a: 1, drag: 1.4, g: -7 }); } }
  flash(x, y, i = 40, d = .3, col = '#ffb060', z = .5) { const f = this.lights.reduce((a, b) => a.i * a.t < b.i * b.t ? a : b); f.l.color.set(col); f.l.position.set(X(x), Y(y), z); f.i = i; f.t = 1; f.d = d; }
  boom(x, y, k = 1) { Sfx.boom(); this.flash(x, y, 90 * k, .45); this.shake = Math.max(this.shake, .22 * k); for (let i = 0; i < 26 * k; i++) this.puffs.add(V(X(x), Y(y), R(-.1, .3)), V(R(-1, 1), R(-.6, 1.2), R(-.6, .9)).normalize().multiplyScalar(R(1, 5.5) * k), { r: R(.12, .26) * k, grow: .5, life: R(.25, .6), add: 1, cool: 1, col: [4.5, 1.8, .5], a: .9, drag: 5 }); this.puff(x, y, 26 * k, { v: 330 * k, up: 90, r: 2 * k, life: 1.6, a: .6 }); this.spark(x, y, 40 * k, { v: 800 }); }
  word(s, x, y, o = {}) { this.words.push({ s, x, y, t: 0, life: o.life || 1.3, size: o.size || 40, col: o.col || '#f3e3c0', still: o.still }); if (this.words.length > 6) this.words.shift(); }
  update(dt) {
    for (const l of this.later) if ((l.t -= dt) <= 0) this.decals.add(l.p, V(0, 0, 1), l.s, l.c, { wall: l.big, grow: l.big ? R(1.2, 4) : .1 }); this.later = this.later.filter(l => l.t > 0); this.drops.update(dt); this.decals.update(dt); this.puffs.update(dt); this.shake = Math.max(0, this.shake - dt * .55); for (const f of this.lights) { f.t = Math.max(0, f.t - dt / f.d); f.l.intensity = f.i * f.t * f.t; }
    for (const b of this.bits) { b.t += dt; if (!b.rest) { const y0 = b.p.y; b.v.y -= 12 * dt; b.p.addScaledVector(b.v, dt); b.o.rotation.x += b.w.x * dt; b.o.rotation.y += b.w.y * dt; b.o.rotation.z += b.w.z * dt; if (b.p.z < WALL + b.r && b.p.y < 6) { b.p.z = WALL + b.r; b.v.z *= -.4; if (b.drip && b.n < 2) this.decals.add(V(b.p.x, b.p.y, WALL + .004), V(0, 0, 1), R(.2, .4), this.col(), { wall: 1, grow: 2 }); } if (Math.abs(b.p.x) > 5.9 && y0 > 0 && b.p.z < EDGE) { b.p.x = Math.sign(b.p.x) * 5.9; b.v.x *= -.5; }
        const fl = floorUnder(b.p.x, y0, b.p.z) + b.r; if (b.p.y < fl && b.v.y < 0) { b.p.y = fl; b.v.y *= -.36; b.v.x *= .62; b.v.z *= .62; b.w.multiplyScalar(.45); if (b.n++ < 2 && b.drip) { this.decals.add(V(b.p.x, fl - b.r, b.p.z), UP, R(.12, .28), this.col()); if (b.n === 1 && Math.random() < .35) Sfx.splat(); } if (b.n > 5 || Math.abs(b.v.y) < .25) b.rest = 1; }
        if (b.drip && b.n < 1 && Math.random() < dt * 22) this.drops.add(b.p.clone(), b.v.clone().multiplyScalar(.3), R(.006, .016), this.col()); }
      b.o.position.copy(b.p); if (b.life - b.t < .6) b.o.scale.setScalar(Math.max(.001, b.o.userData.base * b.s * (b.life - b.t) / .6)); }
    this.bits = this.bits.filter(b => b.t < b.life || (this.free(b), false)); for (const w of this.words) w.t += dt; this.words = this.words.filter(w => w.t < w.life);
  }
}
