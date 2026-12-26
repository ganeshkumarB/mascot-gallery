// Every mascot has its own voice: the browser reads the words (pitch, speed and speaker differ for each), and a short sound of its own comes first.
// Where the browser cannot speak, the mascot babbles in its own tone and the words are on screen.
// who: speakers to look for, in order. Apple devices have the odd ones; elsewhere pitch and speed do the work.
const V = {
  pixi: { who: ['Junior', 'Samantha', 'Zira'], pitch: 1.65, rate: 1.12, tone: [880, 'triangle'], call: [[0, 1], [.09, 1.33], [.18, 1.78]] },
  flare: { who: ['Superstar', 'Karen', 'Google UK English Female', 'Susan'], pitch: 1.35, rate: 1.24, tone: [520, 'sawtooth'], call: [[0, 1, 2.1]] },
  minty: { who: ['Moira', 'Fiona', 'Google UK English Female', 'Hazel'], pitch: 1.2, rate: .86, tone: [392, 'sine'], call: [[0, 1], [.2, 1.5]] },
  chroma: { who: ['Karen', 'Serena', 'Kate', 'Google UK English Female'], pitch: .98, rate: .92, tone: [660, 'triangle'], call: [[0, 1.5], [.1, 1.26], [.2, 1], [.3, 1.5]] },
  zipp: { who: ['Alex', 'Rocko', 'Eddy', 'Google US English', 'Mark'], pitch: 1.12, rate: 1.42, tone: [300, 'sawtooth'], call: [[0, 1, 3.2]] },
  bouncy: { who: ['Boing', 'Junior', 'Google US English'], pitch: 1.5, rate: 1.18, tone: [180, 'sine'], call: [[0, 1, 2.6], [.17, 1.2, 2.8]] },
  aqua: { who: ['Bubbles', 'Shelley', 'Samantha', 'Zira'], pitch: 1.85, rate: .98, tone: [420, 'sine'], call: [[0, 1, 1.8], [.12, 1.3, 1.9], [.23, 1.7, 1.8]] },
  ember: { who: ['Ralph', 'Fred', 'Daniel', 'Google UK English Male', 'David'], pitch: .55, rate: .88, tone: [110, 'sawtooth'], call: [[0, 1, .8], [.16, .9, .75]] },
  byte: { who: ['Zarvox', 'Fred', 'Google US English', 'David'], pitch: 1.05, rate: 1.05, tone: [740, 'square'], call: [[0, 1], [.08, 1.5], [.16, 1.25]] },
  nex: { who: ['Whisper', 'Trinoids', 'Daniel', 'Google UK English Male'], pitch: .3, rate: .82, tone: [140, 'sine'], call: [[0, 1, 3], [.2, 3, .35]] },
  orbit: { who: ['Reed', 'Tom', 'Rishi', 'Google US English'], pitch: 1.3, rate: .94, tone: [494, 'sine'], call: [[0, 1], [.14, 1.5], [.28, 1]] },
  tally: { who: ['Daniel', 'Google UK English Male', 'George'], pitch: .92, rate: 1.08, tone: [587, 'triangle'], call: [[0, 1], [.1, 1.12], [.2, 1.26], [.3, 1.5]] },
  cloudy: { who: ['Flo', 'Tessa', 'Samantha', 'Google UK English Female'], pitch: 1.25, rate: .72, tone: [330, 'sine'], call: [[0, 1.3, .7]] },
  shelly: { who: ['Grandpa', 'Ralph', 'Oliver', 'Google UK English Male', 'David'], pitch: .7, rate: .74, tone: [165, 'triangle'], call: [[0, 1], [.24, .75]] },
  wisy: { who: ['Grandma', 'Kathy', 'Moira', 'Google UK English Female', 'Hazel'], pitch: .85, rate: .96, tone: [370, 'sine'], call: [[0, 1, .92], [.22, 1, .8]] },
  lumi: { who: ['Samantha', 'Allison', 'Ava', 'Google US English', 'Zira'], pitch: 1.02, rate: .86, tone: [440, 'sine'], call: [[0, 1], [.16, 1.25], [.32, 1.5]] },
  glitch: { who: ['Trinoids', 'Ralph', 'Zarvox', 'Google US English'], pitch: 1.95, rate: 1.3, tone: [260, 'square'], call: [[0, 1], [.05, 2.3], [.1, .6], [.15, 1.8]] },
  prism: { who: ['Sandy', 'Tessa', 'Fiona', 'Google UK English Female'], pitch: 1.55, rate: .95, tone: [1047, 'sine'], call: [[0, 1], [.07, 1.26], [.14, 1.5], [.21, 2]] },
  chaos: { who: ['Eddy', 'Jester', 'Fred', 'Google US English'], pitch: .8, rate: 1.2, pitch2: 1.8, tone: [350, 'triangle'], call: [[0, 1], [.1, 1.41], [.2, 1], [.3, 1.41]] },
  nova: { who: ['Shelley', 'Ava', 'Samantha', 'Google US English', 'Zira'], pitch: 1.4, rate: 1.06, tone: [784, 'sine'], call: [[0, 1], [.1, 1.5], [.2, 2], [.3, 2.52]] }
};
let ac, out, on = true, turn = 0; try { on = localStorage.getItem('sound') !== 'off'; } catch {}
export const sound = { get on() { return on; }, set on(v) { on = v; try { localStorage.setItem('sound', v ? 'on' : 'off'); } catch {} if (!v) quiet(); if (out) out.gain.value = v ? .5 : 0; } };
function audio() { if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ac = new C(); out = ac.createGain(); out.gain.value = on ? .5 : 0; out.connect(ac.destination); } if (ac.state === 'suspended') ac.resume(); return ac; }
// one note: hz, start, length, shape, loudness, slide (multiplies the pitch by the end)
function note(f, at = 0, d = .12, type = 'sine', v = .2, slide = 1) { if (!on || !audio()) return; const t = ac.currentTime + at + .01, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide !== 1) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * slide), t + d); const k = /saw|squ/.test(type) ? .35 : 1; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * k, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .03); }
function hiss(at = 0, d = .2, f = 2000, v = .2, q = 1, to = f) { if (!on || !audio()) return; const t = ac.currentTime + at + .01, n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; k.type = 'bandpass'; k.Q.value = q; k.frequency.setValueAtTime(f, t); k.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(k).connect(g).connect(out); s.start(t); }
export const call = id => { const { tone: [f, type], call } = V[id]; for (const [at, k, s] of call) note(f * k, at, .15, type, .22, s || 1); };
export const sfx = {   // each takes the mascot's own pitch, so the same action sounds different on everyone
  giggle: f => { for (let i = 0; i < 5; i++) note(f * (1.25 - i * .06), i * .1, .08, 'triangle', .2, 1.25); }, boing: f => note(f * .4, 0, .32, 'sine', .4, 2.8), land: () => { note(120, 0, .16, 'sine', .5, .45); }, pop: f => note(f * .9, 0, .07, 'sine', .3, 2.4), whoosh: () => hiss(0, .4, 500, .3, .8, 2600), sparkle: f => [1, 1.26, 1.5, 2, 2.52].forEach((k, i) => note(f * k, i * .06, .22, 'sine', .14)), sad: f => { note(f * .75, 0, .35, 'triangle', .2, .85); note(f * .6, .3, .5, 'triangle', .2, .75); }, grr: f => note(Math.max(70, f * .2), 0, .45, 'sawtooth', .35, .8), gasp: () => hiss(0, .22, 900, .25, .7, 3200), yawn: f => note(f * .8, 0, 1.1, 'triangle', .16, .5), crunch: () => { for (let i = 0; i < 3; i++) hiss(i * .06, .05, 1800 + i * 500, .4, .6); }, clap: () => hiss(0, .09, 1500, .7, .5, 900), achoo: () => { hiss(0, .3, 900, .14, .8, 2400); hiss(.42, .22, 3200, .6, .5, 900); }, kiss: f => { note(f * 1.2, 0, .09, 'sine', .3, 2.2); }, dizzy: f => { for (let i = 0; i < 6; i++) note(f * (i % 2 ? .8 : 1), i * .12, .12, 'sine', .14, i % 2 ? 1.25 : .8); }, hic: f => note(f, 0, .06, 'triangle', .35, 1.9), power: f => { note(f * .3, 0, .7, 'triangle', .28, 4); [1, 1.5, 2, 3].forEach((k, i) => note(f * k, .65 + i * .05, .5, 'sine', .13)); }
};
export const play = (n, id) => sfx[n]?.(V[id].tone[0]);
export function tune(id, beats) { const f = V[id].tone[0] * (V[id].tone[0] > 600 ? .5 : V[id].tone[0] < 200 ? 2 : 1); const M = [1, 1, 1.5, 1.5, 1.68, 1.68, 1.5, 0, 1.33, 1.33, 1.26, 1.26, 1.12, 1.12, 1]; M.slice(0, beats).forEach((k, i) => k && note(f * k, i * .26, .25, V[id].tone[1] === 'sawtooth' ? 'triangle' : V[id].tone[1], .22)); }
export function beat(id, secs) { const f = V[id].tone[0] > 600 ? V[id].tone[0] / 2 : V[id].tone[0] < 200 ? V[id].tone[0] * 2 : V[id].tone[0]; for (let i = 0; i * .24 < secs; i++) { if (i % 2 === 0) note(105, i * .24, .14, 'sine', .5, .5); else hiss(i * .24, .05, 6500, .14, .8); note(f * [1, 1.26, 1.5, 1.26, 1.12, 1.33, 1.68, 1.5][i % 8], i * .24, .14, 'triangle', .13); } }
export function chime() { [523, 659, 784].forEach((f, i) => note(f, i * .08, .3, 'sine', .12)); }

let list = []; const synth = window.speechSynthesis; const load = () => { list = synth?.getVoices().filter(v => /^en/i.test(v.lang)) || []; }; load(); synth?.addEventListener?.('voiceschanged', load);
function speaker(id) { for (const n of V[id].who) { const v = list.find(v => v.name === n || v.name.startsWith(n + ' ') || v.name.includes(' ' + n)); if (v) return v; } const L = list.filter(v => v.localService); const u = L.length ? L : list; return u.length ? u[Object.keys(V).indexOf(id) % u.length] : null; }
export function quiet() { turn++; synth?.cancel(); }
// Speaks. word(i) = the i-th word has started. Resolves when the line is over, also when there is no sound at all.
export function say(id, text, { word = () => {}, first = true } = {}) {
  quiet(); const me = turn, p = V[id], words = text.split(/\s+/), secs = words.length * .3 / p.rate + .5, live = () => me === turn, lead = first && on ? 380 : 0; if (lead) call(id);
  return new Promise(done => {
    let heard = false, over = false, timers = []; const end = () => { if (over) return; over = true; timers.forEach(clearTimeout); if (live()) words.forEach((_, i) => word(i)); done(live()); };
    const pace = () => words.forEach((w, i) => timers.push(setTimeout(() => live() && word(i), i * (secs - .4) / words.length * 1000)));
    const babble = () => { if (on) { const f = p.tone[0] > 500 ? p.tone[0] * .6 : p.tone[0]; words.forEach((w, i) => { for (let k = 0; k < Math.min(3, Math.ceil(w.length / 3)); k++) timers.push(setTimeout(() => live() && note(f * (.85 + ((w.charCodeAt(k) || 97) % 9) * .05), 0, .09, p.tone[1] === 'sine' ? 'triangle' : p.tone[1], .16, 1.1), i * (secs - .4) / words.length * 1000 + k * 85)); }); } pace(); timers.push(setTimeout(end, secs * 1000)); };
    setTimeout(() => {
      if (!live()) return end(); if (!on || !synth || !list.length) return babble();
      const parts = p.pitch2 ? text.match(/[^.?!]+[.?!]*\s*/g) || [text] : [text]; let base = 0, i = 0;   // Chaos: two voices take turns
      const go = () => { if (!live() || i >= parts.length) return end(); const u = new SpeechSynthesisUtterance(parts[i]), at = base, v = speaker(id); if (v) { u.voice = v; u.lang = v.lang; } u.pitch = i % 2 && p.pitch2 ? p.pitch2 : p.pitch; u.rate = p.rate; base += parts[i].trim().split(/\s+/).length; i++;
        u.onstart = () => { if (!heard) { heard = true; if (!p.pitch2) pace(); } }; u.onboundary = e => { if (live() && e.name !== 'sentence') { timers.forEach(clearTimeout); timers = []; word(at + (u.text.slice(0, e.charIndex).match(/\S+/g)?.length || 0)); } }; u.onend = go; u.onerror = e => { if (e.error === 'canceled' || e.error === 'interrupted') return end(); if (!heard) return babble(); end(); }; synth.speak(u); };
      go(); setTimeout(() => { if (live() && !heard && !over) { synth.cancel(); if (live()) babble(); } }, 1500); setTimeout(end, secs * 2500 + 6000);
    }, lead);
  });
}
