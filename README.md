# Mascot Gallery

Twenty mascots in one house: open a room, meet who lives there, see them at work in a product.

- `docs/` is the live page (GitHub Pages serves it as it is). Run: `python3 -m http.server 8841 -d docs`.
- `docs/app.js` the house, `below.js` the page under it, `cast.js` names, powers, lines and rooms, `kit.js` shared loading.
- Loading order: everyone starts with the small pictures (`docs/models/s`), so the house and all twenty show sooner. On computers the sharp ones (`docs/models/t`, and the room pictures in `docs/models`) replace them when a room is opened.
- `docs/models/l` and `docs/models/s` are lighter mascots for computers and phones; `l` is no longer loaded, `t` was taken out of it. The full-size originals are not in this repo.
- `tools/` holds the Blender scripts for the house. They need the original models, so they do not run from this repo alone.
- Raise `?v=` in `docs/index.html` when a file changes.
- Other sites link here through https://ganeshuxcraft.in/mascots/, which forwards to this page.
