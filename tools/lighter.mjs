// Lighter copies of the mascots for the pages where all twenty stand together (docs/models/m). Pictures, bones, clips and names stay as they are.
// Run: node tools/lighter.mjs <folder with node_modules/@gltf-transform and meshoptimizer> [part of the shapes to keep]
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import path from 'path';
const [, , lib, keep = '.22'] = process.argv, req = createRequire(path.resolve(lib, 'x.js')), get = async n => { const m = await import(pathToFileURL(req.resolve(n))); return m.default && !m.NodeIO && !m.simplifyPrimitive && !m.MeshoptSimplifier && !m.ALL_EXTENSIONS ? m.default : m; };
const { NodeIO } = await get('@gltf-transform/core'), { ALL_EXTENSIONS } = await get('@gltf-transform/extensions'), F = await get('@gltf-transform/functions'), M = await get('meshoptimizer');
await Promise.all([M.MeshoptDecoder.ready, M.MeshoptEncoder.ready, M.MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': M.MeshoptDecoder, 'meshopt.encoder': M.MeshoptEncoder });
const root = path.resolve(import.meta.dirname, '../docs/models'), tris = d => d.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((n, p) => n + p.getIndices().getCount() / 3, 0);
let A = 0, B = 0; fs.mkdirSync(root + '/m', { recursive: true });
for (const f of fs.readdirSync(root + '/s').filter(f => f.endsWith('.glb'))) {
  const d = await io.read(`${root}/s/${f}`), a = tris(d), names = d.getRoot().listTextures().length;
  await d.transform(F.dequantize(), F.weld());
  for (const m of d.getRoot().listMeshes()) for (const p of m.listPrimitives()) if (p.getIndices().getCount() > 2400) F.simplifyPrimitive(p, { simplifier: M.MeshoptSimplifier, ratio: +keep, error: .004, lockBorder: false });
  await d.transform(F.prune({ keepAttributes: true, keepLeaves: true, keepExtras: true, keepSolidTextures: true, propertyTypes: ['Accessor'] }), F.meshopt({ encoder: M.MeshoptEncoder, level: 'medium' }));
  if (d.getRoot().listTextures().length !== names) throw new Error('pictures changed in ' + f);
  await io.write(`${root}/m/${f}`, d); const b = tris(d); A += a; B += b; console.log(f, a, '→', b, Math.round(fs.statSync(`${root}/s/${f}`).size / 1024), '→', Math.round(fs.statSync(`${root}/m/${f}`).size / 1024), 'KB');
}
console.log('all', A, '→', B);
