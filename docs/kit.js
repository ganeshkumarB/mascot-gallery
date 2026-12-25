// Shared by the house and the sections under it: loading a mascot and giving it the matte look. The files are never changed.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from './lib/meshopt_decoder.module.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';
export const SMALL = Math.min(screen.width, screen.height) < 600;   // phones get smaller pictures
export const mascot = id => `models/s/${id}.glb`;   // everyone starts with the small pictures, computers get the sharp ones when a mascot is close (sharpen)
export const again = f => f().catch(() => new Promise(r => setTimeout(r, 400)).then(f));
export const gltf = new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('lib/draco/')).setMeshoptDecoder(MeshoptDecoder);
const pics = new T.ImageLoader(), swap = async (t, url) => { const im = await again(() => pics.loadAsync(url)); await im.decode?.().catch(() => {}); t.dispose(); t.image = im; t.needsUpdate = true; };
export { swap };
export async function sharpen(g, id) {   // g = the loaded file. Shapes and colours are the same, only the pictures are finer
  if (SMALL || g.sharp) return; g.sharp = true; const found = new Map();
  g.scene.traverse(o => { if (o.isMesh) for (const m of [o.material].flat()) for (const k in m) if (m[k]?.isTexture) { const i = g.parser.associations.get(m[k])?.textures; if (i !== undefined) found.set(m[k], g.parser.json.textures[i].extensions.EXT_texture_webp.source); } });
  await Promise.all([...found].map(([t, i]) => swap(t, `models/t/${id}-${i}.webp`))).catch(() => { g.sharp = false; });
}
export const matte = m => { if (/_fx|_glow/.test(m.name)) return; const eye = /eye/i.test(m.name); m.roughness = eye ? .3 : 1; m.roughnessMap = null; m.metalness = 0; if (m.isMeshPhysicalMaterial) { m.clearcoat = eye ? .35 : 0; m.sheen = 0; m.specularIntensity = eye ? .8 : .25; } m.needsUpdate = true; };
export function light(gl, scene, blur = .05) {
  gl.toneMapping = T.NeutralToneMapping; const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(new RoomEnvironment(), blur).texture; scene.environmentIntensity = .5;
  const key = new T.DirectionalLight('#ffeedd', 2.0); key.position.set(-6, 9, 11); scene.add(key, new T.HemisphereLight('#ffffff', '#ffe6cf', 1.1));
}
