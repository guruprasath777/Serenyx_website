# Web logo

`serenyx-logo.svg` is the current logo as vectors: the eagle is traced from
`../serenyx-logo-2026.jpg`, the wordmark is redrawn as exact geometry.

The site draws the logo from the same paths in `src/data/logo.js`, where the
eagle is split into feather groups so it can be animated. After a logo redraw,
update both, plus `public/favicon.svg`.

`serenyx-eagle.png` and `serenyx-wordmark.png` are the previous logo. Nothing
imports them any more.
