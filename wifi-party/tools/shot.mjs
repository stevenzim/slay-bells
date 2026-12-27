// Open one page in a hidden Chrome, run steps, take screenshots, report console errors.
// node tools/shot.mjs <file.html[?query] or http address> <outdir> <steps.json>     SHOT_PHONE=iphone|android  SHOT_NET=slow4g|dsl  SHOT_W SHOT_H SHOT_D
// steps: [{"eval":"js"}, {"until":"js"}, {"shot":"name"}, {"wait":ms}, {"key":"KeyA"}, {"click":[x,y]}, {"tap":[x,y]}]
import { mkdirSync, readFileSync } from 'node:fs'; import { join } from 'node:path'; import { chrome, sleep } from './chrome.mjs';
const [, , url, out, stepsFile] = process.argv, E = process.env; mkdirSync(out, { recursive: true }); const steps = JSON.parse(readFileSync(stepsFile, 'utf8')), b = await chrome(); let p;
try {
  p = await b.page(url, { phone: E.SHOT_PHONE, slow: E.SHOT_NET, w: +E.SHOT_W || 0, h: +E.SHOT_H || 0, d: +E.SHOT_D || 0, settle: 700 });
  for (const s of steps) {
    if (s.wait) await sleep(s.wait); if (s.until) await p.until(s.until, s.ms || 60000);
    if (s.eval) { let v; try { v = await p.eval(s.eval); } catch { } if (v !== undefined && !s.quiet) console.log(typeof v === 'string' ? v : JSON.stringify(v)); }
    if (s.key) await p.key(s.key, s.hold); if (s.click) await p.click(...s.click); if (s.tap) await p.tap(...s.tap); if (s.shot) await p.shot(join(out, s.shot + '.png'));
  }
} finally { console.log(p?.logs.length ? p.logs.slice(0, 20).join('\n') : 'no console errors'); await b.close(); }
