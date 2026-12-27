# Plot models (three.js)

One file per plot says what stands where, in plan metres (east, north): `salaya.js`, `farm1.js`, `farm3.js`, `kanchanaburi.js`, `phetchabun.js`. Each exports `OUTLINE`, `PLOT` (centre, radius of the round model, latitude/longitude for the sun), `context(k)` (the ivory surroundings) and one function per state (`now`, then the ideas).
`home.js` puts all five on one table for the front page, at one scale, with the same `now` functions.

`kit.js` = geometry, trees, materials · `pieces.js` = houses, farm buildings, surroundings to reuse · `viewer.js` = light, camera, change-over, labels · `main.js` = the page section and its controls · `sites.js` = one entry per plot (states, camera views). The words around a model are in `_src/model3d.py`.

Rebuild after a change:

1. `npm i --prefix _src/land3d --no-save three@0.188.0 esbuild` (first time only, not committed)
2. `node _src/land3d/build.mjs` → `assets/land3d.js`
3. Buildings or trees moved? `python3 _src/land3d/bake/ao.py <plot>` (soft shading), then `python3 _src/build.py`. For `phetchabun` and `home` put `N=2048 OUT=1280` in front. A change to any plot's `now` also changes `home`.
4. Look changed? `python3 _src/land3d/bake/stills.py <plot>` (pictures shown before the model starts, and on the idea cards); `home` works too
5. `python3 _src/build.py`

`bake/ground_salaya.py` turns the owner's drone photo into the ground texture of that plot. Heights are estimates from photos. Positions come from the outline in `_src/land/<plot>.json`, the satellite view and the owner's drone photos brought to the same scale. Tree types with `lo-`/`xlo-` in front are lighter, for large plots.

## Vertical clips for posting

`python3 _src/land3d/clip/film.py <folder> salaya farm1 farm3 kanchanaburi phetchabun` films one 14.5-second 1080 x 1920 clip per plot from the same model: morning on the land as it is, two ideas, evening with the lights on. The words, prices and chosen ideas stand at the top of `clip/clip.html`; change a price there too when it changes on the site. Everything to read stays clear of the buttons that TikTok, Reels and Shorts lay over a video. Check a few moments first with `--look 0,2.6,6.8,9.9,13.9`.
