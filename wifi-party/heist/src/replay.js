// The best death of the round, again and slower. While a round runs, every step is noted down: where everybody is, and which blood, sparks, words and sounds the rules asked for.
// The replay feeds the same notes back to the pictures. The rules themselves are not running then, so nothing can happen twice.
import { G, WAYS } from './rules.js';
const PRE = 100, POST = 190, KEEP = ['x', 'y', 'f', 'vx', 'vy', 'face', 'state', 't', 'ph', 'inv', 'item', 'saw', 'torch', 'stun', 'cd', 'carry', 'taunt', 'hp', 'how', 'stage', 'lad', 'block', 'dead', 'eat', 'wind', 'pt', 'want', 'gone', 'vy2', 'px', 'killer', 'dir', 'x0', 'meal', 'burp', 'crunch', 'sooty', 'hole', 'rage', 'throwT', 'pull', 'climbing'];
const WORTH = { shred: 9, holed: 8, minced: 8, rocket: 8, split: 7, impaled: 7, head: 7, flat: 6, lamped: 6, zap: 5, burnt: 5, eaten: 4 }, note = a => { const o = {}; for (const k of KEEP) o[k] = a[k]; o.item = a.item && { ...a.item }; o.lick = a.ai ? a.ai.lick : 0; return o; }, give = (a, o) => { for (const k of KEEP) if (o[k] === undefined) delete a[k]; else a[k] = o[k]; a.item = o.item && { ...o.item }; if (a.ai) a.ai.lick = o.lick; };
export class Replay {
  constructor(view) { this.view = view; this.ring = []; this.best = null; this.calls = []; this.deep = 0; this.busy = false; this.on = false; }
  /* Everything the rules say to the effects and the sounds goes through here, so it can be said again later. */
  listen(fx) { const me = this, run = (who, k, f, a) => { if (me.busy && !me.deep) me.calls.push([who, k, a]); me.deep++; try { return f(...a); } finally { me.deep--; } }; for (const k of Object.keys(Sfx)) { const f = Sfx[k]; if (typeof f === 'function') Sfx[k] = (...a) => run(0, k, f, a); }
    const w = { get shake() { return fx.shake; }, set shake(v) { if (me.busy && !me.deep) me.calls.push([2, 'shake', [v]]); fx.shake = Math.max(fx.shake, v); } }; for (const k of ['word', 'blood', 'gib', 'gibs', 'puff', 'boom', 'spark', 'fire', 'flash', 'pool_']) w[k] = (...a) => run(1, k, (...q) => fx[k](...q), a); return w; }
  fresh() { this.ring = []; this.best = null; this.on = false; this.calls = []; }
  tell(type, d) { if (!this.busy || type === 'slow' || type === 'over') return; this.calls.push([3, type, [d]]); if (type !== 'kill') return; const v = d.v, last = (v.kind === 'cat' ? G.cl : G.ml) <= 0, near = this.last && G.t - this.last < 1.3; this.last = G.t; const worth = (WORTH[d.how] || 3) + (v.seat ? 2 : 0) + (d.by && d.by.seat ? 1 : 0) + (near ? 4 : 0) + (last ? 2 : 0) + (v.boss ? 2 : 0) + Math.random() * 2; if (!this.best || worth > this.best.worth) this.best = { worth, v, how: d.how, by: d.by && d.by !== v ? d.by : null, frames: this.ring.slice(-PRE), left: POST, at: 0 }; }
  /* Run one step of the rules and note the result. */
  step(dt, tick) {
    if (G.mode === 'demo') return tick(); const g = G; if (this.g !== g) { this.g = g; this.fresh(); this.last = 0; this.ids = new Map(); } this.calls = []; this.busy = g.intro <= 0; try { tick(); } finally { this.busy = false; } if (G !== g || g.intro > 0) return;
    const f = { dt, calls: this.calls, A: [...g.mice, ...g.cats].map(note), L: ['cheese', 'gifts', 'shots', 'traps', 'ghosts'].map(k => g[k].map(o => [o, { ...o }])), C: g.cons.map(c => ({ t: c.t, cool: c.cool, hot: c.hot })) }; this.ring.push(f); if (this.ring.length > PRE) this.ring.shift(); const b = this.best; if (b && b.left > 0) { b.frames.push(f); b.left--; } }
  title() { const b = this.best, n = a => a.name || (a.boss ? 'Santa Claws' : a.kind === 'cat' ? (a.look === 'ginger' ? 'Mangles' : 'The other cat') : a.look === 'grey' ? 'Gouda' : 'The other mouse'); return [n(b.v), WAYS[b.how].toLowerCase() + (b.by ? ' by ' + n(b.by) : ''), b.v, b.by]; }
  play() {
    const b = this.best, g = this.g; if (!b || b.frames.length < 40 || g !== G) return false; this.on = true; this.i = 0; this.u = 0; this.t = 0; this.all = [...g.mice, ...g.cats]; this.end = this.all.map(note); this.same = new Map(); this.R = { ...g, over: null, intro: 0, mode: 'demo', cons: g.cons.map(c => ({ ...c, t: -1, fx: 0 })) }; this.kill = b.frames.findIndex(f => f.calls.some(c => c[0] === 3 && c[1] === 'kill' && c[2][0].v === b.v)); this.view.shot = null; this.view.fx.reset(); for (const [, p] of this.view.pup) { p.born(); p.gore = 0; } return true; }
  /* Move the replay on. Slowest around the moment itself. Returns false when it is over. */
  run(dt) {
    const b = this.best, V = this.view, k = this.i - this.kill, speed = k > -14 && k < 30 ? .3 : k < 0 ? .75 : .6; this.t += dt; this.u += dt * speed; let moved = 0;
    while (this.i < b.frames.length && this.u >= b.frames[this.i].dt) { const f = b.frames[this.i++]; this.u -= f.dt; moved += f.dt; this.all.forEach((a, i) => { give(a, f.A[i]); a.inv = 0; }); // no blinking in slow motion
      ['cheese', 'gifts', 'shots', 'traps', 'ghosts'].forEach((n, i) => { this.R[n] = f.L[i].map(([o, s]) => { let c = this.same.get(o); if (!c) this.same.set(o, c = {}); return Object.assign(c, s); }); }); f.C.forEach((s, i) => { const c = this.R.cons[i]; if (s.t < c.t) c.fx = 0; Object.assign(c, s); });
      for (const [who, n, a] of f.calls) if (who === 0) Sfx[n](...a); else if (who === 1) V.fx[n](...a); else if (who === 2) V.fx.shake = Math.max(V.fx.shake, a[0]); else V.tell(n, a[0]); }
    if (!b.frames[this.i - 1]) moved = 0; V.sync(this.R, dt * speed); if (this.i >= b.frames.length) { this.stop(); return false; } return true;
  }
  stop() { if (!this.on) return; this.on = false; this.all.forEach((a, i) => give(a, this.end[i])); this.view.shot = null; this.view.fx.reset(); for (const [a, p] of this.view.pup) { p.born(); if (a.state === 'dead' || a.dead) p.hide(); } }
}
