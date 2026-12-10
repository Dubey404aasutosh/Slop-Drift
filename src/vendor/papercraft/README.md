# papercraft kit (vendored)

These files come from the papercraft agent skill, github.com/xikhar/papercraft, version 0.7.0 (MIT, see `LICENSE`;
copyright kept). They are vendored as-is:

- `paperkit-3d.js`, `paperkit-2d.js`, `paper-motion.js`, `paper-life.js`, `paper-sound.js`, `paper-music.js`: the
  skill's `assets/lib/` files, unchanged.
- `countryside.js`: the skill's `assets/examples/countryside.js` (worked examples of prints), unchanged apart from its
  import path (`../lib/paperkit-2d.js` became `./paperkit-2d.js`).

They import `three`, which resolves through Vite and the import map in `index.html`. Do not edit them here: Paper
Vale's own pieces live in `src/render/paperPrints.js` and `src/render/PaperScene.js`.
