# Plot models (three.js)

`salaya.js` = what stands where (metres) · `kit.js` = geometry, trees, materials · `viewer.js` = light, camera, change-over · `main.js` = the page section · `sites.js` = one entry per plot.

Rebuild after a change:

1. `npm i --prefix _src/land3d --no-save three@0.188.0 esbuild` (first time only, not committed)
2. `node _src/land3d/build.mjs` → `assets/land3d.js`
3. Buildings or trees moved? `python3 _src/land3d/bake/ao.py salaya` (soft shading), then `python3 _src/build.py`
4. Look changed? `python3 _src/land3d/bake/stills.py salaya` (pictures shown before the model starts, and on the idea cards)
5. `python3 _src/build.py`

`bake/ground_salaya.py` turns the owner's drone photo into the ground texture. Heights are estimates from photos; positions come from the Department of Lands outline and the satellite view.
