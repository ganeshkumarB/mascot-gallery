// The mascot house. The house is baked in Blender (tools/house.py + hbake.py), the mascots are live, with their faces from faces.js.
// Plan (x, y, z) is three (x, z, -y).
import * as T from 'three';
import { SMALL, again, crowd, gltf, light, matte, photo, points, settle, sharpen, swap } from './kit.js?v=4';
import { CAST, ROOMS } from './cast.js?v=4';
import { dress } from './faces.js?v=4';
import { open as openMeet } from './meet.js?v=4';

const $ = id => document.getElementById(id), V = (x, y, z) => new T.Vector3(x, z, -y), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)'), KEYS = Object.keys(ROOMS), FACE = 1.8;

const stage = $('house');
function flat(msg) { document.body.classList.add('flat'); dispatchEvent(new Event('flat')); $('gl').hidden = $('dock').hidden = true; $('intro').querySelector('p').textContent = msg; $('load').hidden = true; const i = new Image(); i.src = 'img/flat.webp'; i.className = 'house-flat'; i.alt = 'A doll house with twenty mascots in its rooms and garden'; stage.append(i); }

let gl;
try { gl = new T.WebGLRenderer({ canvas: $('gl'), antialias: true, alpha: true, powerPreference: 'high-performance' }); }
catch { flat('This browser cannot show the 3D house, so here is a picture of it.'); throw new Error('no WebGL'); }
let dpr = points(innerWidth, innerHeight), dip = 1;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 200), house = new T.Group(); scene.add(house);
light(gl, scene);

// ---------- the house ----------
const parts = {};
async function part(n) {
  const [g, m] = await Promise.all([again(() => gltf.loadAsync(`models/${n}.glb`)), photo(`models/s/${n}.webp`).then(i => new T.Texture(i))]); m.needsUpdate = true;
  m.flipY = false; m.colorSpace = T.SRGBColorSpace; m.anisotropy = 8;
  const mat = new T.MeshBasicMaterial({ map: m }); mat.color.setScalar(1.5); g.scene.traverse(o => { if (o.isMesh) o.material = mat; });
  await settle(gl, g.scene, cam, scene); parts[n] = { mat, k: 1 }; house.add(g.scene);
}
const fine = async n => { const p = parts[n]; if (SMALL || !p || p.fine) return; p.fine = true; await swap(p.mat.map, `models/${n}.webp`).catch(() => { p.fine = false; }); };   // the full-size picture of one room
const close = r => { fine(r); for (const id in actors) if (actors[id].room === r) sharpen(actors[id].g, id); };
const softTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#fff9'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
{ const m = new T.Mesh(new T.PlaneGeometry(34, 22), new T.MeshBasicMaterial({ map: softTex, color: '#5b6f9c', transparent: true, opacity: .34, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, -.75, 1.6); scene.add(m); }
const smoke = Array.from({ length: 5 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: softTex, color: '#ffffff', transparent: true, depthWrite: false })); s.userData.t = i / 5; house.add(s); return s; });

// ---------- the mascots ----------
const pick = [], actors = {};
class Actor {
  constructor(id, room, g, at, rz, s) {
    Object.assign(this, { id, room, s, at: V(...at), rz, idle: id === 'cloudy' ? 'sleep' : 'idle', queue: [], seen: 1 });
    this.root = new T.Group(); this.root.position.copy(this.at); this.root.rotation.y = rz; this.root.scale.setScalar(s); this.g = g; this.root.add(g.scene); this.face = g.face;
    this.mixer = new T.AnimationMixer(g.scene); this.clips = Object.fromEntries(g.animations.map(a => [a.name, a]));
    g.scene.traverse(o => { if (o.isMesh && !o.userData.face) o.frustumCulled = false; });
    const p = new T.Mesh(new T.CapsuleGeometry(.44, .55, 4, 10), new T.MeshBasicMaterial({ visible: false })); p.position.y = .72; p.userData.actor = this; this.root.add(p); pick.push(p);
    if (!['cloudy', 'aqua', 'bouncy'].includes(id)) { const m = new T.Mesh(new T.PlaneGeometry(1.25, .95), new T.MeshBasicMaterial({ map: softTex, color: '#2a2036', transparent: true, opacity: .42, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .055; m.renderOrder = 1; this.shade = m; this.root.add(m); }
    this.mixer.addEventListener('finished', () => this.next()); this.play(this.idle); this.mixer.update(Math.random() * 3); house.add(this.root);
  }
  play(n, once = false, f = .28) { const c = this.clips[n]; if (!c) return this.next(); const a = this.mixer.clipAction(c); if (this.act === a && !once) return; a.reset(); a.setLoop(once ? T.LoopOnce : T.LoopRepeat); a.clampWhenFinished = once; if (this.act && this.act !== a) this.act.crossFadeTo(a, f, false); a.play(); this.act = a; this.cur = n; }
  next() { const n = this.queue.shift(); if (n) this.play(n, true); else this.play(this.idle); }
  run(...l) { this.queue = l.slice(1); this.play(l[0], true); }
  tick(dt, t) {
    this.mixer.update(calm.matches && this.cur === this.idle ? 0 : dt);
    this.face?.tick(t);
    this.root.scale.setScalar(this.s * Math.max(.001, this.seen)); this.root.visible = this.seen > .01;
  }
}

// ---------- the camera ----------
let W = 1, H = 1, room = null, over = null, fly = null, now = null, ready = false;
const tall = () => W / H < .9;
function shotOf(r, a) {   // where to stand so a box fills the free part of the screen
  const small = W <= 820; let x0, x1, z0, z1, y, dir, fov, pad;
  if (!r) { [x0, x1, z0, z1] = tall() ? [-7.3, 7.3, -.6, 10.4] : [-7.6, 7.6, -1.75, 10.4]; y = -2.2; fov = 24; dir = V(-.13, -1, .15); pad = small ? [150, 12, 86, 12] : [36, 30, 78, 30]; }
  else {
    const b = ROOMS[r].box; [x0, x1, z0, z1] = b; y = ROOMS[r].front ?? -1.5; fov = r === 'garden' ? 30 : 36; dir = r === 'garden' ? V(0, -1, .22) : V(0, -1, .10); pad = H < 520 ? [124, 20, 74, 20] : small ? [150, 8, 150, 8] : [84, 40, 96, 40];
    if (a) { const c = a.at, k = tall() ? 1 : r === 'garden' || r === 'living' ? .62 : .4, w = tall() ? 1.75 : 2.6; const cx = c.x, cz = c.y; x0 = mix(x0, cx - w, k); x1 = mix(x1, cx + w, k); z0 = mix(z0, cz - .35, k); z1 = mix(z1, cz + 3.0, k); y = mix(y, -c.z - .3, k); }
  }
  const [t, R, B, L] = pad, fw = Math.max(120, W - L - R), fh = Math.max(120, H - t - B), th = Math.tan(fov * Math.PI / 360), unit = Math.max((x1 - x0) / fw, (z1 - z0) / fh), dist = unit * H / 2 / th;
  return { p: V((x0 + x1) / 2, y, (z0 + z1) / 2), dir: dir.normalize(), dist, fov, ox: (R - L) / 2 / W, oy: (B - t) / 2 / H };
}
const tmp = new T.Vector3();
function put(s) { now = s; cam.fov = s.fov; cam.aspect = W / H; cam.setViewOffset(W, H, s.ox * W, s.oy * H, W, H); cam.position.copy(s.p).addScaledVector(s.dir, s.dist); cam.lookAt(s.p); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function goTo(s, secs) { if (calm.matches || !now) { fly = null; put(s); fade(); return Promise.resolve(); } return new Promise(r => { fly?.r(); fly = { a: now, b: s, t: 0, d: secs, r }; }); }
function fade() { if (!ready) return; const c = $('gl'); c.animate?.([{ opacity: .2 }, { opacity: 1 }], { duration: 180 }); }
function step(dt) { if (!fly) return; fly.t = Math.min(1, fly.t + dt / fly.d); const k = ease(fly.t), { a, b, r } = fly; put({ p: a.p.clone().lerp(b.p, k), dir: a.dir.clone().lerp(b.dir, k).normalize(), dist: Math.exp(mix(Math.log(a.dist), Math.log(b.dist), k)), fov: mix(a.fov, b.fov, k), ox: mix(a.ox, b.ox, k), oy: mix(a.oy, b.oy, k) }); if (fly && fly.t >= 1) { fly = null; r(); } }
function size() { const w = stage.clientWidth, h = stage.clientHeight; if (w === W && h === H) return; W = w; H = h; dpr = Math.max(1, points(W, H) * dip); gl.setPixelRatio(dpr); gl.setSize(W, H, false); fly?.r(); fly = null; put(shotOf(room)); }

// ---------- in and out ----------
const inRoom = r => Object.values(actors).filter(a => a.room === r), names = r => PLACES.filter(p => p[1] === r).map(p => CAST[p[0]][0]);
let PLACES = [], trip = 0;
function button(box, text, fn, pressed) { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; if (pressed !== undefined) b.setAttribute('aria-pressed', pressed); b.onclick = fn; box.append(b); return b; }
const lock = on => { document.documentElement.classList.toggle('inside', on); $('below').inert = on; };
async function enter(r, id, push = true) {
  if (room === r) { if (id) meet(id); return; }
  const n = ++trip; tip(null); room = r; scrollTo({ top: 0, behavior: 'instant' }); lock(true); close(r);
  if (push) history.pushState({ r }, '', '#' + r);
  $('intro').hidden = true; $('rooms').hidden = true; $('back').hidden = false; $('place').hidden = false; $('roomName').textContent = ROOMS[r].name; $('roomText').textContent = ROOMS[r].text;
  $('who').replaceChildren(); for (const p of PLACES.filter(p => p[1] === r)) button($('who'), CAST[p[0]][0], () => meet(p[0]));
  $('acts').hidden = false; $('roomName').focus({ preventScroll: true });
  await goTo(shotOf(r, null), 1.5); if (n !== trip) return;
  if (id) meet(id); else inRoom(r).forEach(a => a !== actors.cloudy && a.run('react_tap'));
}
function leave(push = true) {
  if (!room) return; const was = room; trip++; room = null; lock(false); if (push) history.pushState({}, '', location.pathname + location.search);
  $('intro').hidden = false; $('rooms').hidden = false; $('back').hidden = true; $('place').hidden = true; $('acts').hidden = true; goTo(shotOf(null), 1.35); $('rooms').children[KEYS.indexOf(was)].focus({ preventScroll: true });
}
const meet = id => openMeet(id);   // one mascot on its own (meet.js)

// ---------- pointing ----------
const ray = new T.Raycaster(), pt = new T.Vector2(), zones = KEYS.map(k => { const [a, b, c, d] = ROOMS[k].box, g = k === 'garden'; const m = new T.Mesh(new T.BoxGeometry(b - a, g ? .3 : d - c, g ? 5 : 3.4), new T.MeshBasicMaterial({ visible: false })); m.position.copy(V((a + b) / 2, g ? -4.6 : 0, g ? 0 : (c + d) / 2)); m.userData.room = k; m.updateMatrixWorld(); return m; });
function hit(e) { const b = cv.getBoundingClientRect(); pt.set((e.clientX - b.left) / W * 2 - 1, 1 - (e.clientY - b.top) / H * 2); ray.setFromCamera(pt, cam); const l = pick.filter(p => p.userData.actor.root.visible && (!room || p.userData.actor.room === room)); const a = ray.intersectObjects(l, false)[0], z = !room && ray.intersectObjects(zones, false)[0]; if (a && !(z && z.distance < a.distance - 4)) return { actor: a.object.userData.actor }; return z ? { room: z.object.userData.room } : null; }
function tip(r, pointer) {
  if (over === r) return; over = r; const e = $('tip'); for (const b of $('rooms').children) b.classList.toggle('on', b.dataset.room === r); e.classList.toggle('on', !!r); if (!r) return;
  const [a, b, , d] = ROOMS[r].box; e.replaceChildren(ROOMS[r].name); const s = document.createElement('span'); s.textContent = names(r).join(', '); e.append(s);
  tmp.copy(r === 'garden' ? V(0, -5.6, 1.9) : V((a + b) / 2, -1.8, d)).project(cam); const w = e.offsetWidth; e.style.transform = `translate(${clamp((tmp.x + 1) / 2 * W - w / 2, 12, W - w - 12)}px,${(1 - tmp.y) / 2 * H - 20}px)`;
}
const cv = $('gl'); let down = null;
cv.addEventListener('pointermove', e => { if (e.pointerType === 'touch' || fly) return; const h = hit(e); cv.style.cursor = h ? 'pointer' : ''; if (!room) tip(h ? h.room || h.actor.room : null); });
cv.addEventListener('pointerleave', () => tip(null));
cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
cv.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 12) return; down = null; const h = hit(e); if (!h) return; if (room) meet(h.actor.id); else if (h.actor) enter(h.actor.room, h.actor.id); else enter(h.room); });
$('back').onclick = () => leave();
addEventListener('keydown', e => { if (e.key === 'Escape' && room) leave(); });
// a mascot picked further down the page opens its own view
addEventListener('visit', e => openMeet(e.detail));
addEventListener('popstate', () => { const r = location.hash.slice(1); if (CAST[r]) return; if (ROOMS[r]) enter(r, null, false); else leave(false); });
for (const k of KEYS) { const b = button($('rooms'), ROOMS[k].name, () => enter(k)); b.dataset.room = k; b.onfocus = () => b.matches(':focus-visible') && !fly && tip(k); b.onmouseenter = () => !fly && tip(k); b.onblur = b.onmouseleave = () => tip(null); }

// ---------- the loop ----------
let shown = true; new IntersectionObserver(l => { shown = l.at(-1).isIntersecting; }).observe(stage);
let last = 0, slow = 0, frames = 0;
function frame(ms) {
  requestAnimationFrame(frame); const raw = (ms - last) / 1000; last = ms; if (document.hidden || !shown || document.documentElement.classList.contains('meeting')) return; const dt = Math.min(raw, .05), t = ms / 1000;
  if (raw < .5) { slow = mix(slow || .016, raw, .05); if (++frames > 90 && slow > .021 && dpr > 1) { dip *= .84; dpr = Math.max(1, points(W, H) * dip); frames = 0; gl.setPixelRatio(dpr); gl.setSize(W, H, false); } }
  step(dt);
  for (const k in parts) { const p = parts[k], to = !room && over && k !== 'shell' ? (k === over ? 1.1 : .9) : 1; p.k = mix(p.k, to, 1 - Math.exp(-10 * dt)); p.mat.color.setScalar(1.5 * p.k); }
  for (const id in actors) { const a = actors[id], show = !room || room === 'garden' || a.room !== 'garden'; a.seen = calm.matches ? +show : mix(a.seen, +show, 1 - Math.exp(-9 * dt)); if (a.seen > .01 || show) a.tick(dt, t); else a.root.visible = false; }
  for (const s of smoke) { if (!calm.matches) s.userData.t = (s.userData.t + dt * .11) % 1; const k = s.userData.t; s.position.copy(V(3.6 + Math.sin(k * 5) * .25 + k * .5, .7, 10.45 + k * 1.9)); s.scale.setScalar(.5 + k * 1.1); s.material.opacity = Math.sin(k * Math.PI) * .75; }
  gl.render(scene, cam);
}
async function start() {
  addEventListener('resize', size); size(); PLACES = await again(async () => (await fetch('models/places.json')).json());
  const got = await Promise.allSettled(['shell', ...KEYS].map(part)); if (got.every(g => g.status === 'rejected')) throw got[0].reason; got.forEach(g => g.reason && console.warn('Missing part', g.reason)); $('load').hidden = true; ready = true; requestAnimationFrame(frame);
  const r = location.hash.slice(1); if (ROOMS[r]) enter(r, null, false);
  let q = PLACES.slice().sort((a, b) => (b[1] === room) - (a[1] === room));
  await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { const [id, rm, at, rz, s] = q.shift(); try { const g = await again(() => gltf.loadAsync(crowd(id))); await dress(g, id, SMALL ? 256 : 512); g.scene.traverse(o => { if (o.isMesh && !o.userData.face) [o.material].flat().forEach(matte); }); await settle(gl, g.scene, cam, scene); actors[id] = new Actor(id, rm, g, at, rz, s); actors[id].seen = 0; if (room === rm) sharpen(g, id); } catch (e) { console.warn('Could not load', id, e); } } }));
  document.body.dataset.ready = '1'; for (const n of ['shell', ...KEYS]) await fine(n);
}
window.__house = { actors, get info() { return { fps: 1 / slow, dpr, tris: gl.info.render.triangles, calls: gl.info.render.calls, room, shown, frame: gl.info.render.frame, flying: !!fly }; } };
start().catch(e => { console.error(e); flat('The live house did not load. Reload the page to try again.'); });
