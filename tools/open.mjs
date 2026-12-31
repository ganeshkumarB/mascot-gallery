// The files people download (docs/get/<id>.glb): the full mascots with nothing packed, so Blender and other 3D programs open them. Shapes, bones, clips and pictures stay as they are.
// Run: node tools/open.mjs <folder with node_modules/@gltf-transform and meshoptimizer> <folder with <id>_web_v2.1.glb> [ids]
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import path from 'path';
const [, , lib, from, only] = process.argv, req = createRequire(path.resolve(lib, 'x.js')), get = n => import(pathToFileURL(req.resolve(n))).then(m => m.NodeIO || m.ALL_EXTENSIONS || m.dequantize || m.MeshoptDecoder ? m : m.default);
const { NodeIO } = await get('@gltf-transform/core'), { ALL_EXTENSIONS } = await get('@gltf-transform/extensions'), F = await get('@gltf-transform/functions'), M = await get('meshoptimizer'); await M.MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': M.MeshoptDecoder }), out = path.resolve(import.meta.dirname, '../docs/get'); fs.mkdirSync(out, { recursive: true }); let sum = 0;
for (const f of fs.readdirSync(from).filter(f => f.endsWith('.glb') && (!only || only.split(',').includes(f.split('_')[0])))) {
  const id = f.split('_')[0], d = await io.read(path.join(from, f)), r = d.getRoot(), n = () => [r.listAnimations().length, r.listTextures().length, r.listMeshes().length].join(), a = n();
  await d.transform(F.dequantize(), F.resample(), F.dedup());
  for (const e of r.listExtensionsUsed()) if (/meshopt|quantization/.test(e.extensionName)) e.dispose();
  if (n() !== a) throw new Error(`${id} lost something: ${a} -> ${n()}`); await io.write(`${out}/${id}.glb`, d); const k = fs.statSync(`${out}/${id}.glb`).size; sum += k; console.log(id, a, (k / 1e6).toFixed(2) + ' MB', r.listExtensionsUsed().map(e => e.extensionName).join());
}
console.log('all', (sum / 1e6).toFixed(1), 'MB');
