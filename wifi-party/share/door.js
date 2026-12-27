'use strict';
/* The front door of the shared version: says what the game is, warns, asks Naughty or Nice, shows the loading, turns phones away kindly.
   Runs after js/core.js. The page sets window.SLAY_BOOT = { kind: 'web' or 'file', load(onProgress) }.
   The 3D game: load() makes window.SLAY_ASSETS and starts heist/game.js, and heist/src/main.js reports back through window.SlayDoor.
   The cartoon menu (light: true): there is nothing to wait for; load() starts it as soon as somebody has chosen, and never before, so no key press gets lost behind the door. */
(() => {
  const $ = id => document.getElementById('door-' + id), door = document.getElementById('door'), Boot = window.SLAY_BOOT, web = Boot.kind === 'web';
  const show = (id, on = true) => { $(id).hidden = !on; }, seen = { get: () => { try { return sessionStorage.getItem('slaybells.in'); } catch { return null; } }, set: () => { try { sessionStorage.setItem('slaybells.in', '1'); } catch { /* private window */ } } };
  let chosen = false, built = false, open; const opened = new Promise(r => open = r);
  const enter = () => { if (!chosen || !built || !open) return; door.classList.add('open'); setTimeout(() => door.remove(), 600); if (document.activeElement) document.activeElement.blur(); const o = open; open = null; o(); if (Boot.light) Boot.load(); };
  const choose = nice => { if (Boot.light) { built = true; msg(1); } if (nice !== undefined) { Opt.nice = nice; Store.set('nice', nice); } chosen = true; seen.set(); Snd.init(); show('enter', false); if (!built) show('wait'); enter(); };
  const msg = (part, text) => { $('bar').style.width = Math.round(Math.min(1, part) * 100) + '%'; if (text && $('msg').textContent !== text) $('msg').textContent = text; };
  const fail = why => { if (!open) return; for (const s of ['enter', 'wait', 'load', 'phone']) show(s, false); $('why').textContent = why; show('oops'); };
  const DRAW = 'This browser could not draw the 3D picture. Please try an up-to-date Google Chrome, Edge or Firefox, or another computer.';
  window.SlayDoor = {
    progress: p => msg(web ? .85 + p * .15 : p, 'Putting up the decorations'),
    open: () => { built = true; msg(1, 'The house is ready.'); enter(); return opened; },
    fail: () => fail(DRAW),
  };
  addEventListener('error', e => { if (e instanceof ErrorEvent) fail(DRAW); });

  const start = () => {
    show('phone', false); if (Boot.light) { if (seen.get()) { door.style.transition = 'none'; choose(); door.remove(); } else show('enter'); return; }
    if (seen.get()) { chosen = true; show('wait'); $('waiting').textContent = 'The house is being furnished. The game starts by itself.'; } else show('enter'); show('load');
    let gl; try { gl = document.createElement('canvas').getContext('webgl2'); } catch { /* no 3D at all */ } if (!gl) return fail(DRAW); gl.getExtension('WEBGL_lose_context')?.loseContext();
    const t0 = performance.now(); let shown = 0;
    Promise.resolve(Boot.load((done, all) => { const now = performance.now(); if (now - shown < 150 && done < all) return; shown = now; const s = (now - t0) / 1000, left = (all - done) / (done / s), MB = n => (n / 1e6).toFixed(1); msg(done / all * .85, `Bringing in the furniture: ${MB(done)} of ${MB(all)} MB` + (s > 3 && left > 8 ? `, about ${left > 90 ? Math.round(left / 60) + ' minutes' : Math.ceil(left / 10) * 10 + ' seconds'} left` : '')); }))
      .catch(e => { console.error(e); fail('The download did not finish. The connection may have dropped. What has already arrived is kept for a while, so trying again is quicker.'); });
  };
  $('naughty').onclick = () => choose(false); $('nice').onclick = () => choose(true); $('again').onclick = () => location.reload(); $('anyway').onclick = e => { e.preventDefault(); start(); };

  const ua = navigator.userAgent, mq = q => matchMedia(q).matches, phone = /iPhone|iPod|Android.*Mobile/.test(ua) || (mq('(pointer: coarse)') && !mq('(any-pointer: fine)'));
  if (!phone) return start();
  show('enter', false); show('phone'); const url = location.origin + location.pathname;
  if (!web) { $('how').textContent = 'Send this file on to a computer and open it there.'; show('link', false); return; }
  $('how').textContent = 'Open this address on a computer:'; $('link').textContent = url.replace(/^https?:\/\//, '');
  if (navigator.share) { show('share'); $('share').onclick = () => navigator.share({ title: document.title, url }).catch(() => { }); }
  if (navigator.clipboard) { show('copy'); $('copy').onclick = () => navigator.clipboard.writeText(url).then(() => { $('copy').textContent = 'Copied'; }, () => { $('copy').textContent = 'Please copy it by hand'; }); }
})();
