// Unpacks the furniture and textures. They come from assets.js (base64, so the game opens straight from a file) or, on a web server, as plain bytes that share/door.js has fetched.
import * as THREE from 'three'; import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'; import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
const bytes = b64 => { if (typeof b64 !== 'string') return b64.slice(); const s = atob(b64), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
export const models = {}, tex = {};
export async function load(onProgress) {
  const A = await window.SLAY_ASSETS, L = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder), jobs = []; let done = 0; const n = Object.keys(A.models).length + Object.keys(A.tex).length, tick = () => onProgress && onProgress(++done / n);
  for (const [k, v] of Object.entries(A.tex)) jobs.push(new Promise((ok, no) => { const im = new Image(); im.onload = () => { const t = new THREE.Texture(im); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (k.endsWith('_d')) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; tex[k] = t; tick(); ok(); }; im.onerror = () => no(new Error('texture ' + k)); im.src = typeof v === 'string' ? 'data:image/webp;base64,' + v : URL.createObjectURL(new Blob([v], { type: 'image/webp' })); }));
  for (const [k, v] of Object.entries(A.models)) jobs.push(L.parseAsync(bytes(v).buffer, '').then(g => { const sk = []; g.scene.traverse(o => { if (o.isSkinnedMesh) sk.push(o); }); for (const o of sk) { const m = new THREE.Mesh(o.geometry, o.material); m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); m.geometry.deleteAttribute('skinIndex'); m.geometry.deleteAttribute('skinWeight'); o.parent.add(m); o.removeFromParent(); } g.scene.traverse(o => { if (o.isMesh) { o.geometry.userData.keep = 1; o.castShadow = o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = 4; } }); models[k] = g.scene; tick(); }));
  await Promise.all(jobs); delete window.SLAY_ASSETS;
}
/* A copy of a model, scaled to a height (or width), standing on y = 0, centred on x and z. */
export function prop(id, { h, w, yaw = 0, tint } = {}) {
  const src = models[id]; if (!src) throw new Error('no model ' + id); const o = src.clone(true), g = new THREE.Group(), r = new THREE.Group(); r.rotation.y = yaw; r.add(o); g.add(r); r.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(r), s = h ? h / (b.max.y - b.min.y) : w ? w / (b.max.x - b.min.x) : 1;
  o.position.set(0, 0, 0); const c = b.getCenter(new THREE.Vector3()), hold = new THREE.Group(); hold.add(r); r.position.set(-c.x, -b.min.y, -c.z); hold.scale.setScalar(s); g.add(hold); if (tint) o.traverse(q => { if (q.isMesh) { q.material = q.material.clone(); q.material.color.set(tint); } }); return g;
}
const cache = {};
export function surf(id, size = 1, { tint, rough = 1, normal = 1, side } = {}) { // size: how many units one tile covers (UVs are in world units)
  const key = [id, size, tint, rough, normal, side].join(); if (cache[key]) return cache[key]; const c = k => { const t = tex[id + k].clone(); t.repeat.set(1 / size, 1 / size); t.needsUpdate = true; return t; }, a = c('_a');
  return cache[key] = new THREE.MeshStandardMaterial({ map: c('_d'), normalMap: c('_n'), roughnessMap: a, roughness: rough, metalness: 0, color: tint || '#ffffff', normalScale: new THREE.Vector2(normal, normal), side: side ?? THREE.FrontSide });
}
export const glow = (m, k) => { const q = m.clone(); q.color.multiplyScalar(k); return q; };
/* Box whose texture follows world units, so boards and bricks line up between pieces */
export function slab(w, h, d, mat, x = 0, y = 0, z = 0, o = {}) {
  const g = new THREE.BoxGeometry(w, h, d), p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const X = p.getX(i) + x, Y = p.getY(i) + y, Z = p.getZ(i) + z; Math.abs(n.getY(i)) > .5 ? u.setXY(i, X, Z) : Math.abs(n.getX(i)) > .5 ? u.setXY(i, Z, Y) : u.setXY(i, X, Y); if (o.turn) u.setXY(i, u.getY(i), u.getX(i)); }
  const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.castShadow = o.cast ?? true; m.receiveShadow = true; return m;
}
