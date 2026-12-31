// The band: three songs, twenty parts each. Any mix of friends fits together. Made with Web Audio only (no sound files).
const hz = m => 440 * 2 ** ((m - 69) / 12);
// id → what it plays, the colour of its notes, how loud
export const PARTS = {
  ember: ['Big drum', '#e0703a', .9], tally: ['Claps', '#e5a615', 1.2], zipp: ['Shaker', '#e8402f', .5], shelly: ['Wood block', '#4fae4a', .8], glitch: ['Clicks and bleeps', '#7a4df0', .36],
  bouncy: ['Bouncy bass', '#a9c616', .75], nex: ['Deep hum', '#4636c9', .18], cloudy: ['Soft clouds of sound', '#8fa9ea', .09], lumi: ['Music box', '#f08a5c', .3], prism: ['Glass bells', '#d77be0', .2],
  nova: ['Falling stars', '#f2b705', .22], minty: ['Leaf flute', '#35c08a', .32], chroma: ['Harp', '#1fa6c8', .9], pixi: ['Little guitar', '#9a6cf2', 1.1], flare: ['Trumpet', '#f59a14', .3],
  aqua: ['Water drops', '#3d9cf0', .42], byte: ['Tiny computer', '#5b63ee', .15], orbit: ['Moon whistle', '#e8843a', .075], wisy: ['Old cello', '#9b5a2c', .2], chaos: ['Two bells that argue', '#d63d94', .22]
};
// A song is eight bars. per = steps in a bar, spb = steps in a beat, swing = how late every second step comes.
// Drums and chord players: one text per bar pattern (x soft, X strong, 0-4 = which note of the chord, . rest); several texts take turns.
// lead, horn, low: tunes, bar by bar, as [step, note, length].
export const SONGS = {
  slow: { name: 'Slow Sunday', bpm: 82, per: 16, spb: 4, swing: .3,
    chords: [[53, 57, 60, 64], [50, 57, 60, 65], [55, 58, 62, 65], [52, 58, 62, 67], [57, 60, 64, 67], [50, 57, 60, 65], [58, 62, 65, 69], [48, 58, 65, 67]], root: [41, 38, 43, 36, 45, 38, 46, 36],
    p: { ember: ['X......x..X.....', 'X......x..X..x..'], tally: ['....X.......X...'], zipp: ['x.X.x.X.x.X.x.Xx'], shelly: ['...x......x.....', '...x......x..x..'], glitch: ['......2....1....', '..3........2..1.'], bouncy: ['0..0...2..0...1.', '0..0...2..3.2...'], lumi: ['..0.1.2.3...2...', '..3.2.1.0...1...'], prism: ['....3...........', '............2...'], chroma: ['0.1.2.3.........', '........3.2.1.0.'], pixi: ['X.....x...x.....', 'X.....x.......x.'], aqua: ['.....2......3...', '.........1....2.'], byte: ['0.2.1.3.0.2.1.3.'], chaos: ['3......1........', '..........3..1..'] },
    lead: [[[0, 72, 3], [4, 69, 2], [6, 72, 7]], [[0, 74, 4], [6, 72, 2], [8, 69, 6]], [[2, 70, 2], [4, 74, 4], [8, 77, 7]], [[0, 76, 4], [6, 74, 2], [8, 72, 6]], [[0, 72, 3], [4, 76, 2], [6, 79, 7]], [[0, 77, 4], [6, 76, 2], [8, 74, 6]], [[0, 74, 3], [4, 72, 2], [6, 70, 2], [8, 69, 6]], [[0, 67, 5], [8, 70, 2], [10, 72, 5]]],
    horn: [[[10, 64, 5]], [[10, 65, 5]], [[12, 65, 3]], [[10, 67, 2], [12, 64, 4]], [[12, 67, 4]], [[10, 65, 5]], [[12, 65, 2], [14, 69, 2]], [[4, 67, 3], [12, 65, 4]]], low: [53, 57, 58, 55, 52, 53, 50, 55], high: [84, 81, 82, 79, 79, 77, 81, 79] },
  street: { name: 'Street Party', bpm: 118, per: 12, spb: 3, swing: 0,
    chords: [[62, 66, 69], [62, 66, 69], [60, 64, 67], [62, 66, 69], [55, 62, 67], [57, 62, 66], [60, 64, 67], [62, 66, 69]], root: [38, 38, 36, 38, 43, 38, 36, 38],
    p: { ember: ['X...x.X...x.', 'X...x.X.x.x.'], tally: ['...X.....X..', '...X.....X.x'], zipp: ['X.xX.xX.xX.x'], shelly: ['..x.xx..x.xx', '..x.xx.xx.xx'], glitch: ['.....2.....1', '.....0..2..1'], bouncy: ['0..0.20..2.0', '0..0.20.2.1.'], lumi: ['0.12.10.12.1', '2.10.12.10.1'], prism: ['0.....2.....', '1.....2.....'], chroma: ['012.........', '......012...'], pixi: ['..x..x..x..x', '..x..X..x.Xx'], aqua: ['....0.....2.', '.1.....2....'], byte: ['012012012012', '021021021021'], chaos: ['2..0..2..0..', '2.02.0......'] },
    lead: [[[0, 74, 3], [3, 76, 2], [5, 78, 1], [6, 79, 3], [9, 78, 3]], [[0, 76, 2], [2, 78, 1], [3, 74, 5], [9, 74, 2], [11, 76, 1]], [[0, 72, 3], [3, 74, 2], [5, 76, 1], [6, 79, 3], [9, 76, 3]], [[0, 78, 2], [2, 76, 1], [3, 74, 8]], [[0, 79, 3], [3, 81, 2], [5, 79, 1], [6, 78, 3], [9, 79, 3]], [[0, 81, 3], [3, 78, 3], [6, 74, 5]], [[0, 79, 2], [2, 78, 1], [3, 76, 3], [6, 72, 2], [8, 74, 1], [9, 76, 3]], [[0, 74, 3], [3, 74, 3], [6, 74, 5]]],
    horn: [[], [[9, 69, 1], [10, 69, 1], [11, 69, 1]], [], [[6, 69, 2], [8, 72, 1], [9, 69, 3]], [], [[6, 69, 3], [9, 66, 3]], [], [[6, 66, 2], [8, 67, 1], [9, 69, 3]]], low: [50, 54, 52, 50, 55, 54, 52, 50], high: [81, 78, 79, 81, 79, 81, 79, 78] },
  beach: { name: 'Beach Day', bpm: 100, per: 16, spb: 4, swing: .1,
    chords: [[60, 64, 67], [60, 65, 69], [59, 62, 67], [60, 64, 67], [57, 60, 64], [57, 60, 65], [59, 62, 67], [59, 65, 67]], root: [36, 41, 43, 36, 45, 41, 43, 43],
    p: { ember: ['X.....x.X.......', 'X.....x.X.....x.'], tally: ['....X.......X..x', '....X.......X...'], zipp: ['x.xXx.xXx.xXx.xX'], shelly: ['X..x..x...x.x...'], glitch: ['.......2......0.', '...1......2.....'], bouncy: ['0..0..2...0.2...', '0..0..2...2.1...'], lumi: ['0..1..2...1.2...', '2..1..0...1.0...'], prism: ['........2.......', '....1.......2...'], chroma: ['............0.12', '0.12............'], pixi: ['..X...X...X...X.', '..X...X...X..xX.'], aqua: ['.....1.......2..', '...2.....0......'], byte: ['0.1.2.1.0.1.2.1.'], chaos: ['2.....0...2.....', '......0..2..0...'] },
    lead: [[[0, 76, 2], [3, 79, 2], [6, 76, 2], [8, 72, 4], [14, 74, 2]], [[0, 77, 2], [3, 81, 2], [6, 77, 2], [8, 72, 5]], [[0, 74, 2], [3, 79, 2], [6, 77, 2], [8, 74, 4], [14, 74, 2]], [[0, 76, 3], [4, 74, 2], [6, 72, 8]], [[0, 72, 2], [3, 76, 2], [6, 81, 4], [12, 79, 3]], [[0, 77, 2], [3, 76, 2], [6, 74, 2], [8, 72, 5]], [[0, 74, 2], [3, 76, 2], [6, 77, 2], [8, 79, 6]], [[0, 77, 2], [4, 74, 2], [8, 71, 2], [10, 74, 5]]],
    horn: [[[12, 67, 1], [14, 67, 1]], [[14, 69, 2]], [[12, 67, 1], [14, 67, 1]], [[12, 67, 1], [14, 72, 2]], [[10, 69, 1]], [[14, 69, 2]], [[12, 67, 1], [14, 71, 2]], [[12, 67, 1], [13, 69, 1], [14, 71, 2]]], low: [55, 53, 50, 52, 52, 53, 55, 53], high: [79, 81, 79, 76, 81, 77, 79, 83] }
};
export const LONG = s => s.per * 8, step = s => 60 / s.bpm / s.spb;
// one player for each mix: create(ctx, target) is also used by the check that listens to every part without a speaker
export function create(ctx, target) {
  const gain = v => { const g = ctx.createGain(); g.gain.value = v; return g; }, out = gain(.8), press = ctx.createDynamicsCompressor(), cap = ctx.createDynamicsCompressor(), room = ctx.createConvolver(), gains = {};
  press.threshold.value = -18; press.ratio.value = 3; press.attack.value = .008; press.release.value = .2; cap.threshold.value = -8; cap.ratio.value = 20; cap.knee.value = 2; cap.attack.value = .001; cap.release.value = .08; out.connect(press).connect(gain(.62)).connect(cap).connect(target);
  { const n = ctx.sampleRate * 2.2 | 0, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const u = i / n; y += ((Math.random() * 2 - 1) - y) * (.75 - .6 * u); d[i] = y * (1 - u) ** 3.4; } } room.buffer = b; room.connect(gain(.7)).connect(out); }
  const air = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); { const d = air.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  // a plucked string: a short burst of noise going round and round, a little softer each time
  const strings = {}, string = (m, soft) => strings[m + '/' + soft] ||= (() => { const R = ctx.sampleRate, n = R * 1.5 | 0, b = ctx.createBuffer(1, n, R), d = b.getChannelData(0), P = R / hz(m) - .5, L = Math.floor(P), f = P - L; let y = 0, top = 0; for (let i = 0; i <= L; i++) { y += ((Math.random() * 2 - 1) - y) * soft; d[i] = y; } for (let i = L + 2; i < n; i++) { const a = d[i - L] * (1 - f) + d[i - L - 1] * f, c = d[i - L - 1] * (1 - f) + d[Math.max(0, i - L - 2)] * f; d[i] = (a + c) * .4982; } for (let i = 0; i < n; i++) top = Math.max(top, Math.abs(d[i])); for (let i = 0; i < n; i++) d[i] *= .9 / top * (1 - i / n) ** .5; return b; })();
  let where = 0; for (const id in PARTS) { const g = gains[id] = gain(0), p = ctx.createStereoPanner?.(); if (p) { p.pan.value = /ember|bouncy|nex|minty/.test(id) ? 0 : (where++ % 2 ? 1 : -1) * (.15 + where % 5 * .1); g.connect(p).connect(out); } else g.connect(out); }
  const kit = id => {
    const to = gains[id], env = (t, d, v, o) => { const g = ctx.createGain(), a = o.a || .004; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); if (o.hold) { g.gain.setValueAtTime(v, Math.max(t + a, t + d - (o.r || .09))); g.gain.linearRampToValueAtTime(0, t + d); } else g.gain.setTargetAtTime(0, t + a, d / 4.2); g.connect(to); if (o.wet) g.connect(gain(o.wet)).connect(room); return g; };
    const osc = (t, f, d, type, v, o = {}) => {
      const s = ctx.createOscillator(), end = t + d * (o.hold ? 1 : 1.3) + .04; s.type = type; if (o.det) s.detune.value = o.det; s.frequency.setValueAtTime(f * (o.from || 1), t); if (o.from) s.frequency.exponentialRampToValueAtTime(f, t + (o.in || .05)); else if (o.slide) s.frequency.exponentialRampToValueAtTime(f * o.slide, t + (o.fast || d));
      if (o.fm) { const m = ctx.createOscillator(), g = ctx.createGain(); m.frequency.value = f * o.fm[0]; g.gain.setValueAtTime(f * o.fm[1], t); g.gain.setTargetAtTime(f * o.fm[1] * .08, t, o.fm[2] || .12); m.connect(g).connect(s.frequency); m.start(t); m.stop(end); }
      if (o.vib) { const l = ctx.createOscillator(), m = ctx.createGain(); l.frequency.value = o.vib; m.gain.setValueAtTime(0, t); m.gain.linearRampToValueAtTime(f * .007, t + Math.min(d, .45)); l.connect(m).connect(s.frequency); l.start(t); l.stop(end); }
      let x = s; if (o.lp) { const q = ctx.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = .5; q.frequency.setValueAtTime(o.lp, t); if (o.open) { q.frequency.setValueAtTime(o.lp * .4, t); q.frequency.linearRampToValueAtTime(o.lp, t + o.open); } s.connect(q); x = q; } x.connect(env(t, d, v, o)); s.start(t); s.stop(end);
    };
    const hiss = (t, d, f, v, type = 'highpass', o = {}) => { const s = ctx.createBufferSource(), q = ctx.createBiquadFilter(); s.buffer = air; s.loop = true; q.type = type; q.Q.value = o.q || .8; q.frequency.value = f; s.connect(q).connect(env(t, d, v, o)); s.start(t, (t * 7.3) % .8); s.stop(t + d * 1.4 + .04); };
    return { osc, hiss, pluck: (t, m, v, soft = .5, wet = .2, d = 1.4) => { const s = ctx.createBufferSource(); s.buffer = string(m, soft); s.connect(env(t, d, v, { a: .002, wet })); s.start(t); s.stop(t + 1.5); }, bell: (t, f, d, v, k = 3.5) => { osc(t, f, d, 'sine', v, { fm: [k, 1.1, .05], wet: .45 }); osc(t, f * 2, d * .5, 'sine', v * .16); } };
  };
  // how each friend plays a step. k = its tools, m = notes of the chord now, v = strength
  const at = (c, i) => c[i % c.length] + 12 * Math.floor(i / c.length), PLAY = {
    ember: (k, t, v, c, i, s) => { k.osc(t, s === SONGS.street ? 92 : 58, s === SONGS.street ? .2 : .32, 'sine', v, { from: s === SONGS.street ? 1.9 : 2.6, in: .055 }); k.hiss(t, .025, 900, .22 * v, 'lowpass'); },
    tally: (k, t, v) => { for (const q of [0, .011, .024]) k.hiss(t + q, .03, 1300, .55 * v, 'bandpass'); k.hiss(t + .034, .15, 1500, .9 * v, 'bandpass', { wet: .22 }); }, zipp: (k, t, v) => k.hiss(t, v > .8 ? .07 : .035, 7200, v * .8, 'highpass', { a: v > .8 ? .012 : .004 }),
    shelly: (k, t, v, c, i, s) => { const hi = v > .8 ? 1.32 : 1, f = s === SONGS.street ? 330 : 560; k.osc(t, f * hi, .08, 'sine', v, { from: 1.35, in: .012, wet: .12 }); k.hiss(t, .012, 2600, .3 * v, 'bandpass'); }, glitch: (k, t, v, c, i) => k.osc(t, hz(at(c, i) + 24), .06, 'triangle', 1, { slide: i % 2 ? 1.5 : .75, wet: .3 }),
    lumi: (k, t, v, c, i) => k.bell(t, hz(at(c, i) + 24), .9, .7, 4), prism: (k, t, v, c, i) => { k.bell(t, hz(at(c, i) + 24), 2, .6, 2.76); k.bell(t + .09, hz(at(c, i + 1) + 24), 2, .42, 2.76); }, chroma: (k, t, v, c, i) => k.pluck(t, at(c, i) + 12, .8, .35, .35),
    pixi: (k, t, v, c, i, s) => c.forEach((m, j) => k.pluck(t + j * (s === SONGS.slow ? .022 : .009), m, .5 * v, .6, .12, s === SONGS.slow ? 1.4 : .22)), aqua: (k, t, v, c, i) => k.osc(t, hz(at(c, i) + 12), .16, 'sine', 1, { slide: 1.9, fast: .09, wet: .6 }), byte: (k, t, v, c, i) => k.osc(t, hz(at(c, i) + 12), .1, 'square', 1, { lp: 1900, wet: .1 }), chaos: (k, t, v, c, i) => k.bell(t, hz(at(c, i) + (i % 2 ? 12 : 24)), .6, .7, i % 2 ? 1.41 : 5.2)
  }, kits = Object.fromEntries(Object.keys(PARTS).map(id => [id, kit(id)]));
  // one step of a song: heard(id, time) is called for every friend that plays on it
  function play(s, i, t, on, heard = () => {}) {
    const n = i % s.per, b = Math.floor(i / s.per) % 8, S = step(s), c = s.chords[b], r = s.root[b]; if (s.swing && n % 2) t += S * s.swing;
    for (const id of on) {
      const k = kits[id], P = s.p[id]; let hit = false;
      if (id === 'bouncy') { const ch = P[b % P.length][n]; if (ch !== '.') { const m = r + [0, 12, 7, 10][+ch]; k.osc(t, hz(m), S * 3, 'triangle', .8, { from: .8, in: .03, lp: 700 }); k.osc(t, hz(m), S * 2.4, 'sine', .5); hit = true; } }
      else if (P) { const ch = P[b % P.length][n]; if (ch !== '.') { const j = ch === 'X' || ch === 'x' ? 0 : +ch; PLAY[id](k, t + Math.random() * .004, ch === 'X' ? 1 : ch === 'x' ? .6 : .85, c, j, s); hit = true; } }
      else if (id === 'minty') { const x = s.lead[b].find(q => q[0] === n); if (x) { const d = S * x[2] * .96, f = hz(x[1]); k.osc(t, f, d, 'sine', .8, { a: .035, hold: 1, vib: 5, from: .985, in: .06, wet: .4 }); k.osc(t, f * 2, d, 'sine', .11, { a: .05, hold: 1 }); k.hiss(t, d, f * 2, .10, 'bandpass', { a: .02, hold: 1, q: 3 }); hit = true; } }
      else if (id === 'flare') { const x = s.horn[b].find(q => q[0] === n); if (x) { const d = S * x[2] * .92; k.osc(t, hz(x[1]), d, 'sawtooth', .8, { a: .025, hold: 1, lp: 2100, open: .07, vib: x[2] > 2 ? 5.2 : 0, wet: .3 }); k.osc(t, hz(x[1]), d, 'sawtooth', .5, { a: .03, hold: 1, lp: 1500, det: 7 }); hit = true; } }
      else if (n === 0) {
        const bar = S * s.per; hit = true; if (id === 'nex') { k.osc(t, hz(r + 12), bar, 'sawtooth', .7, { a: .2, r: .2, hold: 1, lp: 240 }); k.osc(t, hz(r + 12), bar, 'sine', .7, { a: .15, r: .2, hold: 1 }); }
        else if (id === 'cloudy') c.forEach((m, j) => { for (const q of [-6, 6]) k.osc(t, hz(m + (m < 55 ? 12 : 0)), bar * 1.05, 'sawtooth', .5, { a: .4, r: .5, hold: 1, lp: 900, det: q + j, wet: .5 }); });
        else if (id === 'orbit') { k.osc(t, hz(s.high[b]), bar * .92, 'sine', 1, { a: .25, r: .3, hold: 1, vib: 5.4, from: .94, in: .22, wet: .7 }); } else if (id === 'wisy') { k.osc(t, hz(s.low[b]), bar * .97, 'sawtooth', .6, { a: .12, r: .18, hold: 1, lp: 950, vib: 4.8, wet: .35 }); k.osc(t, hz(s.low[b]), bar * .97, 'triangle', .6, { a: .12, r: .18, hold: 1, vib: 4.8 }); } else hit = id === 'nova' && b % 2 === 0 && star(k, t, c, S);
      } else if (id === 'nova' && b % 2 && n === s.per / 2) hit = star(k, t, c, S);
      if (hit) heard(id, t);
    }
  }
  const star = (k, t, c, S) => { for (let j = 0; j < 5; j++) k.bell(t + j * S, hz(at(c, 5 - j) + 12 + (c[0] < 56 ? 12 : 0)), .8, .7 - j * .1, 3); return true; };
  return { out, gains, step: play, set(id, on, now = ctx.currentTime) { const g = gains[id].gain; g.cancelScheduledValues(now); g.setTargetAtTime(on ? PARTS[id][2] : 0, now, on ? .012 : .06); } };
}
// ---------- the live player ----------
const FIRST = { tally: 3, shelly: 2, glitch: 5, aqua: 4, pixi: 2, flare: 66 };   // the step of Street Party where a friend is first heard
let one, alone = 0, ctx, band, timer, next = 0, i = 0, loud = true, tune = 'street'; const on = new Set(), heard = [], full = .8;
export const player = {
  on, heard, get playing() { return !!timer; }, get beat() { const s = SONGS[tune]; return ctx && timer ? (i + (ctx.currentTime - next) / step(s)) / s.spb : 0; }, get now() { return ctx ? ctx.currentTime : 0; },
  warm() { if (ctx) return true; const C = window.AudioContext || window.webkitAudioContext; if (!C) return false; ctx = new C({ latencyHint: 'interactive' }); band = create(ctx, ctx.destination); band.out.gain.value = loud ? full : 0; on.forEach(id => band.set(id, true)); return true; },   // opening the sound takes the browser about a fifth of a second, so it happens while the page loads. It stays silent until Play
  wake() { if (!this.warm()) return false; if (ctx.state !== 'running') ctx.resume(); return true; },
  start() { if (timer || !this.wake()) return; i = 0; next = ctx.currentTime + .08; band.out.gain.cancelScheduledValues(0); band.out.gain.setTargetAtTime(loud ? full : 0, ctx.currentTime, .02); const run = () => { if (next < ctx.currentTime - .3) next = ctx.currentTime + .05; while (next < ctx.currentTime + .14) { const s = SONGS[tune]; band.step(s, i, next, on, (id, t) => heard.push([t, id])); i = (i + 1) % LONG(s); next += step(s); } }; timer = setInterval(run, 30); run(); },
  stop() { clearInterval(timer); timer = 0; heard.length = 0; if (band) band.out.gain.setTargetAtTime(0, ctx.currentTime, .05); },
  add(id) { on.add(id); band?.set(id, true); }, drop(id) { on.delete(id); band?.set(id, false); },
  // one friend on its own for about a bar, from its first note. steps = how long; hit = called on every note. The song itself must be still
  get awake() { return ctx?.state === 'running'; },
  solo(id, steps = 12, hit = () => {}) {
    this.hush(); if (!loud || timer || !this.warm()) return false; if (ctx.state !== 'running') { ctx.resume(); if (!navigator.userActivation?.hasBeenActive) return false; }
    one ||= create(ctx, ctx.destination); const s = SONGS.street, me = [id]; let k = FIRST[id] || 0, at = ctx.currentTime + .05; const end = k + steps; one.set(id, true); one.out.gain.cancelScheduledValues(0); one.out.gain.setTargetAtTime(full, ctx.currentTime, .005);
    const go = () => { while (k < end && at < ctx.currentTime + .14) { one.step(s, k++, at, me, (_, t) => setTimeout(hit, Math.max(0, (t - ctx.currentTime) * 1000))); at += step(s); } if (k >= end && ctx.currentTime > at + .3) this.hush(); }; alone = setInterval(go, 30); go(); return true;
  },
  hush() { if (!alone) return; clearInterval(alone); alone = 0; one.out.gain.cancelScheduledValues(0); one.out.gain.setTargetAtTime(0, ctx.currentTime, .06); for (const id in PARTS) one.set(id, false); },
  get tune() { return tune; }, set tune(k) { if (!SONGS[k] || k === tune) return; tune = k; i = 0; if (timer) next = Math.max(next, ctx.currentTime + .1); },   // friends stay on, the new song starts at its first bar
  get loud() { return loud; }, set loud(v) { loud = v; if (band && timer) band.out.gain.setTargetAtTime(v ? full : 0, ctx.currentTime, .03); }
};
