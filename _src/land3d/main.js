/* Section controller: loads one plot model into <section class="l3d" data-l3d="slug"> */
import { PlotViewer } from './viewer.js';
import { SITES } from './sites.js';

const $ = (r, q) => r.querySelector(q), $$ = (r, q) => [].slice.call(r.querySelectorAll(q)), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const hhmm = (h) => { const m = Math.round(h * 60 / 5) * 5; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };

function mount(sec, o = {}) {
  const site = SITES[sec.getAttribute('data-l3d')]; if (!site || sec.__l3d) return !!site;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = Math.min(screen.width, screen.height) < 700, box = $(sec, '.l3d-view'), space = $(sec, '.l3d-space');
  const canvas = document.createElement('canvas'); canvas.className = 'l3d-canvas'; canvas.setAttribute('aria-hidden', 'true'); box.insertBefore(canvas, $(sec, '.l3d-labels'));
  const ver = sec.getAttribute('data-ver'), range = $(sec, '.l3d-range'), clock = $(sec, '.l3d-clock');
  let v; const S = { ...site, aoFile: (k) => site.aoFile(k) + '?v=' + ver, splat: site.splat + '?v=' + ver };
  try {
    v = new PlotViewer({ canvas, root: box, site: S, assets: '/assets/land3d/', shadow: small ? 2048 : 4096, still: calm || o.still, keep: o.keep, date: o.date, onReady: ready,
      onTone: (t) => { sec.style.setProperty('--a', t.top); sec.style.setProperty('--b', t.bottom); sec.classList.toggle('is-night', t.dark); } });
  } catch (e) { canvas.remove(); return false; }
  sec.__l3d = v; canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); sec.classList.remove('is-live'); });

  /* ── drawing ── */
  let raf = 0, last = 0, seen = false, on = false, dpr = Math.min(devicePixelRatio || 1, 2), slow = 0, cnt = 0, lastTouch = -1e9, intro = calm || o.still ? 1 : 0, hour = 9;
  const START = 6.45, req = () => { if (!raf && on) raf = requestAnimationFrame(tick); };
  v.onNeed = req; v.setTime(intro ? hour : START); v.lineAt(intro); sync();
  function tick(now) {
    raf = 0; if (!on) return; const gap = now - last; if (!calm && intro >= 1 && now - lastTouch > 9000 && !v.go && !v.tr && gap < 30) { req(); return; }     // nobody is touching it: 30 pictures a second are plenty
    const dt = clamp(gap / 1000, 0.001, 0.12); last = now;
    if (seen && intro < 1) { intro = Math.min(1, intro + dt / 3); const k = 1 - (1 - intro) ** 3; v.setTime(START + (hour - START) * k); v.lineAt(Math.min(1, intro * 1.25)); sync(); }
    const busy = v.frame(dt, !calm); if (gap < 200 && ++cnt > 12) { slow += gap; if (cnt === 60) { if (slow / 48 > (now - lastTouch > 9000 ? 46 : 27) && dpr > 1) { dpr = Math.max(1, dpr * 0.8); size(); } cnt = 0; slow = 0; } }
    if (busy || v.need || intro < 1) req();
  }
  function size() { const b = box.getBoundingClientRect(), f = space.getBoundingClientRect(); if (b.width < 10 || b.height < 10) return; const side = f.left - b.left > 60, w = f.width, more = side ? Math.min(w * 0.26, Math.max(0, 780 - w) * 0.55) : 0; v.resize(Math.round(b.width), Math.round(b.height), dpr, { wide: side, x0: f.left - b.left - (side ? 12 : 0), y0: f.top - b.top + (side ? 26 : 0), x1: f.right - b.left + more, y1: f.bottom - b.top - (side ? 34 : 0) }); }   // text beside the model: keep it clear, let a narrow stage run off the right edge
  function ready() { v.frame(0, false); sec.classList.add('is-live'); if (o.still) return; let i = 1; const next = () => { if (i < site.keys.length) { v.ensure(i); v.loadAO(i); i++; setTimeout(idle, 350); } }, idle = () => ('requestIdleCallback' in window ? requestIdleCallback(next, { timeout: 1500 }) : next()); setTimeout(idle, 3200); }
  new ResizeObserver(() => { size(); req(); }).observe(box); size();
  new IntersectionObserver((es) => { on = es[es.length - 1].isIntersecting; last = performance.now(); cnt = 0; slow = 0; if (on) req(); }, { rootMargin: '80px' }).observe(box);
  new IntersectionObserver((es, x) => { if (es[es.length - 1].isIntersecting) { seen = true; x.disconnect(); req(); } }, { threshold: 0.35 }).observe(box);
  document.addEventListener('visibilitychange', () => { last = performance.now(); req(); });

  /* ── controls ── */
  function sync() { if (range) { range.value = v.t; range.style.setProperty('--p', (v.t - range.min) / (range.max - range.min) * 100 + '%'); range.setAttribute('aria-valuetext', hhmm(v.t)); } if (clock) clock.textContent = hhmm(v.t); }
  const tabs = $$(sec, '.l3d-tab'), caps = $$(sec, '.l3d-cap');
  function pick(k) { const i = site.keys.indexOf(k); if (i < 0) return; tabs.forEach((t) => { const y = t.getAttribute('data-mode') === k; t.classList.toggle('on', y); t.setAttribute('aria-selected', y ? 'true' : 'false'); }); caps.forEach((c) => c.classList.toggle('on', c.getAttribute('data-mode') === k)); touch(); v.show(i, calm); req(); }
  sec.pick = pick; const touch = () => { lastTouch = performance.now(); }, mine = () => { v.touched = true; v.auto = false; if (intro < 1) { intro = 1; v.lineAt(1); } v.go = null; touch(); };
  tabs.forEach((t, i) => { t.addEventListener('click', () => pick(t.getAttribute('data-mode'))); t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n.getAttribute('data-mode')); } }); });
  if (range) range.addEventListener('input', () => { if (intro < 1) { intro = 1; v.lineAt(1); } touch(); v.setTime(+range.value); sync(); req(); });
  const act = { dims: (b) => { const y = !v.dims; v.setDims(y); b.classList.toggle('on', y); b.setAttribute('aria-pressed', y ? 'true' : 'false'); sec.classList.toggle('has-dims', y); }, in: () => zoom(1.5), out: () => zoom(1 / 1.5), full: () => full(!sec.classList.contains('is-full')) };
  $$(sec, '[data-act]').forEach((b) => b.addEventListener('click', () => { act[b.getAttribute('data-act')](b); touch(); req(); }));
  function zoom(k, at) { mine(); const z = clamp(v.zoom * k, 0.8, 7), home = z < 1.12; v.fly({ th: v.th, ph: v.ph, zoom: home ? 1 : z, x: home ? 0 : at ? at.x : v.tgt.x, z: home ? 0 : at ? at.z : v.tgt.z }, 0.7); req(); }

  /* ── hands ── */
  const P = new Map(); let mid = null, moved = 0, tap = null;
  const centre = () => { const a = [...P.values()], x = a.reduce((s, p) => s + p.x, 0) / a.length, y = a.reduce((s, p) => s + p.y, 0) / a.length; return { x, y, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }; };
  box.addEventListener('pointerdown', (e) => { if (e.target.closest('button,a,input')) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 1) moved = 0; mid = centre(); v.drag = true; v.vx = 0; try { box.setPointerCapture(e.pointerId); } catch (_) { /* gone already */ } });
  box.addEventListener('pointermove', (e) => {
    if (!P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); const c = centre(), dx = c.x - mid.x, dy = c.y - mid.y; moved += Math.abs(dx) + Math.abs(dy) + Math.abs(c.d - mid.d); if (moved < 5) { mid = c; return; }
    if (!v.touched) { v.th += v.swA; v.sway = v.swA = 0; mine(); } touch();
    if (P.size === 1 && (e.buttons & 2 || e.shiftKey)) { const k = v.base.d / v.zoom * 0.00062, s = Math.sin(v.th), q = Math.cos(v.th); v.tgt.x = clamp(v.tgt.x - (dx * q + dy * s) * k, -140, 140); v.tgt.z = clamp(v.tgt.z + (dx * s - dy * q) * k, -140, 140); }
    else {
      const w = Math.max(320, Math.min(v.w, 1100)), r = -dx / w * 3.4; v.th += r; const now = performance.now(), t = Math.max(8, now - (mid.t || now - 16)); v.vx = v.vx * 0.6 + r / t * 1000 * 0.4;
      if (e.pointerType === 'mouse' || P.size > 1 || sec.classList.contains('is-full')) v.ph = clamp(v.ph - dy / 520, 0.12, 1.3);
      if (P.size > 1 && mid.d) v.zoom = clamp(v.zoom * c.d / mid.d, 0.8, 7);
    }
    mid = c; mid.t = performance.now(); req();
  });
  const up = (e) => {
    if (!P.delete(e.pointerId)) return; mid = P.size ? centre() : null; v.drag = P.size > 0; if (mid && performance.now() - (mid.t || 0) > 90) v.vx = 0;
    if (!P.size && e.type === 'pointerup' && moved < 5) { const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, now = performance.now(); if (tap && now - tap.t < 340 && Math.hypot(tap.x - x, tap.y - y) < 26) { tap = null; const g = v.pick(x, y); if (v.zoom > 1.7) zoom(0.01); else if (g && Math.hypot(g.x, g.z) < site.PLOT.R) zoom(2.5 / v.zoom, g); } else tap = { t: now, x, y }; } else if (moved >= 5) tap = null;
    if (Math.abs(v.vx) > 3) v.vx = 3 * Math.sign(v.vx); req();
  };
  ['pointerup', 'pointercancel'].forEach((t) => box.addEventListener(t, up)); box.addEventListener('contextmenu', (e) => e.preventDefault()); ['gesturestart', 'gesturechange'].forEach((t) => box.addEventListener(t, (e) => e.preventDefault()));
  box.addEventListener('wheel', (e) => { if (!(e.ctrlKey || e.metaKey || sec.classList.contains('is-full'))) return; e.preventDefault(); mine(); v.zoom = clamp(v.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), 0.8, 7); if (v.zoom < 1) v.tgt.multiplyScalar(0.9); req(); }, { passive: false });
  box.addEventListener('keydown', (e) => { const k = { ArrowLeft: [0.14, 0, 1], ArrowRight: [-0.14, 0, 1], ArrowUp: [0, -0.08, 1], ArrowDown: [0, 0.08, 1], '+': [0, 0, 1.3], '=': [0, 0, 1.3], '-': [0, 0, 1 / 1.3] }[e.key]; if (!k) return; e.preventDefault(); mine(); v.th += k[0]; v.ph = clamp(v.ph + k[1], 0.12, 1.3); v.zoom = clamp(v.zoom * k[2], 0.8, 7); req(); });

  /* ── full screen (a plain fixed layer: works on every phone) ── */
  let back = false;
  function full(y, pop) {
    if (y === sec.classList.contains('is-full')) return; sec.classList.toggle('is-full', y); document.documentElement.classList.toggle('l3d-lock', y);
    if (y) { sec.style.setProperty('--was', sec.offsetHeight + 'px'); history.pushState({ l3d: 1 }, ''); back = true; } else if (back && !pop) { back = false; history.back(); } else back = false;
    size(); req();
  }
  addEventListener('popstate', () => { if (sec.classList.contains('is-full')) full(false, true); }); addEventListener('keydown', (e) => { if (e.key === 'Escape') full(false); });
  return true;
}
window.SukmartLand3D = { mount };
