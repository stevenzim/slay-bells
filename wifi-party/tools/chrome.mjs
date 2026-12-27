// A small driver for a hidden Chrome (DevTools protocol, no packages). One browser, any number of pages, each with its own storage.
// const b = await chrome(); const p = await b.page('index.html' or 'http://...', { phone: 'iphone' | 'android', w, h, d, slow: 'slow4g' }); await p.eval('1+1'); await p.shot('x.png'); await b.close();
import { spawn } from 'node:child_process'; import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const PHONES = {
  iphone: { w: 393, h: 740, d: 3, ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1', platform: 'iPhone' },
  android: { w: 412, h: 780, d: 2.6, ua: 'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36', platform: 'Linux armv81' },
};
export const NETS = { slow4g: { latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }, dsl: { latency: 40, downloadThroughput: 8e6 / 8, uploadThroughput: 1e6 / 8 } };
export const urlOf = p => { if (/^(https?|file|about):/.test(p)) return p; const [f, q] = p.split('?'); return pathToFileURL(resolve(f)).href + (q ? '?' + q : ''); };
export async function chrome({ args = [], visible = false } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'slay-')), port = 9400 + Math.floor(Math.random() * 500);
  const ch = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [...(visible ? [] : ['--headless=new']), `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--window-size=1280,800', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--no-first-run', '--disable-background-timer-throttling', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', ...args, 'about:blank'], { stdio: 'ignore' });
  let v; for (let i = 0; i < 80 && !v; i++) { await sleep(150); try { v = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json(); } catch { } }
  if (!v) { ch.kill(); throw new Error('Chrome did not start'); }
  const ws = new WebSocket(v.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r); let id = 0; const wait = new Map(), pages = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { wait.get(m.id)?.(m); wait.delete(m.id); } else pages.get(m.sessionId)?.event(m); };
  const send = (method, params = {}, sessionId) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params, sessionId })); });
  const must = async (...a) => { const r = await send(...a); if (r.error) throw new Error(a[0] + ': ' + r.error.message); return r.result; };
  async function page(url, o = {}) {
    const ph = PHONES[o.phone], w = o.w || ph?.w || 1280, h = o.h || ph?.h || 720, ctx = o.context || (await must('Target.createBrowserContext')).browserContextId;
    const { targetId } = await must('Target.createTarget', { url: 'about:blank', browserContextId: ctx, width: w, height: h, newWindow: true }), { sessionId } = await must('Target.attachToTarget', { targetId, flatten: true });
    const logs = [], cmd = (m, p) => send(m, p, sessionId), P = { cmd, logs, context: ctx, w, h };
    pages.set(sessionId, { event: m => { const p = m.params; if (m.method === 'Runtime.exceptionThrown') logs.push('EXCEPTION ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text)); else if (m.method === 'Log.entryAdded') logs.push('LOG ' + p.entry.text + ' ' + (p.entry.url || '')); else if (m.method === 'Runtime.consoleAPICalled') logs.push('CONSOLE ' + p.args.map(a => a.value ?? a.description).join(' ')); o.onEvent?.(m); } });
    for (const d of ['Runtime', 'Log', 'Page', 'Network']) await cmd(d + '.enable');
    P.size = (w, h) => { P.w = w; P.h = h; return cmd('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: o.d || ph?.d || 1, mobile: !!ph, screenWidth: w, screenHeight: h, screenOrientation: ph ? (w > h ? { type: 'landscapePrimary', angle: 90 } : { type: 'portraitPrimary', angle: 0 }) : undefined }); }; await P.size(w, h);
    if (ph) { await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 }); await cmd('Emulation.setUserAgentOverride', { userAgent: ph.ua, platform: ph.platform }); }
    P.net = n => cmd('Network.emulateNetworkConditions', { offline: n === 'offline', ...(NETS[n] || { latency: 0, downloadThroughput: -1, uploadThroughput: -1 }) }); if (o.slow) { await cmd('Network.setCacheDisabled', { cacheDisabled: true }); await P.net(o.slow); }
    P.go = async u => { await cmd('Page.navigate', { url: urlOf(u) }); await sleep(o.settle ?? 500); };
    P.eval = async x => { const r = await cmd('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true, userGesture: true }); if (!r.result) throw new Error(JSON.stringify(r.error)); if (r.result.exceptionDetails) { const s = r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text; logs.push('EVAL ' + s); throw new Error(s); } return r.result.result.value; };
    P.until = async (x, ms = 30000) => { const t = Date.now(); for (; ;) { let v; try { v = await P.eval(x); } catch { logs.pop(); } if (v) return Date.now() - t; if (Date.now() - t > ms) throw new Error('waited in vain for ' + x + '\n' + logs.slice(-5).join('\n')); await sleep(50); } };
    P.key = async (code, hold = 40) => { const key = code.replace(/^Key|^Digit/, '').replace('Space', ' '), vk = { Enter: 13, Escape: 27, Space: 32 }[code], x = { type: 'keyDown', code, key: code === 'Enter' ? 'Enter' : key, ...(vk ? { windowsVirtualKeyCode: vk } : {}), ...(code === 'Enter' ? { text: '\r' } : {}) }; await cmd('Input.dispatchKeyEvent', x); await sleep(hold); await cmd('Input.dispatchKeyEvent', { type: 'keyUp', code, key: x.key, ...(vk ? { windowsVirtualKeyCode: vk } : {}) }); };
    P.click = async (x, y) => { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) { await cmd('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 }); await sleep(30); } };
    P.touch = (type, pts = []) => cmd('Input.dispatchTouchEvent', { type: 'touch' + type, touchPoints: pts.map(([x, y, id = 0]) => ({ x, y, id })) }); // type: Start, Move, End, Cancel; pts are the fingers now on the glass
    P.tap = async (x, y, hold = 60) => { await P.touch('Start', [[x, y]]); await sleep(hold); await P.touch('End'); };
    P.at = sel => P.eval(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    P.shot = async f => { const r = await cmd('Page.captureScreenshot', { format: 'png' }); writeFileSync(f, Buffer.from(r.result.data, 'base64')); return f; };
    P.close = () => send('Target.closeTarget', { targetId }); if (url) await P.go(url); return P;
  }
  return { page, send, close: async () => { ws.close(); ch.kill(); await sleep(400); rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); } };
}
