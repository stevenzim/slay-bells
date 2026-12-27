// Takes the short clip for the README (share/clip.gif) from the real cartoon game: a scripted chase, frame by frame, always the same.
// node tools/clip.mjs [folder for single frames to look at]      In the Nice mode, because it plays by itself on a page anybody may open.
import { chrome } from './chrome.mjs'; import sharp from 'sharp'; import { statSync, mkdirSync, writeFileSync } from 'node:fs'; import { join } from 'node:path';
const here = new URL('..', import.meta.url).pathname, out = here + 'share/clip.gif', look = process.argv[2], WIDE = 800, HIGH = 450, FPS = 20, SECONDS = 7.5, b = await chrome();
// The script: the mouse steals the cheese, the cat pounces and misses, the mouse finds a fruitcake in a present, the cat stops to look up, the cheese goes home.
const direct = `(() => {
  let seed = 7; Math.random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  Opt.nice = true; Opt.mute = true; Stage.paused = false; const step = Stage.step.bind(Stage), paint = Stage.draw.bind(Stage); Stage.step = Stage.draw = () => { };
  newGame('two'); watch = true; G.intro = 0; G.wait = false; const M = G.mouse, C = G.cat; let act = 1, did = {}; const once = (k, on = true) => on && !did[k] && (did[k] = 1, true);
  Object.assign(M, { x: 285, f: 1, y: 543, inv: 0, face: 1 }); Object.assign(C, { x: 70, f: 1, y: 543, inv: 0, face: 1 });
  G.cheese = [{ x: 380, f: 1, t: 1 }, { x: 700, f: 3, t: 1 }, { x: 420, f: 0, t: 1 }]; G.gifts = [{ x: 690, f: 1, t: 1, col: '#1f9d4d' }, { x: 360, f: 2, t: 1, col: '#3b6fd8' }, { x: 860, f: 0, t: 1, col: '#8e3bd8' }]; G.giftT = 1e9; G.bag = ['cake'];
  aiMouse = a => {
    if (a.state === 'climb') return { y: -1 }; if (a.item && a.x > 745 && once('cake')) return { x: 1, act: true };
    if (a.f === 1) { if (Math.abs(a.x - 1130) < 8) return { y: -1 }; return { x: Math.sign(1130 - a.x), hop: once('hop', C.state === 'pounce') }; }
    if (G.got) return { x: a.face === 1 && a.x > 1190 ? -1 : 0, act: G.t > 5.4 && once('nyah') };
    return { x: 1 };
  };
  aiCat = a => G.shots.some(s => s.k === 'cake' && s.t > .3) ? {} : a.state === 'climb' ? { y: -1 } : { x: Math.sign(M.x - a.x), act: once('pounce', M.x > 470 && M.x - a.x < 200) };
  window.next = n => { for (let i = 0; i < n; i++) step(1 / 60); paint(); return [M.x | 0, M.f, M.state, C.x | 0, C.f, C.state, C.how].join(' '); }; return 1;
})()`;
// "node tools/clip.mjs --dry" only plays the script and prints it, in a second or two.
try {
  const p = await b.page(here + '1-cheese-heist.html', { w: WIDE, h: HIGH, d: 1 }); await p.until('window.ready'); await p.eval(direct); if (look === '--dry') { console.log(await p.eval(`(() => { const o = []; for (let i = 0; i < ${SECONDS * FPS}; i += 5) o.push((i / ${FPS}).toFixed(2) + '  ' + next(${5 * 60 / FPS})); return o.join('\\n'); })()`)); await b.close(); process.exit(0); }
  const frames = []; if (look) mkdirSync(look, { recursive: true });
  for (let i = 0; i < SECONDS * FPS; i++) { const s = await p.eval(`next(${60 / FPS})`); const f = Buffer.from((await p.eval('Stage.cv.toDataURL("image/png")')).split(',')[1], 'base64'); frames.push(f); if (look && i % 10 === 0) { writeFileSync(join(look, String(i).padStart(3, '0') + '.png'), f); console.log(i, s); } }
  await sharp(frames, { join: { animated: true } }).gif({ delay: frames.map(() => 1000 / FPS), loop: 0, colours: 128, dither: 0, effort: 10, interFrameMaxError: 6 }).toFile(out);
  console.log('share/clip.gif', frames.length, 'pictures,', (statSync(out).size / 1e6).toFixed(1) + ' MB', p.logs.join('\n') || 'no console errors');
} finally { await b.close(); }
