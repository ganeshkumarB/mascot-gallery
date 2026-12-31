# Mascot Gallery

Twenty mascots on one page. First a record player: tap a mascot and its sound joins the song. Below it: a sheet of twenty stamps, one for each mascot, postmarked once you have met it, four moments in a product, nine feelings. Click any mascot there to open it alone, with its feelings, actions and friends.

- `docs/` is the live page (GitHub Pages serves it as it is). Run: `python3 -m http.server 8841 -d docs`.
- `docs/index.html` the page, `song.js` the island, `band.js` the three songs, `below.js` the sections under it, `meet.js` one mascot alone, `cast.js` names, powers and lines, `kit.js` shared loading.
- The house was taken out on 2026-12-27 (last version: commit 7f20502). `docs/house.html` only forwards old links; `/#living` goes to all twenty, `/#lumi` opens Lumi. Song links look like `/#beach=lumi.minty`.
- The record player loads `docs/models/m` (a quarter of the shapes, made by `tools/lighter.mjs`); the sections and the single view load `docs/models/s`, then the sharp pictures in `docs/models/t` on computers.
- `docs/models/l` and `docs/models/s` are lighter mascots for computers and phones; `l` is no longer loaded, `t` was taken out of it. The full-size originals are not in this repo.
- The mascots are edition 2.5 (2026-12-31). For a new edition: `tools/lean.cjs`, `tools/lighter.mjs`, `tools/open.mjs`, then `tools/plates.html` + `tools/plates.cjs` (face edges) and `tools/stills.html` (still pictures), and the first view `img/first-wide.webp` + `first-tall.webp` (the live scene with only the first five, no clouds, `?t` and reduced motion); raise `V` in `kit.js` and `?v=2.5` in `faces.js` and `below.js`.
- `docs/get/<id>.glb` are the files people download from the single view (made by `tools/open.mjs`). The picture is drawn in the browser by `photograph` in `meet.js`.
- `tools/` still holds the Blender scripts of the old house. They need the original models, so they do not run from this repo alone.
- Raise `?v=` in `docs/index.html` and in the scripts' imports when a file changes.
- Other sites link here through https://ganeshuxcraft.in/mascots/, which forwards to this page.

The pictures on the stamps are drawn from the models: `node tools/stamps.mjs` writes `docs/img/stamp`.
