// Finishes the sheet tools/plates.html draws: fills the small marks inside each face, softens the edge by a pixel, keeps the given faces from the sheet in use.
// Run: node tools/plates.cjs <folder with node_modules/sharp> <sheet.png> [ids to keep from docs/img/plates.webp]
const path = require('path'), sh = require(require.resolve('sharp', { paths: [path.resolve(process.argv[2])] })), out = path.resolve(__dirname, '../docs/img/plates.webp');
const ORDER = 'pixi flare minty chroma zipp bouncy aqua ember byte nex orbit tally cloudy shelly wisy lumi glitch prism chaos nova'.split(' '), keep = (process.argv[4] || '').split(','), W = 1280, H = 1024, N = 256;
const alpha = async f => { const { data } = await sh(f).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true }); return Uint8Array.from(data); };
(async () => {
  const a = await alpha(process.argv[3]), old = await alpha(await require('fs').promises.readFile(out)), res = Buffer.alloc(W * H * 4, 255);
  ORDER.forEach((id, i) => { const X = i % 5 * N, Y = (i / 5 | 0) * N, at = (x, y) => (Y + y) * W + X + x;
    if (!keep.includes(id) && id !== 'wisy') { // wisy's holes are its glasses and beak
      const seen = new Uint8Array(N * N), st = [[0, 0]]; while (st.length) { const [x, y] = st.pop(); if (x < 0 || y < 0 || x >= N || y >= N || seen[y * N + x] || a[at(x, y)]) continue; seen[y * N + x] = 1; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!seen[y * N + x]) a[at(x, y)] = 255; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v; if (keep.includes(id)) v = old[at(x, y)]; else { let n = 0, w = 0; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) if (x + p >= 0 && y + q >= 0 && x + p < N && y + q < N) { const k = (2 - Math.abs(p)) * (2 - Math.abs(q)); n += a[at(x + p, y + q)] * k; w += k; } v = Math.round(n / w); } res[at(x, y) * 4 + 3] = v; } });
  await sh(res, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 90, alphaQuality: 100 }).toFile(out);
})();
