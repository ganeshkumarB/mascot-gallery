// The page under the record player: the sheet of stamps and the sample inbox. Everything works without WebGL, with pictures in place of the live mascots.
import * as T from 'three';
import { CAST } from './cast.js?v=5';
import { again, gltf, light, mascot, matte, points, settle, sharpen } from './kit.js?v=7';
import { dress } from './faces.js?v=7';
import { open } from './meet.js?v=8';
import { PARTS, player } from './band.js?v=6';
import { sound } from './voice.js?v=5';
const $ = id => document.getElementById(id), el = (t, p = {}, ...k) => { const e = Object.assign(document.createElement(t), p); e.append(...k); return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), IDS = Object.keys(CAST);

// ---------- one live mascot in a box, drawn only while it is on screen ----------
class Spot {
  constructor(box, tall, mid) {
    Object.assign(this, { box, cv: box.querySelector('canvas'), tall, mid, all: new Map(), on: false, near: false, t: 0 });
    new IntersectionObserver(l => { this.on = l.at(-1).isIntersecting; if (this.on) this.go(); }).observe(box);
    const near = new IntersectionObserver(l => { if (!l.at(-1).isIntersecting) return; near.disconnect(); this.near = true; if (this.want) this.show(...this.want); }, { rootMargin: '500px' }); near.observe(box);
    new ResizeObserver(() => { this.size(); this.draw(); }).observe(box); calm.addEventListener('change', () => this.go());
  }
  init() {
    if (this.gl || this.dead) return !this.dead;
    try { this.gl = new T.WebGLRenderer({ canvas: this.cv, antialias: true, alpha: true }); } catch { this.dead = true; return false; }
    this.scene = new T.Scene(); light(this.gl, this.scene); this.cam = new T.PerspectiveCamera(18, 1, .1, 60); this.size(); return true;
  }
  size() { if (!this.gl) return; const w = this.box.clientWidth, h = this.box.clientHeight; if (!w) return; this.gl.setPixelRatio(points(w, h)); this.gl.setSize(w, h, false); const t = Math.max(this.tall, 1.7 * h / w), d = t / 2 / Math.tan(Math.PI / 20); this.cam.aspect = w / h; this.cam.position.set(0, this.mid + .35, d); this.cam.lookAt(0, this.mid - .02, 0); this.cam.updateProjectionMatrix(); }
  load(id) {
    if (this.all.has(id)) return this.all.get(id);
    const p = again(() => gltf.loadAsync(mascot(id))).then(async g => { await dress(g, id, 512); const root = new T.Group(); root.add(g.scene); g.scene.traverse(o => { if (o.isMesh && !o.userData.face) { [o.material].flat().forEach(matte); o.frustumCulled = false; } }); await settle(this.gl, g.scene, this.cam, this.scene); sharpen(g, id).then(() => this.go()); return { id, root, face: g.face, mix: new T.AnimationMixer(g.scene), clips: Object.fromEntries(g.animations.map(a => [a.name, a])) }; });
    p.catch(() => this.all.delete(id)); this.all.set(id, p); return p;
  }
  async show(id, clips, turn = 0) {   // clips: play each once, then stay on the last
    this.want = [id, clips, turn]; const want = this.want; if (!this.near) return;
    if (this.a?.id !== id) this.box.classList.remove('live'); if (!this.init()) return;
    let a; try { a = await this.load(id); } catch (e) { console.warn('Could not load', id, e); return; } if (want !== this.want) return;
    if (this.a !== a) { if (this.a) this.scene.remove(this.a.root); this.scene.add(a.root); this.a = a; }
    a.root.rotation.y = turn; this.list = clips.slice(); this.next(true); this.box.classList.add('live'); this.go(); this.trim(id);
  }
  next(first) {
    const a = this.a, n = this.list.shift(), c = n && a.clips[n]; if (!c) return; const act = a.mix.clipAction(c), once = this.list.length > 0; if (calm.matches && once) return this.next(first);
    act.reset().setLoop(once ? T.LoopOnce : T.LoopRepeat); act.clampWhenFinished = true; if (a.act && a.act !== act) a.act.crossFadeTo(act, calm.matches ? 0 : .28, false); act.play(); a.act = act; this.left = once ? c.duration - .28 : 0;
    if (calm.matches) { a.mix.stopAllAction(); act.reset().play(); act.time = c.duration * .3; a.mix.update(0); }
  }
  trim(id) { for (const [k, p] of this.all) { if (this.all.size <= 5) break; if (k === id) continue; this.all.delete(k); p.then(a => a.root.traverse(o => { if (o.isMesh) { o.geometry.dispose(); for (const m of [o.material].flat()) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); } } })); } }
  go() { if (!this.a) return; if (calm.matches) { this.a.root.position.y = 0; this.a.root.scale.setScalar(1); this.draw(); return; } if (this.raf) return; let last = performance.now(); const f = ms => { if (!this.on || document.hidden || calm.matches) { this.raf = 0; return; } this.raf = requestAnimationFrame(f); const dt = Math.min(.05, Math.max(0, (ms - last) / 1000)); last = ms; this.step(dt); this.draw(); }; this.raf = requestAnimationFrame(f); }
  step(dt) {
    this.t += dt; const a = this.a; a.mix.update(dt); if (this.left > 0 && (this.left -= dt) <= 0) this.next();
    const b = Math.sin(this.t * 2.2) * .008; a.root.position.y = 0; a.root.scale.set(1 - b * .5, 1 + b, 1 - b * .5);
  }
  draw() { if (this.gl && this.a) { this.a.face.tick(this.t); this.gl.render(this.scene, this.cam); this.n = (this.n || 0) + 1; } }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { work.go(); } });

// ---------- all twenty ----------
const TEAMS = [['The Creators', 'pixi flare minty chroma'], ['The Motion Masters', 'zipp bouncy aqua ember'], ['The Intelligence Squad', 'byte nex orbit tally'], ['The Guardians', 'cloudy shelly wisy lumi'], ['The Wildcards', 'glitch prism chaos nova']];
// one sheet of stamps. Meeting a friend puts a postmark on its stamp; this browser remembers which, nothing is sent anywhere
const SHEET = 'nova byte minty flare cloudy glitch shelly pixi wisy aqua chaos tally bouncy nex zipp lumi prism orbit ember chroma'.split(' '), TEAM = Object.fromEntries(TEAMS.flatMap(([t, l]) => l.split(' ').map(id => [id, t]))), stamps = {};
let met = {}; try { met = JSON.parse(localStorage.getItem('mascots-met')) || {}; } catch { /* no storage: postmarks last until the page closes */ }
const mouse = matchMedia('(hover: hover)').matches, pic = (id, n = '') => el('img', { src: `img/stamp/${id}${n}.webp?v=1`, alt: '', width: 400, height: 500, loading: 'lazy', draggable: false });
const post = d => { const s = el('span', { className: 'post' }), [y, m, day] = d.split('-'); s.innerHTML = `<svg viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="40" cy="40" r="36"/><circle cx="40" cy="40" r="29" stroke-width="1.6"/></g><g fill="currentColor" text-anchor="middle" font-family="F,system-ui,sans-serif" font-weight="700"><text x="40" y="38" font-size="19">${+day}</text><text x="40" y="54" font-size="14">${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m - 1] || ''}</text></g></svg>`; return s; };
const caption = $('who'), label = id => { const n = Object.keys(met).filter(k => stamps[k]).length; caption.replaceChildren(...id ? [el('b', { textContent: CAST[id][0] }), el('span', { textContent: PARTS[id][0] }), el('span', { textContent: TEAM[id] })] : [el('b', { textContent: n === 20 ? 'All twenty met' : `${n} of 20 met` }), el('span', { textContent: n === 20 ? 'The sheet is full.' : n ? 'Each one you meet gets a postmark.' : 'Meet a friend to get its postmark.' })]); };
const mark = (id, fresh) => { const b = stamps[id]; if (!b || b.querySelector('.post')) return; const p = post(met[id]); b.querySelector('.paper').append(p); b.append(el('span', { className: 'sr', textContent: ', met' })); if (fresh && !calm.matches) p.animate([{ opacity: 0, transform: 'rotate(-14deg) scale(1.9)' }, { opacity: 1, transform: 'rotate(-14deg) scale(.94)', offset: .7 }, { opacity: 1, transform: 'rotate(-14deg)' }], { duration: 260, delay: fresh * 90 + 120, fill: 'backwards', easing: 'cubic-bezier(.5,0,.9,.6)' }); };
for (const id of SHEET) {
  const i = pic(id), art = el('span', { className: 'art' }, i, ...mouse ? [pic(id, '-2')] : []), hear = steps => sound.on && player.solo(id, steps, () => { if (!calm.matches) art.animate([{ transform: 'none' }, { transform: 'translateY(-5%) scale(1.03)', offset: .4 }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }); let t;
  const b = stamps[id] = el('button', { type: 'button', className: 'stamp', onclick: e => { clearTimeout(t); if (e.pointerType === 'touch') { player.wake(); hear(6); } open(id); } }, el('span', { className: 'paper' }, el('span', { className: 'win' }, art), el('b', { textContent: CAST[id][0] })), el('span', { className: 'sr', textContent: ', ' + PARTS[id][0] }));
  b.onpointerenter = e => { if (e.pointerType === 'mouse') { label(id); t = setTimeout(hear, 110); } }; b.onfocus = () => { if (b.matches(':focus-visible')) { label(id); t = setTimeout(hear, 250); } };   // a short wait, so a pointer on its way to somewhere else stays silent
  b.onpointerleave = b.onblur = e => { clearTimeout(t); label(); if (e.pointerType !== 'touch') player.hush(); };
  $('sheet').insertBefore(b, caption); if (met[id]) mark(id);
}
label(); let fresh = [];
const see = id => { if (met[id]) return; const d = new Date(); met[id] = [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-'); fresh.push(id); try { localStorage.setItem('mascots-met', JSON.stringify(met)); } catch { /* kept until the page closes */ } };
addEventListener('seen', e => see(e.detail)); if (document.documentElement.classList.contains('meeting') && CAST[location.hash.slice(1)]) see(location.hash.slice(1));   // a link straight to a friend opens it before this runs
addEventListener('met', () => { fresh.forEach((id, n) => mark(id, n + 1)); fresh = []; label(); });   // the postmarks land when you are back at the sheet
$('allP').textContent = mouse ? 'All twenty, one stamp each. Point at one to hear it. Press it to meet the friend.' : 'All twenty, one stamp each. Tap one to hear it and meet the friend.';
// browsers stay silent until the first press on a page: say so where it matters
const wakeUp = $('hear'), quiet = () => { wakeUp.hidden = !mouse || player.awake || document.body.classList.contains('flat'); }; wakeUp.onclick = () => { player.wake(); if (!player.loud) $('sound').click(); sound.on = true; $('allT').focus({ preventScroll: true }); wakeUp.hidden = true; player.solo('pixi', 12); }; new IntersectionObserver(quiet, { rootMargin: '200px' }).observe($('all')); addEventListener('pointerup', () => setTimeout(quiet, 300)); addEventListener('meet', () => setTimeout(() => player.hush(), 1100));
const still = () => { $('allP').textContent = 'All twenty, one stamp each.'; for (const b of document.querySelectorAll('.stamp')) b.disabled = true; caption.hidden = true; };
if (document.body.classList.contains('flat')) still(); else addEventListener('flat', still);

// ---------- at work in a product: one chat, from an empty inbox to solved ----------
const ME = 'Can I change my plan?', YOU = 'Yes. Open Settings, then Billing, and pick a new plan.';
const STATES = {
  Empty: { who: 'lumi', still: 's_empty', clips: ['curious', 'idle'], turn: .15, t: 'No chats yet', p: 'A new one shows up here as soon as a customer writes.', note: 'Lumi keeps an empty screen friendly and says what happens next.', act: ['Send a test chat', 'Loading'], secs: 4.5 },
  Loading: { who: 'zipp', still: 's_load', clips: ['move'], turn: .75, t: 'Opening Meera’s chat', p: 'This takes a moment on a slow connection.', note: 'Zipp runs while the chat opens, so the wait never looks stuck.', secs: 3.6 },
  Error: { who: 'shelly', still: 's_err', clips: ['react_tap', 'idle'], turn: -.15, t: 'You are offline', p: 'Your reply is saved. Send it again when you are back.', note: 'Shelly says the work is safe first, then gives one thing to do.', act: ['Try again', 'Success'], secs: 5.5, chat: [[ME, 0], [YOU, 1, 'Saved, not sent']] },
  Success: { who: 'nova', still: 's_ok', clips: ['celebrate', 'idle'], turn: 0, t: 'Meera has her answer', p: 'No other chats are waiting.', note: 'Nova celebrates once, then steps back.', chat: [[YOU, 1, 'Sent'], ['That worked, thank you!', 0]] }
};
const work = new Spot($('workGl').parentElement, 2.05, .8), NAMES = Object.keys(STATES); let later = 0, now = 'Empty', playing = false, told = false;
function state(k) {
  clearTimeout(later); now = k; const s = STATES[k], wait = k === 'Loading';
  for (const b of $('tabs').children) { const on = b.id === 'tab' + k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; b.style.setProperty('--secs', s.secs + 's'); }
  $('panel').setAttribute('aria-labelledby', 'tab' + k); $('net').textContent = k === 'Error' ? 'Offline' : 'Sample app'; $('net').classList.toggle('off-line', k === 'Error'); $('note').textContent = s.note; $('workStill').src = `img/still/${s.still}.webp?v=2.5`; $('stT').textContent = s.t; $('stP').textContent = s.p;
  $('list').replaceChildren(k === 'Empty' ? el('p', { textContent: 'Your chats will be listed here.' }) : el('div', { className: 'row' }, el('i', { textContent: 'M' }), el('div', {}, el('b', { textContent: 'Meera' }), el('span', { textContent: wait ? ME : k === 'Error' ? 'You: ' + YOU : 'That worked, thank you!' })), ...(wait ? [el('em', { textContent: 'New' })] : k === 'Success' ? [el('em', { className: 'done', textContent: 'Solved' })] : [])));
  $('thread').replaceChildren(...(s.chat || []).map(([t, mine, tail]) => el('p', { className: mine ? 'mine' : '' }, el('b', { className: 'sr', textContent: mine ? 'You: ' : 'Meera: ' }), t, ...(tail ? [el('small', { textContent: tail })] : [])))); $('panel').dataset.k = k;
  $('stAct').replaceChildren(...(s.act ? [el('button', { type: 'button', textContent: s.act[0], onclick: () => { halt(); aloud(); $('tab' + s.act[1]).focus({ preventScroll: true }); state(s.act[1]); if (s.act[1] === 'Loading') later = setTimeout(() => { const f = document.activeElement === $('tabLoading'); state('Error'); if (f) $('tabError').focus({ preventScroll: true }); }, 2600); } })] : wait ? [el('div', { className: 'prog' }, el('i'))] : []));
  work.show(s.who, s.clips, s.turn); if (playing) { if (s.secs) later = setTimeout(() => state(NAMES[NAMES.indexOf(k) + 1]), s.secs * 1000); else halt(); }
}
// The story plays by itself once, when it comes into view. Any press stops it, and it stays silent for screen readers until somebody asks for a step.
const aloud = () => $('stLive').setAttribute('aria-live', 'polite'), story = $('story');
function halt() { clearTimeout(later); playing = false; $('work').classList.remove('telling'); story.textContent = now === 'Success' ? 'Play again' : 'Play the story'; }
function tell(from) { told = playing = true; $('stLive').setAttribute('aria-live', 'off'); $('work').classList.add('telling'); story.textContent = 'Pause'; state(from); }
story.onclick = () => playing ? halt() : tell(now === 'Success' ? 'Empty' : now);
for (const k of NAMES) { const b = el('button', { type: 'button', id: 'tab' + k, onclick: () => { aloud(); state(k); halt(); } }, el('b', { textContent: k }), el('span', { textContent: STATES[k].note })); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'panel'); $('tabs').append(b); }
$('tabs').addEventListener('keydown', e => { const i = NAMES.findIndex(k => 'tab' + k === document.activeElement.id), n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: 3 }[e.key]; if (n === undefined) return; e.preventDefault(); const k = NAMES[(n + 4) % 4]; aloud(); state(k); halt(); $('tab' + k).focus(); });
state('Empty'); halt();
new IntersectionObserver(l => { const on = l.at(-1).isIntersecting; if (on && !told && !calm.matches) tell('Empty'); else if (!on && playing) halt(); }, { threshold: .55 }).observe($('panel')); addEventListener('meet', () => playing && halt());
window.__below = { work };
