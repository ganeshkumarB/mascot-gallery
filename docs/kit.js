// Shared by the record player, the sections under it and the view of one mascot: loading a mascot and giving it the matte look. The files are never changed.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from './lib/meshopt_decoder.module.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';
export const SMALL = Math.min(screen.width, screen.height) < 600;   // phones get smaller pictures
const V = '?v=2.5';   // the edition of the mascots. Raise it when the files change, so nobody keeps old copies
export const mascot = id => `models/s/${id}.glb${V}`;   // everyone starts with the small pictures, computers get the sharp ones when a mascot is close (sharpen)
export const crowd = id => `models/m/${id}.glb${V}`;   // the same with a quarter of the shapes, for when all twenty stand together (tools/lighter.mjs)
export const again = f => f().catch(() => new Promise(r => setTimeout(r, 400)).then(f));
export const gltf = new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('lib/draco/')).setMeshoptDecoder(MeshoptDecoder);
// ---------- nothing here may hold up a frame ----------
// Drawing cost grows with the number of points on the screen: past about 4.2 million nobody sees the difference, but the page stops being smooth.
export const points = (w, h) => Math.min(devicePixelRatio, 2, Math.max(1, Math.sqrt(4.2e6 / Math.max(1, w * h))));
const beat = () => new Promise(r => { const t = setTimeout(r, 80); requestAnimationFrame(() => { clearTimeout(t); r(); }); });   // the next frame, or soon after in a hidden tab
const pics = new T.ImageLoader();
export async function photo(url) {   // a picture that is unpacked away from the page's own work
  if (self.createImageBitmap) try { const r = await fetch(url); if (r.ok) return await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch {}
  const im = await again(() => pics.loadAsync(url)); await im.decode?.().catch(() => {}); return im;
}
export const swap = async (t, url) => { const im = await photo(url); t.dispose(); t.image = im; t.needsUpdate = true; };
// Gets a loaded thing ready before it is shown: its materials are prepared in the background and its pictures go up one per frame. One thing at a time.
let line = Promise.resolve();
export const settle = (gl, root, cam, scene) => line = line.catch(() => {}).then(async () => {
  const maps = new Set(); root.traverse(o => { if (!o.isMesh) return; if (o.isSkinnedMesh) o.boundingSphere ??= new T.Sphere(new T.Vector3(0, .7, 0), 1.2);   // three would measure every point of it, and these are always drawn anyway
    for (const m of [o.material].flat()) for (const k in m) if (m[k]?.isTexture) maps.add(m[k]); });
  await Promise.race([gl.compileAsync(root, cam, scene).catch(() => {}), new Promise(r => setTimeout(r, 4000))]);
  for (const t of maps) { gl.initTexture(t); await beat(); }
});
export async function sharpen(g, id) {   // g = the loaded file. Shapes and colours are the same, only the pictures are finer
  if (SMALL || g.sharp) return; g.sharp = true; const found = new Map();
  g.scene.traverse(o => { if (o.isMesh) for (const m of [o.material].flat()) for (const k in m) if (m[k]?.isTexture) { const i = g.parser.associations.get(m[k])?.textures; if (i !== undefined) found.set(m[k], g.parser.json.textures[i].extensions.EXT_texture_webp.source); } });
  await Promise.all([...found].map(([t, i]) => swap(t, `models/t/${id}-${i}.webp${V}`))).catch(() => { g.sharp = false; });
}
export const matte = m => { if (/_fx|_glow/.test(m.name)) return; const eye = /eye/i.test(m.name); m.roughness = eye ? .3 : 1; m.roughnessMap = null; m.metalness = 0; if (m.isMeshPhysicalMaterial) { m.clearcoat = eye ? .35 : 0; m.sheen = 0; m.specularIntensity = eye ? .8 : .25; } m.needsUpdate = true; };
// Since edition 2.5 one hand holds something (Wisy the left, the others the right). Raised as high as an empty hand it would go into the head, so past shoulder height that arm turns only a part of the way.
// b = the upper arm, root = the group the mascot stands in, side = 1 or -1 (which side of the root the arm is on), v = how far to raise it, in radians
const dq = new T.Quaternion(), dv = new T.Vector3();
export function raise(id, k, b, root, side, v) {
  if (k !== (id === 'wisy' ? 'L' : 'R') || v <= 0) return v;
  dv.set(0, 1, 0).applyQuaternion(b.getWorldQuaternion(dq)).applyQuaternion(root.getWorldQuaternion(dq).invert()); const now = Math.atan2(dv.y, dv.x * side), free = Math.max(0, -.1 - now); return v <= free ? v : free + (v - free) * .28;
}
export function light(gl, scene, blur = .05) {
  gl.toneMapping = T.NeutralToneMapping; const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), blur).texture; scene.environmentIntensity = .5;
  const key = new T.DirectionalLight('#ffeedd', 2.0); key.position.set(-6, 9, 11); scene.add(key, new T.HemisphereLight('#ffffff', '#ffe6cf', 1.1));
}
