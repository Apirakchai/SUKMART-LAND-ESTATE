import { PlotViewer } from '../viewer.js';
import { heights } from './heights.js';
import { SITES } from '../sites.js';
window.bake = (slug, i, N) => { const v = window.v || (window.v = new PlotViewer({ canvas: document.getElementById('c'), site: SITES[slug], assets: '', noAO: true, still: true, shadow: 256 })); const o = heights(v, i, N), e = (a) => { const b = new Uint8Array(a.buffer); let s = ''; for (let k = 0; k < b.length; k += 32768) s += String.fromCharCode.apply(null, b.subarray(k, k + 32768)); return btoa(s); }; return { key: v.site.keys[i], solid: e(o.solid), tree: e(o.tree) }; };
/* one framed picture: o = {i, t, th, ph, zoom, x, z} */
window.still = (slug, o, w, h) => new Promise((ok) => {
  const c = document.getElementById('c'); c.style.cssText = `display:block;width:${w}px;height:${h}px`; const v = window.s || (window.s = new PlotViewer({ canvas: c, site: SITES[slug], assets: '/assets/land3d/', still: true, shadow: 4096, keep: true, date: new Date(2026, 11, 27) }));
  v.resize(w, h, 1); const go = () => { v.show(o.i, true); v.setTime(o.t); v.lineAt(1); v.th = o.th; v.ph = o.ph; v.zoom = o.zoom || 1; v.tgt.set(o.x || 0, 0, o.z || 0); v.r.shadowMap.needsUpdate = true; v.frame(0, false); v.frame(0, false); ok(c.toDataURL('image/png')); };
  setTimeout(() => v.loadAO(o.i, () => setTimeout(go, 120)), 400);
});
window.keys = (slug) => SITES[slug].keys; window.rect = (slug) => SITES[slug].aoRect; window.ready = true;
