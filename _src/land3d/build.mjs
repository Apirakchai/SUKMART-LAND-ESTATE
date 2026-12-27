/* node _src/land3d/build.mjs            → assets/land3d.js (one lazily loaded file, three.js included)
   needs:  npm i --no-save three@0.188.0 esbuild   (anywhere; NODE_PATH or _src/land3d/node_modules) */
import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const mods = [path.join(here, 'node_modules'), ...(process.env.NODE_PATH || '').split(':').filter(Boolean), '/home/claude/l3d/node_modules'];
const { build } = await import(createRequire(import.meta.url).resolve('esbuild', { paths: mods.map((m) => path.dirname(m)) }));
const r = await build({ entryPoints: [arg('entry', path.join(here, 'main.js'))], outfile: arg('out', path.join(here, '../../assets/land3d.js')), bundle: true, minify: !process.argv.includes('--dev'), format: 'iife', target: 'es2020', nodePaths: mods, legalComments: 'none', banner: { js: '/* land3d — plot models. Includes three.js r188 (MIT, threejs.org) */' }, metafile: true, logLevel: 'warning' });
const [f, m] = Object.entries(r.metafile.outputs)[0]; console.log(f, Math.round(m.bytes / 1024), 'KB');
