/* Web version: fetch the house in a few pieces, a failed piece again on its own, with a count of what has arrived. */
window.SLAY_BOOT = { kind: 'web', async load(on) {
  const L = window.SLAY_LIST, all = L.files.reduce((a, f) => a + f[1], 0), got = L.files.map(() => 0), out = [], wait = ms => new Promise(r => setTimeout(r, ms)), queue = L.files.map((_, i) => i), tell = () => on(got.reduce((a, b) => a + b, 0), all);
  const one = async i => {
    for (let n = 0; ; n++) try {
      got[i] = 0; const stop = new AbortController(); let idle = setTimeout(() => stop.abort(), 30000); const r = await fetch(L.files[i][0], { signal: stop.signal }); if (!r.ok) throw new Error(L.files[i][0] + ' ' + r.status);
      const buf = new Uint8Array(L.files[i][1]), rd = r.body.getReader(); for (; ;) { const { done, value } = await rd.read(); clearTimeout(idle); if (done) break; idle = setTimeout(() => stop.abort(), 30000); buf.set(value, got[i]); got[i] += value.length; tell(); }
      if (got[i] !== buf.length) throw new Error(L.files[i][0] + ' is incomplete'); out[i] = buf; return;
    } catch (e) { if (n >= 4) throw e; await wait(800 * 2 ** n); }
  };
  tell(); await Promise.all([0, 1, 2].map(async () => { while (queue.length) await one(queue.shift()); }));
  const cut = o => Object.fromEntries(Object.entries(o).map(([k, [f, a, n]]) => [k, out[f].subarray(a, a + n)])); window.SLAY_ASSETS = { models: cut(L.models), tex: cut(L.tex) };
  const s = document.createElement('script'); s.src = URL.createObjectURL(new Blob([out[0]], { type: 'text/javascript' })); document.body.append(s);
} };
