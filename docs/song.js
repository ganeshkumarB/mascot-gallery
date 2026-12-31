// The gramophone island, live. The island is baked in Blender (tools/song), the twenty mascots and the record are live, the sound is in band.js.
import * as T from 'three';
import { crowd, gltf, matte, again, light, photo, points, settle, SMALL } from './kit.js?v=7';
import { dress } from './faces.js?v=7';
import { CAST } from './cast.js?v=5';
import { PARTS, SONGS, player } from './band.js?v=6';
const $ = id => document.getElementById(id), TAU = Math.PI * 2, calm = matchMedia('(prefers-reduced-motion: reduce)'), V = (x, y, z) => new T.Vector3(x, z, -y), mix = (a, b, t) => a + (b - a) * t, ease = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t);
const IDS = 'ember zipp bouncy lumi pixi minty tally chroma shelly aqua nova byte flare wisy cloudy orbit prism glitch chaos nex'.split(' '), name = id => CAST[id][0];
const START = ['ember', 'zipp', 'bouncy', 'pixi', 'minty'], MIXES = [['ember', 'tally', 'bouncy', 'pixi', 'minty'], ['cloudy', 'lumi', 'wisy', 'aqua', 'orbit'], ['ember', 'zipp', 'byte', 'glitch', 'nex', 'chaos'], ['shelly', 'chroma', 'wisy', 'nova', 'minty'], ['ember', 'tally', 'zipp', 'bouncy', 'flare', 'chroma'], ['cloudy', 'prism', 'nex', 'shelly', 'nova', 'lumi'], ['ember', 'shelly', 'pixi', 'aqua', 'byte', 'flare']];

// ---------- where everybody stands, in Blender's numbers ----------
const DISC = [-.2, .95, .815], HOME = {}, RING = [0, 0, .85, 1.15, 1.35, 1.5, 1.6, 1.68, 1.72];
{ const at = (id, x, r, back) => { HOME[id] = [x, -Math.sqrt(Math.max(.2, r * r - x * x)) + back]; };   // the five who start stand in front, the others in the gaps behind them
  START.forEach((id, k) => at(id, [2.8, -2.8, 1.4, -1.4, 0][k], 4.4, 0)); 'orbit lumi nova byte wisy glitch'.split(' ').forEach((id, k) => at(id, [-3.74, -2.1, -.7, .7, 2.1, 3.74][k], 4.3, .55)); 'nex shelly tally chroma flare aqua prism chaos'.split(' ').forEach((id, k) => at(id, (k - 3.5) * .94, 4.3, 1.3)); HOME.cloudy = [-2.44, -.98, .67];   // asleep on the corner of the player
}

// ---------- stage ----------
let gl; const cv = $('gl'), stage = $('record'); try { gl = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { document.body.classList.add('flat'); dispatchEvent(new Event('flat')); }
const scene = new T.Scene(), cam = new T.PerspectiveCamera(22, 1, 1, 120), world = new T.Group(), parts = {}, actors = {}, picks = [], clouds = []; scene.add(world);
const soft = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.45, '#ffffff99'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
const flat = (tex, k = 1.5) => { const m = new T.MeshBasicMaterial({ map: tex }); m.color.setScalar(k); return m; };
async function picture(url) { const t = new T.Texture(await photo(url)); t.needsUpdate = true; t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.wrapS = T.RepeatWrapping; t.anisotropy = 8; return t; }
async function island() {
  const [g, t] = await Promise.all([again(() => gltf.loadAsync('models/song/island.glb')), picture(`models/song/island${SMALL ? '-s' : ''}.webp`)]), m = flat(t); g.scene.traverse(o => { if (o.isMesh) { o.material = m; parts[o.name] = o; } }); world.add(g.scene);
  for (const n of ['disc', 'base', 'horn', 'arm']) { const o = parts[n]; if (o) { o.userData.what = n; picks.push(o); } }
}
async function sky() {
  const [g, t] = await Promise.all([again(() => gltf.loadAsync('models/song/sky.glb')), picture('models/song/sky.webp')]), m = flat(t, 1.42), G = []; g.scene.traverse(o => { if (o.isMesh && o.name.startsWith('cloud')) G.push(o.geometry); });
  m.transparent = true; m.depthWrite = true; m.onBeforeCompile = s => { s.vertexShader = 'varying vec3 vN,vE;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vN = normalMatrix * normal; vE = -mvPosition.xyz;'); s.fragmentShader = 'varying vec3 vN,vE;\n' + s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a *= smoothstep(.02, .55, abs(dot(normalize(vN), normalize(vE))));'); };
  [[-7.4, 3, 1.5, .95], [7.0, 4, 3.1, 1.0], [-5.0, -4, -3.9, 1.15], [5.2, -3.6, -4.0, 1.1], [-10.5, 6, -2.2, 1.1], [11, 5, -1.4, 1.05]].forEach(([x, y, z, s], k) => { const o = new T.Mesh(G[k % G.length], m); o.position.copy(V(x, y, z)); o.scale.setScalar(s); o.userData = { x, k }; clouds.push(o); }); await settle(gl, clouds[0], cam, scene); scene.add(...clouds);
}

// ---------- the mascots ----------
const DANCE = { ember: 'happy', tally: 'celebrate', zipp: 'excited', shelly: 'happy', glitch: 'excited', bouncy: 'celebrate', nex: 'idle', cloudy: 'happy', lumi: 'happy', prism: 'celebrate', nova: 'celebrate', minty: 'happy', chroma: 'excited', pixi: 'excited', flare: 'celebrate', aqua: 'happy', byte: 'happy', orbit: 'excited', wisy: 'happy', chaos: 'excited' };
class Actor {
  constructor(id, g) {
    Object.assign(this, { id, at: V(HOME[id][0], HOME[id][1], HOME[id][2] || .02), sa: 0, sr: 0, ta: 0, tr: 0, big: 1, size: START.includes(id) ? .98 : .66, wv: 9, hit: 0, seen: 0, turn: 0, ph: IDS.indexOf(id) * .7 }); this.root = new T.Group(); this.body = new T.Group(); this.root.add(this.body); this.body.add(g.scene); this.face = g.face; world.add(this.root);
    this.mixer = new T.AnimationMixer(g.scene); this.clips = Object.fromEntries(g.animations.map(a => [a.name, a])); g.scene.traverse(o => { if (o.isMesh && !o.userData.face) o.frustumCulled = false; });
    const p = new T.Mesh(new T.CapsuleGeometry(.44, .55, 4, 10), new T.MeshBasicMaterial({ visible: false })); p.position.y = .72; p.userData.actor = this; this.root.add(p); picks.push(p);
    const pad = (c, s, o) => { const m = new T.Mesh(new T.PlaneGeometry(s, s), new T.MeshBasicMaterial({ map: soft, color: c, transparent: true, opacity: o, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .03; m.renderOrder = 1; this.root.add(m); return m; }; this.shade = pad('#1c2a35', 1.2, .5); this.glow = pad(PARTS[id][1], 1.9, 0); this.glow.position.y = .045;
    this.play(player.on.has(id) ? DANCE[id] : id === 'cloudy' ? 'sleep' : 'idle'); this.mixer.update(this.ph * 2);
  }
  play(n, f = .3) { const c = this.clips[n] || this.clips.idle, a = this.mixer.clipAction(c); if (a === this.act) return; a.reset().play(); if (this.act) this.act.crossFadeTo(a, f, false); this.act = a; }
  join(on) { if (on === this.on) return; this.on = on; if (on) this.play(DANCE[this.id]); else this.play(this.id === 'cloudy' ? 'sleep' : 'idle', .5); if (!calm.matches && on) this.hop(); seats(); }
  hop() { this.from = this.root.position.clone(); this.t = calm.matches ? 1 : -.0001; }
  rise(up) { if (up === !!this.up) return; this.up = up; if (up) { this.sa = this.ta; this.sr = this.tr; } this.hop(); }
  place(o) { if (this.up) { const a = this.sa + spin; return o.copy(V(DISC[0] + this.sr * Math.cos(a), DISC[1] + this.sr * Math.sin(a), DISC[2])); } return o.copy(this.at); }
  hello(wait = 0) { this.wv = -wait; }
  // waves with the hand that holds nothing
  arm(t) { const b = this.arm_f ??= this.body.getObjectByName(this.id === 'wisy' ? 'arm_R_01' : 'arm_L_01') || 0; if (!b) return; const q = cl(t * 4) * cl((1.9 - t) * 4); this.body.updateWorldMatrix(true, false); b.updateWorldMatrix(true, false); this.body.getWorldQuaternion(q1); b.getWorldPosition(v1); this.body.worldToLocal(v1); b.parent.getWorldQuaternion(q2); v2.set(0, 0, 1).applyQuaternion(q1).applyQuaternion(q2.invert()); this.kept = b.quaternion.clone(); b.quaternion.premultiply(q3.setFromAxisAngle(v2, Math.sign(v1.x) * q * (1.75 + Math.sin(t * 11) * .4))); }
  get goal() { return this.up ? this.big : this.on ? .9 : document.body.classList.contains('intro') && START.includes(this.id) ? .98 : .66; }
  tick(dt, t, beat) {
    if (this.kept) { this.arm_f.quaternion.copy(this.kept); this.kept = null; }   // take last frame's wave back, a clip that holds still would not
    this.mixer.update(calm.matches ? 0 : dt * (this.on && !player.playing ? .35 : 1)); if (this.wv < 1.9) { this.wv += dt; if (this.wv > 0 && !this.on && !calm.matches) this.arm(this.wv); } this.face?.tick(t);
    if (this.up) { const g = calm.matches ? 1 : 1 - Math.exp(-5 * dt), d = ((this.ta - this.sa + Math.PI) % TAU + TAU) % TAU - Math.PI; this.sa += d * g; this.sr = mix(this.sr, this.tr, g); } this.size = calm.matches ? this.goal : ease(this.size, this.goal, 6, dt); this.seen = calm.matches ? 1 : ease(this.seen, 1, 7, dt); this.hit = Math.max(0, this.hit - dt * 3.6);
    this.place(tmp); let k = 1; if (this.t !== undefined && this.t < 1 && this.from) { this.t = calm.matches ? 1 : Math.min(1, Math.max(0, this.t) + dt / .62); k = smooth(this.t); }
    this.root.position.lerpVectors(this.from || tmp, tmp, k); const air = k < 1 ? Math.sin(k * Math.PI) : 0; this.root.position.y += air * 1.25;
    const on = this.on && player.playing && !calm.matches && k === 1, p = on ? Math.abs(Math.sin(beat * Math.PI)) : 0, q = on ? .05 * (1 - p) + this.hit * .07 : 0; this.body.position.y = on ? p * .14 : 0; const land = k === 1 && this.t === 1 && this.pop > 0 ? this.pop : 0; this.pop = k < 1 ? 1 : Math.max(0, (this.pop || 0) - dt * 4.5);
    this.body.scale.set(1 + q + land * .13, 1 - q - land * .18, 1 + q + land * .13); this.body.rotation.z = on ? Math.sin(beat * Math.PI + this.ph) * .07 : 0; this.turn = ease(this.turn, k < 1 ? 0 : -this.root.position.x * .07, 6, dt); this.root.rotation.y = this.turn;
    this.root.scale.setScalar(this.size * Math.max(.001, this.seen) * (over === this ? 1.06 : 1)); this.shade.material.opacity = .5 * (1 - air * .8); this.shade.position.y = .03 - air * 1.25 / .6; this.glow.material.opacity = on ? this.hit * .85 : 0; this.glow.scale.setScalar(.75 + (1 - this.hit) * .5);
    if (this.face) this.face.look.x = cl((ptr.x - this.root.position.x / 6) * 1.2, -1, 1), this.face.look.y = cl(-ptr.y * .8, -1, 1);
  }
}
// Up to eight of the ones who play ride on the record, evenly around it. The others dance on the grass, where they stand.
let ring = -Math.PI / 2;
function seats(front) {   // front = who should pass the front of the record first
  const L = [...player.on].map(id => actors[id]).filter(Boolean), top = L.slice(0, 8), n = top.length, k0 = top.indexOf(front); if (k0 >= 0) ring = -Math.PI / 2 - spin - k0 / n * TAU + .3;
  top.forEach((a, k) => { a.ta = ring + k / n * TAU; a.tr = RING[n]; a.big = n < 7 ? 1.12 : 1; }); for (const id in actors) { const a = actors[id]; a.rise(top.includes(a)); if (!SMALL) a.face?.size(a.on ? 512 : 256); }
}
const q1 = new T.Quaternion(), q2 = new T.Quaternion(), q3 = new T.Quaternion(), v1 = new T.Vector3(), v2 = new T.Vector3();
let spin = 0, spinV = 0, over = null, honk = 0, hornK = 1, armK = 0, beatHit = 0; const tmp = new T.Vector3(), ptr = { x: 0, y: 0 };

// ---------- notes that leave the horn ----------
const notes = [], NG = (() => { const h = new T.SphereGeometry(.15, 18, 14); h.scale(1.25, .8, .85); h.rotateZ(.35); const s = new T.CylinderGeometry(.032, .032, .72, 8); s.translate(.155, .38, 0); const f = new T.SphereGeometry(.1, 12, 10); f.scale(1.5, .45, .5); f.rotateZ(-.7); f.translate(.27, .66, 0); return [h, s, f]; })();
for (let k = 0; k < 26; k++) { const m = new T.MeshStandardMaterial({ roughness: 1, transparent: true }), o = new T.Group(); NG.forEach(g => o.add(new T.Mesh(g, m))); o.visible = false; world.add(o); notes.push({ o, m, t: 1 }); }
let last = 0; const lastBy = {}; function puff(id, now) { if (calm.matches || now - last < .13 || now - (lastBy[id] || 0) < .55) return; lastBy[id] = now; const n = notes.find(n => n.t >= 1); if (!n) return; last = now; n.t = 0; n.m.color.set(PARTS[id][1]); n.p = V(.55 + Math.random() * .5, .75, 3.6 + Math.random() * .5); n.v = [-1.2 - Math.random() * 1.7, .9 + Math.random() * 1.1, Math.random() * TAU]; n.o.visible = true; }

// ---------- camera ----------
let W = 1, H = 1, view = { x: 0, y: 0 }, near = { a: null, t: 9, k: 0, p: new T.Vector3() }, orb = { x: 0, y: 0, to: 0 }, off = 0, offY = 0, dist = 27, first = true, lift = .2, eyeY = .95, res = points(stage.clientWidth, stage.clientHeight), dip = 1, slow = 0;
function size() { W = stage.clientWidth; H = stage.clientHeight; if (!gl) return; res = Math.max(1, points(W, H) * dip); gl.setPixelRatio(res); gl.setSize(W, H, false); cam.aspect = W / H; first = true; if (!ready) draw(0, 0); }
function aim(dt) {
  const intro = document.body.classList.contains('intro'), wide = W > 900 && W / H > 1.15, tall = W / H < .8, room = intro ? (tall ? .56 : 1) : 1 - (W > 1240 ? 118 : H <= 520 ? 84 : 158) / H, th = Math.tan(cam.fov * Math.PI / 360);
  const need = Math.max((intro ? 10.6 : 8.7) / (2 * th * room), (tall ? (intro ? 9.6 : 8.1) : intro ? 11 : 9.4) / (2 * th * cam.aspect * (intro && wide ? .74 : 1))), ox = intro && wide ? -.135 : 0, oy = intro ? (tall ? .17 : 0) : (1 - room) / 2 - .012; const f = first || calm.matches ? 1 : 1 - Math.exp(-3.2 * dt); dist = mix(dist, need, f); off = mix(off, ox, f); offY = mix(offY, oy, f); first = false;
  lift = ease(lift, intro ? .20 : .40, calm.matches ? 99 : 2.4, dt || 1); view.x = ease(view.x, calm.matches ? 0 : ptr.x, 3, dt || 1); orb.x = ease(orb.x, orb.to, 9, dt || 1); if (!held) orb.to = ease(orb.to, 0, 1.6, dt); const a = orb.x + view.x * .05, e = lift; 
  // a short visit to the one who just joined
  near.t += dt; const go = near.a && !calm.matches ? near.t < 1.5 ? 1 : 0 : 0; near.k = ease(near.k, go, go ? 3.6 : 2.6, dt); if (near.a) near.a.root.getWorldPosition(v1), near.p.lerp(v1, 1 - Math.exp(-7 * dt)); const nk = near.k, D = dist * (1 - .34 * nk); if (!go && nk < .002) near.a = null;
  cam.position.set(Math.sin(a) * Math.cos(e) * D + near.p.x * nk, .6 + Math.sin(e) * D + (near.p.y - .6) * nk * .8, Math.cos(a) * Math.cos(e) * D + near.p.z * nk); eyeY = ease(eyeY, intro ? .95 : 2.05, calm.matches ? 99 : 3, dt || 1); cam.lookAt(near.p.x * nk, mix(eyeY, near.p.y + .75, nk), near.p.z * nk); cam.setViewOffset(W, H, off * W, offY * H, W, H);
}

// ---------- every frame ----------
let shown = true; const meeting = () => document.documentElement.classList.contains('meeting');
let ready = false, t0 = 0, wait = 0;
function draw(dt, t) {
  const on = player.playing, beat = player.beat, still = calm.matches; for (let n = player.heard.length; n--;) if (player.heard[n][0] <= player.now) { const [[, id]] = player.heard.splice(n, 1), a = actors[id]; if (a) a.hit = 1; if (id === 'ember') beatHit = 1; if (!/ember|tally|zipp|shelly|glitch|nex/.test(id)) puff(id, t); }
  spinV = ease(spinV, on && !still ? .34 : 0, 2.2, dt); spin -= spinV * dt; if (parts.disc) parts.disc.rotation.y = spin; armK = still ? +!on : ease(armK, on ? 0 : 1, 5, dt); if (parts.arm) parts.arm.rotation.y = armK * .87 + (on && !still ? Math.sin(t * 2.1) * .012 : 0);
  beatHit = Math.max(0, beatHit - dt * 5); honk = Math.max(0, honk - dt * 2.6); if (parts.horn) { const k = still ? 1 : 1 + (on && player.on.size ? (1 - Math.abs(Math.sin(beat * Math.PI))) * .022 + beatHit * .03 : 0) + Math.sin(honk * Math.PI * 3) * honk * .10; hornK = ease(hornK, document.body.classList.contains('intro') ? 1 : .84, still ? 99 : 3, dt || 1); parts.horn.scale.setScalar(k * hornK); }
  if (!still) for (const n of ['tree1', 'tree2', 'tree3']) if (parts[n]) parts[n].rotation.z = Math.sin(t * 1.1 + n.charCodeAt(4)) * .018 + (on ? Math.sin(beat * Math.PI) * .022 : 0);
  for (const id in actors) actors[id].tick(dt, t, beat); for (const n of notes) if (n.t < 1) { n.t += dt / 3.1; if (n.t >= 1) { n.o.visible = false; continue; } const u = n.t; n.o.position.set(n.p.x + n.v[0] * u * 1.7 + Math.sin(u * 6 + n.v[2]) * .28, n.p.y + n.v[1] * u * 1.5, n.p.z + u * 1.6); n.o.rotation.z = Math.sin(u * 7 + n.v[2]) * .25; n.o.scale.setScalar(Math.min(1, u * 7) * 1.05); n.m.opacity = cl((1 - u) * 2.6); }
  for (const c of clouds) if (!still) { c.position.x = c.userData.x + Math.sin(t * .05 + c.userData.k * 2) * .9; } if (!still) world.position.y = Math.sin(t * .55) * .07; aim(dt); gl.render(scene, cam); label();
}
function loop(ms) { requestAnimationFrame(loop); if (document.hidden || !shown || meeting()) { t0 = ms; return; } const dt = Math.min(.05, (ms - t0) / 1000); t0 = ms; draw(dt, ms / 1000); slow = mix(slow, dt, .03); if (slow > .021 && res > 1 && performance.now() > 9000 + wait) { dip *= .84; res = Math.max(1, points(W, H) * dip); slow = .012; wait = performance.now() - 6000; gl.setPixelRatio(res); gl.setSize(W, H, false); } }

// ---------- names ----------
let tagged = null, tagT = 0; const tag = $('tag');
function show(id, hold = 0) { if (tagged !== id) { tag.replaceChildren(name(id), Object.assign(document.createElement('span'), { textContent: PARTS[id][0] })); tagged = id; } tagT = hold ? performance.now() + hold : Infinity; tag.classList.add('on'); }
function hide(id) { if (!id || tagged === id) { tagged = null; tag.classList.remove('on'); } }
function label() { if (!tagged) return; if (performance.now() > tagT) return hide(); const a = actors[tagged]; if (!a) return hide(); a.root.getWorldPosition(tmp); tmp.y += 1.5 * a.size; tmp.project(cam); const w = tag.offsetWidth, x = cl((tmp.x + 1) / 2 * W - w / 2, 10, W - w - 10), y = Math.max(64, (1 - tmp.y) / 2 * H - 44); tag.style.transform = `translate(${x | 0}px,${y | 0}px)`; }

// ---------- the song ----------
const chips = {}, cast = $('cast');
for (const id of IDS) { const b = document.createElement('button'); b.type = 'button'; b.dataset.id = id; b.tabIndex = id === IDS[0] ? 0 : -1; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', `${name(id)}, ${PARTS[id][0].toLowerCase()}`); b.append(Object.assign(new Image(38, 52), { src: `img/still/${id}.webp?v=2.1`, alt: '' })); b.onclick = () => toggle(id, 'chip'); b.onpointerenter = e => e.pointerType === 'mouse' && show(id); b.onpointerleave = () => hide(id); b.onfocus = () => b.matches(':focus-visible') && show(id); b.onblur = () => hide(id); chips[id] = b; cast.append(b); }
cast.addEventListener('keydown', e => { const L = Object.values(chips), i = L.indexOf(document.activeElement), n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: L.length - 1 }[e.key]; if (n === undefined || i < 0) return; e.preventDefault(); const b = L[(n + L.length) % L.length]; L.forEach(x => { x.tabIndex = -1; }); b.tabIndex = 0; b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
const count = () => { const n = player.on.size; return n ? `${n} ${n === 1 ? 'friend is' : 'friends are'} playing` : 'Nobody is playing'; }; let sayT; const speak = s => { clearTimeout(sayT); sayT = setTimeout(() => { $('say').textContent = s; }, 250); };
function sync() { for (const id of IDS) chips[id].setAttribute('aria-pressed', player.on.has(id)); $('play').textContent = player.playing ? 'Pause' : 'Play'; $('every').textContent = player.on.size === IDS.length ? 'Clear' : 'Everyone'; $('link').hidden = !player.on.size; const h = player.on.size ? `#${player.tune}=` + IDS.filter(i => player.on.has(i)).join('.') : ' '; if (!document.body.classList.contains('intro') && !meeting()) history.replaceState(null, '', h === ' ' ? location.pathname + location.search : h); }
function put(id, on) { if (on === player.on.has(id)) return; on ? player.add(id) : player.drop(id); const a = actors[id]; if (a) a.join(on); }
function begin() { if (document.body.classList.contains('intro')) { const f = $('hello').contains(document.activeElement); document.body.classList.remove('intro'); $('hello').inert = true; $('desk').inert = $('tunes').inert = false; if (f) $('play').focus({ preventScroll: true }); } player.start(); }
function toggle(id, by) { const on = !player.on.has(id); put(id, on); if (on) begin(); sync(); if (on && actors[id]) { seats(actors[id]); if (near.k < .05) near.p.copy(actors[id].root.position); near.a = actors[id]; near.t = 0; } else if (near.a?.id === id) near.t = 9; if (by !== 'chip' || matchMedia('(hover: none)').matches) show(id, 1700); speak(`${name(id)} ${on ? 'joined' : 'left'}. ${count()}.`); }
let run = 0; function set(list) { const me = ++run; near.t = 9; begin(); IDS.filter(i => player.on.has(i) && !list.includes(i)).forEach(i => put(i, false)); const add = list.filter(i => !player.on.has(i)); add.forEach((id, k) => setTimeout(() => { if (me === run) { put(id, true); sync(); } }, calm.matches ? 0 : 120 * k)); sync(); speak(`${list.length ? list.map(name).join(', ') : 'Nobody'} in the song.`); }
let asked = null; const read = () => { const h = location.hash.match(/^#([a-z]+)=([a-z.]+)$/); if (!h || !SONGS[h[1]]) return null; player.tune = h[1]; const L = h[2].split('.').filter(i => PARTS[i]); return L.length ? [...new Set(L)] : null; };
if ((asked = read())) { $('title').textContent = 'Someone sent you a song.'; $('lead').textContent = `${asked.length} ${asked.length === 1 ? 'friend plays' : 'friends play'} in it. Press play, then change it as you like.`; $('go').textContent = 'Play the song'; }
const tunes = $('tunes'); for (const k of ['street', 'beach', 'slow']) { const l = document.createElement('label'), r = Object.assign(document.createElement('input'), { type: 'radio', name: 'tune', value: k, checked: k === player.tune }); r.onchange = () => { player.tune = k; if (!player.playing) { player.on.size ? (begin(), sync()) : set(START); } sync(); speak(`${SONGS[k].name}. ${count()}.`); }; l.append(r, Object.assign(document.createElement('span'), { textContent: SONGS[k].name })); tunes.append(l); }
$('go').onclick = () => set(asked || START); $('play').onclick = () => { if (player.playing) player.stop(); else { if (!player.on.size) return set(START); begin(); } sync(); };
let mixN = Math.floor(Math.random() * MIXES.length); $('mix').onclick = () => { mixN = (mixN + 1) % MIXES.length; set(MIXES[mixN]); }; $('every').onclick = () => set(player.on.size === IDS.length ? [] : IDS);
const soundUi = () => { $('sound').innerHTML = `<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="${player.loud ? 'M3 8v4h3l4 3V5L6 8zM13 7.5a4 4 0 0 1 0 5M15.5 5a7.5 7.5 0 0 1 0 10' : 'M3 8v4h3l4 3V5L6 8zM13.5 8l4 4M17.5 8l-4 4'}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${player.loud ? 'Sound on' : 'Sound off'}</span>`; }; soundUi();
$('sound').onclick = e => { player.loud = !player.loud; e.currentTarget.setAttribute('aria-pressed', player.loud); soundUi(); };
const copyText = $('link').innerHTML; $('link').onclick = async e => { const b = e.currentTarget, was = copyText; let ok = true; try { await navigator.clipboard.writeText(location.href); } catch { ok = false; } b.textContent = ok ? 'Link copied' : 'Use the address bar'; speak(b.textContent); setTimeout(() => { b.innerHTML = was; }, 2200); };
// the song waits while the record player is out of sight: another tab, further down the page, or a mascot on its own
$('down').onclick = e => { e.preventDefault(); $('all').scrollIntoView(); $('allT').focus({ preventScroll: true }); };   // without a new address, so the song link stays right
let slept = false; const pause = () => { const away = document.hidden || !shown || meeting(); if (away && player.playing) { player.stop(); slept = true; } else if (!away && slept) { slept = false; player.start(); } else return; sync(); };
document.addEventListener('visibilitychange', pause); addEventListener('meet', pause); addEventListener('met', pause); new IntersectionObserver(l => { shown = l.at(-1).intersectionRatio >= .05; pause(); }, { threshold: .05 }).observe(stage);

// ---------- touch ----------
const ray = new T.Raycaster(), m2 = new T.Vector2(); let held = null, moved = null;   // looking for what is under the pointer once per frame is enough
const spot = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / W * 2 - 1, 1 - (e.clientY - b.top) / H * 2]; };
const under = e => { m2.set(...spot(e)); ray.setFromCamera(m2, cam); const h = ray.intersectObjects(picks, false); const a = h.find(x => x.object.userData.actor), o = h[0]; return a && (a === o || a.distance < o.distance + .5) ? { actor: a.object.userData.actor } : o ? { what: o.object.userData.what } : {}; };
cv.addEventListener('pointerdown', e => { if (!e.isPrimary) return; held = { x: e.clientX, y: e.clientY, a: orb.to, moved: false }; try { cv.setPointerCapture(e.pointerId); } catch {} });
cv.addEventListener('pointermove', e => { [ptr.x, ptr.y] = spot(e); if (held) { const d = e.clientX - held.x; if (Math.hypot(d, e.clientY - held.y) > 7) held.moved = true; if (held.moved) { near.t = 9; orb.to = cl(held.a - d / W * 2.2, -.75, .75); cv.classList.add('held'); hide(); } return; } if (e.pointerType !== 'mouse') return; const was = moved; moved = e; if (was) return; requestAnimationFrame(() => { const e = moved; moved = null; if (held) return; const u = under(e); if (u.actor !== over) { if (over) hide(over.id); over = u.actor || null; if (over) show(over.id); } cv.classList.toggle('hit', !!(u.actor || /disc|horn|arm/.test(u.what || ''))); }); });
cv.addEventListener('pointerup', e => { if (!held) return; const was = held; held = null; cv.classList.remove('held'); if (was.moved) return; const u = under(e); if (u.actor) return toggle(u.actor.id, 'island'); if (u.what === 'horn') { honk = 1; $('mix').onclick(); } else if (/disc|arm/.test(u.what || '')) document.body.classList.contains('intro') ? $('go').click() : $('play').click(); });
cv.addEventListener('pointercancel', () => { held = null; cv.classList.remove('held'); }); cv.addEventListener('pointerleave', () => { if (over) hide(over.id); over = null; });

// ---------- start ----------
if (gl) {
  light(gl, scene); cv.addEventListener('webglcontextlost', e => { e.preventDefault(); document.body.classList.add('flat'); }); addEventListener('resize', size); size();
  // The page opens with a picture of the first moment (index.html, #pic). The live one takes its place when the record player and the first five are there.
  let n = 0, bad = 0; const w = $('wait'), said = () => { window.ready = n === IDS.length; w.textContent = n < IDS.length ? `${n} of 20 friends are here` : bad ? `${bad} could not come. You can still hear ${bad === 1 ? 'it' : 'them'}.` : ''; };
  const come = async (id, now) => { try { const g = await again(() => gltf.loadAsync(crowd(id))); await dress(g, id, 256); g.scene.traverse(o => { if (o.isMesh && !o.userData.face) [o.material].flat().forEach(matte); }); await settle(gl, g.scene, cam, scene); const a = actors[id] = new Actor(id, g); if (now) a.seen = 1; if (player.on.has(id)) a.join(true); } catch { bad++; } n++; said(); };
  try { const i = island(), five = START.map(id => come(id, true)); player.warm(); await i; await settle(gl, world, cam, scene); await Promise.all(five); ready = true; draw(0, 0); document.body.classList.add('there'); START.forEach((id, k) => actors[id]?.hello(.5 + (k * 2 % 5) * .28)); requestAnimationFrame(t => { t0 = t; loop(t); }); } catch { document.body.classList.add('flat'); }
  if (ready) { sky().catch(() => {}); const q = IDS.filter(i => !START.includes(i)); await Promise.all(Array.from({ length: 5 }, async () => { while (q.length) await come(q.shift()); })); }
  let turn = 0; setInterval(() => { if (document.body.classList.contains('intro') && !document.hidden && shown) actors[START[turn++ % 5]]?.hello(); }, 3800);   // until the record plays, somebody waves now and then
}
if (new URLSearchParams(location.search).has('t')) window.song = { near, scene, clouds, draw, aim, sizes: () => ({ off, offY, dist }), player, actors, cam, gl, parts, W: () => [W, H] };   // for the checks only
