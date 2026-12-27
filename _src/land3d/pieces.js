/* Reusable pieces for every plot: plane geometry, cars, pools, pavilions, houses, farm buildings. */
import { C, LEAF, rng } from './kit.js';

/* ───────── helpers ───────── */
export function inPoly(P, x, y) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
export function segDist(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
export const lineDist = (p, L, closed) => { let m = 1e9; for (let i = 0; i < L.length - (closed ? 0 : 1); i++) m = Math.min(m, segDist(p, L[i], L[(i + 1) % L.length])); return m; };
export function scatter(r, box, n, minD, ok) {
  const out = []; let tries = 0;
  while (out.length < n && tries++ < n * 40) { const p = [r.r(box[0], box[2]), r.r(box[1], box[3])]; if (!ok(p)) continue; if (out.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < minD)) continue; out.push(p); }
  return out;
}
export function along(L, step, off = 0, from = 0) {
  const out = []; let carry = from;
  for (let i = 0; i < L.length - 1; i++) {
    const [a, b] = [L[i], L[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / len, dy = (b[1] - a[1]) / len;
    let t = carry; for (; t < len; t += step) out.push([a[0] + dx * t - dy * off, a[1] + dy * t + dx * off, dx, dy]); carry = t - len;
  }
  return out;
}
export const blob = (cx, cy, rx, ry, seed = 1, n = 30, wob = 0.16) => { const r = rng(seed), a = r() * 6, b = r() * 6; return Array.from({ length: n }, (_, i) => { const t = i / n * Math.PI * 2, k = 1 + wob * Math.sin(2 * t + a) + wob * 0.6 * Math.sin(3 * t + b); return [cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k]; }); };
export const circle = (cx, cy, r, n = 36) => Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * 6.28319) * r, cy + Math.sin(i / n * 6.28319) * r]);
export const smooth = (P, k = 6) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k, a = t * t, b = a * t; o.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * a + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * b))); } } o.push(P[P.length - 1]); return o; };
export const inset = (P, d) => { const n = P.length, ar = P.reduce((s, p, i) => s + p[0] * P[(i + 1) % n][1] - P[(i + 1) % n][0] * p[1], 0), sg = ar > 0 ? 1 : -1; return P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], N = (q, w) => { const l = Math.hypot(w[0] - q[0], w[1] - q[1]); return [-(w[1] - q[1]) / l * sg, (w[0] - q[0]) / l * sg]; }, n1 = N(a, p), n2 = N(p, b), k = d / Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]; }); };

export function car(k, u, v, deg, col = '#F2F2F0', truck) {
  k.at(u, v, deg, (q) => {
    const dk = C('#23262B'), b = C(col), y = 0.3;
    if (truck) { q.box(-0.4, 0, 4.6, 2.1, 2.5, C('#F3F2EE'), { y: 0.75 }); q.box(2.75, 0, 1.5, 2.0, 1.9, b, { y: 0.45 }); q.box(3.35, 0, 0.35, 1.8, 0.75, dk, { y: 1.5 }); for (const x of [-1.8, 2.6]) for (const s of [-1, 1]) q.box(x, s * 0.92, 0.85, 0.28, 0.85, dk); return; }
    q.box(0, 0, 4.35, 1.78, 0.62, b, { y });
    const T = [[-1.55, 0.92], [-1.0, 1.42], [0.55, 1.42], [1.25, 0.92]], hw = 0.80, tw = 0.68;
    const L = T.map(([x, h]) => [x, h > 1 ? tw : hw, h]);
    for (const s of [-1, 1]) q.face('m', L.map(([x, w, h]) => [x, s * w, h]), dk, [0, 0, 1]);
    for (let i = 0; i < 3; i++) q.face('m', [[L[i][0], -L[i][1], L[i][2]], [L[i + 1][0], -L[i + 1][1], L[i + 1][2]], [L[i + 1][0], L[i + 1][1], L[i + 1][2]], [L[i][0], L[i][1], L[i][2]]], i === 1 ? b : dk, [0, 0, 0.5]);
    for (const x of [-1.35, 1.35]) for (const s of [-1, 1]) q.box(x, s * 0.82, 0.62, 0.2, 0.6, dk);
  });
}

/* ───────── pieces for the ideas ───────── */
export const LAWN = '#93B269', PATH = '#E9E1D2', DECK = '#B98C62', WHITE = '#F8F6F1', TIMBER = '#A77B53', DARK = '#3E4247', GLASS = '#2C3B44';
export function pool(q, u, v, w, d) { q.obj(u, v); q.box(u, v, w + 1.6, d + 1.6, 0.22, C('#F1ECE1')); q.patch([[u - w / 2, v - d / 2], [u + w / 2, v - d / 2], [u + w / 2, v + d / 2], [u - w / 2, v + d / 2]], 0.24, C('#2F98AB'), { mat: 'w' }); }
export function pond(q, u, v, a, b, seed) { q.obj(u, v); q.prism(blob(u, v, a + 0.9, b + 0.9, seed), 0.14, C('#D9CFB8'), { mat: 'm', topMat: 'gnd', y: 0 }); q.patch(blob(u, v, a, b, seed), 0.17, C('#3E716C'), { mat: 'w' }); }
export function lounger(q, u, v, deg) { q.at(u, v, deg, (s) => { s.box(0, 0, 1.9, 0.7, 0.32, C('#FBFAF6'), { y: 0.12 }); s.box(-0.75, 0, 0.5, 0.7, 0.55, C('#FBFAF6'), { y: 0.3 }); }); }
export function parasol(q, u, v, col = '#FBF8F0') { q.obj(u, v); q.box(u, v, 0.1, 0.1, 2.5, C('#CFC9BE')); q.cyl(u, v, 1.7, 0.05, 2.4, 3.05, C(col), { n: 8, cap: false }); }
export function sala(q, u, v, w, d) { q.obj(u, v); q.box(u, v, w, d, 0.35, C(DECK)); for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(u + a * (w / 2 - 0.35), v + b * (d / 2 - 0.35), 0.24, 0.24, 2.9, C(TIMBER)); q.hip(u, v, w, d, 2.9, 4.9, { roof: C(DARK), over: 0.8, edge: C('#2F3236'), soffit: C(TIMBER) }); q.glow(u, v, 6); }
export function lamp(q, u, v) { q.obj(u, v); q.box(u, v, 0.12, 0.12, 0.75, C('#4A4D50')); q.box(u, v, 0.22, 0.22, 0.2, C('#FFE9C4'), { y: 0.75, mat: 'e' }); q.glow(u, v, 3.6, 0.12, 0.26); }
/** family member's house: one storey, dark pitched roof, veranda and glass front */
export function cottage(q, u, v, deg, o = {}) {
  q.at(u, v, deg, (s) => {
    const w = o.w || 9, d = o.d || 13.5, wall = C(WHITE), roof = C(o.roof || DARK); s.obj(0, 0);
    s.box(-0.8, 0, w + 4.2, d + 1.6, 0.35, C('#E7DFD0')); s.box(-w / 2 - 1.5, 0, 2.7, d - 1, 0.4, C(DECK));
    s.gable(0, 0, w, d, 3.5, 6.3, { axis: 'v', y: 0.35, wall, roof, over: 1.0, overEnd: 0.8, soffit: C(TIMBER), edge: C('#2F3236') });
    s.box(-w / 2 - 0.02, 0.4, 0.12, d - 3, 2.45, C(GLASS), { y: 0.45, mat: 'g' }); for (let i = 0; i < 5; i++) s.box(-w / 2 - 0.06, 0.4 - (d - 3) / 2 + i * (d - 3) / 4, 0.16, 0.12, 2.5, C('#4B4E52'), { y: 0.42 });
    for (const e of [-1, 1]) s.box(0, e * d / 2, w * 0.42, 0.12, 2.2, C(GLASS), { y: 0.6, mat: 'g' });
    s.box(w / 2, -d * 0.2, 0.12, 2.6, 1.3, C(GLASS), { y: 1.5, mat: 'g' }); s.box(w / 2, d * 0.24, 0.12, 2.6, 1.3, C(GLASS), { y: 1.5, mat: 'g' });
    s.gable(-w / 2 - 1.5, 0, 3, d - 1, 2.95, 3.3, { axis: 'v', walls: false, roof, over: 0.1, soffit: C(TIMBER), edge: C('#2F3236') });
    for (const e of [-1, -0.33, 0.33, 1]) s.box(-w / 2 - 2.8, e * (d / 2 - 0.7), 0.18, 0.18, 2.9, C(TIMBER)); s.glow(-w / 2 - 2, 0, 8);
  });
}

/* ───────── larger buildings, drawn once and placed anywhere ───────── */
/** run fn in a frame turned by deg whose point (u0,v0) lies at (u,v) */
export const place = (q, u, v, deg, u0, v0, fn) => q.in(q.f.sub(u, v, deg).sub(-u0, -v0), fn);
/** two-storey villa with deck and pool; its front looks to −u, the garden side to +u. Origin = middle of the house */
export function villa(k, u, v, deg = 0) {
  place(k, u, v, deg, 75, 50, (q) => {
      // main house: long white base, timber upper floor, deep flat roofs
      const wall = C(WHITE), slab = C('#FDFCF8'), g = C(GLASS), tim = C(TIMBER); q.obj(75, 50);
      q.box(76, 50, 19, 35, 0.4, C('#E9E2D4'));
      q.box(75, 50, 12, 30, 3.3, wall, { y: 0.4 }); q.box(80.4, 38.5, 9, 9, 3.3, wall, { y: 0.4 }); q.box(80.4, 38.5, 11, 11, 0.36, slab, { y: 3.7 });
      q.box(75, 50, 15.4, 33.4, 0.38, slab, { y: 3.7 }); q.box(75.6, 47, 10.4, 21, 3.1, tim, { y: 4.08 }); q.box(75.6, 47, 13.2, 24, 0.36, slab, { y: 7.18 });
      q.box(75.6, 47, 12.2, 23, 0.05, C('#DAD3C6'), { y: 7.54 }); for (const v of [40, 44.5, 49]) q.box(77.8, v, 2.2, 2.2, 0.34, C('#F4F1EA'), { y: 7.56, topMat: 'g', top: C('#7E95A3') }); q.box(72.4, 54.5, 3, 4, 0.5, C('#C9C3B8'), { y: 7.56 }); q.box(80.4, 38.5, 10, 10, 0.05, C('#DAD3C6'), { y: 4.06 }); q.box(75, 61.6, 14.2, 8.6, 0.05, C('#DAD3C6'), { y: 4.08 });
      q.box(68.98, 44, 0.14, 13, 2.5, g, { y: 0.7, mat: 'g' }); q.box(68.98, 59.5, 0.14, 8, 2.5, g, { y: 0.7, mat: 'g' }); q.box(81.05, 54, 0.14, 19, 2.7, g, { y: 0.6, mat: 'g' }); q.box(70.36, 47, 0.14, 16, 2.1, g, { y: 4.6, mat: 'g' }); q.box(80.84, 47, 0.14, 17, 2.3, g, { y: 4.5, mat: 'g' });
      for (let i = 0; i < 17; i++) q.box(70.1, 39.6 + i * 0.95, 0.24, 0.12, 2.9, C('#8F6845'), { y: 4.15 }); for (let i = 0; i < 8; i++) q.box(81.16, 45 + i * 2.6, 0.16, 0.14, 2.8, C('#4B4E52'), { y: 0.5 });
      for (const e of [35.1, 64.9]) q.box(75, e, 6, 0.14, 2.3, g, { y: 0.8, mat: 'g' });
      q.box(65.4, 51, 5.4, 7.4, 0.3, slab, { y: 3.3 }); for (const s of [-1, 1]) q.box(63.4, 51 + s * 3.2, 0.3, 0.3, 3.3, tim); q.box(69, 51, 0.3, 2.4, 2.7, tim, { y: 0.4 }); q.glow(64, 51, 9);
      q.box(88, 50, 8.6, 30, 0.36, C(DECK)); q.glow(84, 54, 13); pool(q, 97.4, 50, 7.4, 21); q.glow(97.4, 50, 14);
      for (let i = 0; i < 4; i++) { q.obj(89.6, 42 + i * 5); lounger(q, 89.8, 41 + i * 5.2, 0); } parasol(q, 89.4, 43.6); parasol(q, 89.4, 54);
  });
}
/** long dark-roofed house with glass ends, a wing, deck and lap pool; garden side = +u */
export function barnhouse(k, u, v, deg = 0) {
  place(k, u, v, deg, 76, 46, (q) => {
      // the house: long dark gable, glass ends, a wing and a deck to the garden
      const roof = C('#3A3E43'), tim = C(TIMBER), g = C(GLASS), wall = C(WHITE); q.obj(76, 46);
      q.box(77, 46, 16, 37, 0.45, C('#E9E2D4'));
      q.gable(76, 44, 10.5, 31, 3.9, 9.2, { axis: 'v', y: 0.45, wall: tim, roof, over: 0.7, overEnd: 1.5, soffit: C('#C79B70'), edge: C('#2A2D31') });
      for (const s of [-1, 1]) { const e = 44 + s * 15.56; q.face('g', [[71.6, e, 0.6], [80.4, e, 0.6], [80.4, e, 4], [76, e, 8.5], [71.6, e, 4]], g, [76, 44, 3]); for (const u of [71.6, 73.8, 76, 78.2, 80.4]) q.box(u, e + s * 0.05, 0.14, 0.14, u === 76 ? 8.3 : Math.abs(u - 76) > 4 ? 3.6 : 6, C('#4B4E52'), { y: 0.45 }); }
      q.box(81.3, 42, 0.14, 21, 2.9, g, { y: 0.6, mat: 'g' }); for (let i = 0; i < 9; i++) q.box(81.4, 32 + i * 2.5, 0.16, 0.14, 3, C('#4B4E52'), { y: 0.5 }); q.box(70.72, 40, 0.14, 9, 1.6, g, { y: 1.7, mat: 'g' }); q.box(70.72, 52, 0.14, 4.6, 2.8, g, { y: 0.5, mat: 'g' });
      q.gable(87, 63, 19, 8.5, 3.6, 7.6, { axis: 'u', y: 0.3, wall, roof, over: 0.7, overEnd: 1.1, soffit: C('#C79B70'), edge: C('#2A2D31') }); q.box(87, 63, 18, 9.500, 0.3, C('#E9E2D4')); q.box(87, 58.7, 14, 0.14, 2.7, g, { y: 0.5, mat: 'g' }); q.face('g', [[96.56, 60, 0.6], [96.56, 66, 0.6], [96.56, 66, 3.6], [96.56, 63, 6.6], [96.56, 60, 3.6]], g, [87, 63, 3]); q.box(78.6, 50, 1.2, 1.6, 10.4, C('#B9B1A4'));
      q.box(87, 42.5, 11.6, 29, 0.42, C(DECK)); q.glow(85, 44, 16); q.glow(76, 28, 10); pool(q, 95.5, 41, 5, 24); q.glow(95.500, 41, 14); for (let i = 0; i < 3; i++) lounger(q, 89.6, 34 + i * 4.6, 0); parasol(q, 89, 50.5); parasol(q, 89, 36.4);
  });
}
/** farm shop / café: glazed front with a timber porch towards −u */
export function shop(k, u, v, deg = 0) {
  place(k, u, v, deg, 22, 70, (q) => {
      q.obj(20, 69); q.box(20, 69, 20, 25, 0.25, C('#E9E2D4')); q.gable(22, 70, 12, 19, 4.1, 8, { axis: 'v', y: 0.25, wall: C(WHITE), roof: C(DARK), over: 0.7, soffit: C(TIMBER), edge: C('#2F3236') }); q.box(15.96, 70, 0.14, 15, 3, C(GLASS), { y: 0.5, mat: 'g' }); for (let i = 0; i < 7; i++) q.box(15.9, 63 + i * 2.33, 0.18, 0.16, 3.1, C(TIMBER), { y: 0.4 }); for (const s of [-1, 1]) q.box(22, 70 + s * 9.55, 6, 0.14, 4.6, C(GLASS), { y: 0.5, mat: 'g' });
      q.box(12.4, 70, 6.4, 18, 0.2, C(TIMBER), { y: 3.2 }); for (const v of [61.6, 66, 70.4, 74.8, 78.4]) q.box(9.6, v, 0.2, 0.2, 3.2, C(TIMBER)); q.glow(12, 70, 13); for (const [u, v] of [[7, 60.500], [7, 66], [7, 78]]) parasol(q, u, v, '#EBD9A8'); q.box(33, 72, 6, 9, 3, C(WHITE), { top: C('#E5DECF') });
  });
}
/** packing house with solar panels on the roof; doors towards −u */
export function packing(k, u, v, deg = 0) {
  place(k, u, v, deg, 150.5, 70, (q) => {
      q.obj(149.500, 69); q.box(149, 69, 24, 24, 0.2, C('#D9D2C3')); q.gable(150.5, 70, 15, 19, 5.2, 7.2, { axis: 'v', y: 0.2, wall: C(WHITE), roof: C('#EDEBE4'), over: 0.8, edge: C('#D5D1C7') }); for (let i = 0; i < 3; i++) q.box(142.96, 64 + i * 6, 0.12, 4, 3.6, C('#6D8B57'), { y: 0.25 });
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const a = 1.0 + j * 3.2, b = a + 2.9, h = (x) => 7.2 - x * 2 / 7.5 + 0.16, v = 62.4 + i * 4.3; q.face('m', [[150.5 + s * a, v, h(a)], [150.5 + s * b, v, h(b)], [150.5 + s * b, v + 3.9, h(b)], [150.5 + s * a, v + 3.9, h(a)]], C('#2B4473'), [150.5, v + 2, 0]); for (const f of [1.3, 2.6]) q.face('m', [[150.5 + s * a, v + f - 0.04, h(a) + 0.03], [150.5 + s * b, v + f - 0.04, h(b) + 0.03], [150.5 + s * b, v + f + 0.04, h(b) + 0.03], [150.5 + s * a, v + f + 0.04, h(a) + 0.03]], C('#8FA3C6'), [150.5, v + 2, 0]); }
  });
}
/** glasshouse with four ridges, 29 × 36 m */
export function glasshouse(k, u, v, deg = 0) {
  place(k, u, v, deg, 113.3, 26, (q) => {
      for (let i = 0; i < 4; i++) { const u = 102.5 + i * 7.2; q.obj(113, 26); q.gable(u, 26, 7.2, 36, 3.6, 5.4, { axis: 'v', wall: C('#F6FAF8'), roof: C('#F6FAF8'), roofMat: 'f', wallMat: 'f', over: 0, overEnd: 0, th: 0.05, edge: C('#F4F4F0'), soffit: C('#F4F4F0'), endMat: 'f' }); for (let j = 0; j <= 9; j++) { const v = 8 + j * 4; q.bar([u - 3.6, v, 3.6], [u, v, 5.4], 0.1, C('#FBFBF8')); q.bar([u + 3.6, v, 3.6], [u, v, 5.4], 0.1, C('#FBFBF8')); q.box(u - 3.6, v, 0.12, 0.12, 3.6, C('#FBFBF8')); if (i === 3) q.box(u + 3.6, v, 0.12, 0.12, 3.6, C('#FBFBF8')); } for (let j = 0; j < 3; j++) q.box(u - 2.2 + j * 2.2, 26, 1.3, 33.5, 0.95, C('#EFEFEA'), { topMat: 'gnd', top: C(['#86B34A', '#A4C95A', '#739F3F'][(i + j) % 3]) }); }
  });
}
/** plastic tunnel with four beds, 8.2 m wide, long side along v */
export function tunnelHouse(k, u0, v0, deg = 0, i = 0, d = 26.4) {
  k.at(u0, v0, deg, (q) => {
    q.obj(0, 0); q.patch([[-4, -d / 2 + 0.2], [4, -d / 2 + 0.2], [4, d / 2 - 0.2], [-4, d / 2 - 0.2]], 0.07, C('#B79A78'), { kind: 4 });
    for (let j = 0; j < 4; j++) q.box(-2.85 + j * 1.9, 0, 1.15, d - 2, 0.55, C('#8B6B4C'), { topMat: 'gnd', top: C(['#7DA648', '#96BC55', '#6E9A40', '#A3C35E', '#88AE4B'][(i + j) % 5]) });
    q.tunnel(0, 0, 8.2, d, 4.3, 1.5, C('#FBFCFA'));
  });
}
export function tank(q, u, v, r = 1.9, h = 4.4, col = '#D7DBDD') { q.obj(u, v); q.cyl(u, v, r, r, 0, h, C(col), { n: 20 }); q.cyl(u, v, r, 0.2, h, h + r * 0.37, C('#C5CACD'), { n: 20 }); }

/* ───────── the quiet ivory surroundings, from plain data ───────── */
export const IVORY = { wall: '#F4EEE2', wall2: '#EFE8DA', roof: '#FBF8F0', roof2: '#EAE3D4', road: '#D8CFC0', verge: '#E3DBCD', line: '#FBF8F1', ground: '#EDE6D8', field: '#DDDFC9', field2: '#E2E0CC', water: '#D3DCD6', pole: '#DED5C5' };
const shiftLine = (L, o) => L.map((p, i, a) => { const q = a[Math.min(i + 1, a.length - 1)], w = a[Math.max(0, i - 1)], l = Math.hypot(q[0] - w[0], q[1] - w[1]); return [p[0] - (q[1] - w[1]) / l * o, p[1] + (q[0] - w[0]) / l * o]; });
/** S: { center, R, outline, fields: [{p, c, kind}], roads: [{l, w, dash, edge, median, c}], rails: [line], houses: [[x, y, w, d, h, deg, gable, dark]], trees: [{box, n, gap, t, s, in, clear}], poles: [{l, step, off, h}], lites } */
export function surround(k, S) {
  const [cx, cy] = S.center, R = S.R, I = IVORY, W = C(I.wall), W2 = C(I.wall2), r = rng(S.seed || 5), K = R / 170;
  k.obj(cx, cy); k.patch(circle(cx, cy, R + 0.6, 120), 0, C(S.ground || I.ground), { kind: 0, mat: 'gnd' });
  (S.fields || []).forEach((f, i) => k.patch(f.p, 0.03 + i * 0.002, C(f.c || I.field), { kind: f.kind ?? 3 }));
  for (const w of S.water || []) k.patch(w, 0.05, C(I.water), { mat: 'gnd' });
  for (const d of S.roads || []) {
    if (d.verge !== 0) k.strip(d.l, d.w + (d.verge || 1.8), 0.06, C(I.verge)); k.strip(d.l, d.w, 0.09, C(d.c || I.road));
    if (d.median) k.strip(d.l, d.median, 0.1, C('#F3EDE1'), { h: 0.22, mat: 'm' });
    for (const o of d.dash || []) for (const [x, y, dx, dy] of along(d.l, 7.5 * K, o)) k.in(new k.f.constructor([x, y], [dx, dy], [-dy, dx]), (q) => q.patch([[-1.4 * K, -0.09 * K], [1.4 * K, -0.09 * K], [1.4 * K, 0.09 * K], [-1.4 * K, 0.09 * K]], 0.125, C(d.dashC || I.line)));
    for (const o of d.edge || []) k.strip(shiftLine(d.l, o), 0.15 * K, 0.125, C(I.line));
  }
  for (const l of S.rails || []) { k.strip(l, 4.6, 0.07, C('#DCD3C3')); for (const o of [-0.55, 0.55]) k.strip(shiftLine(l, o), 0.2, 0.16, C('#B8AE9D'), { h: 0.12, mat: 'm' }); }
  const fit = (x, y, w, d, deg) => {                                  // never slice a building at the round edge: shorten it, or leave it out
    const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), far = () => { let m = 0; for (const i of [-1, 1]) for (const j of [-1, 1]) m = Math.max(m, Math.hypot(x + c * i * w / 2 - s * j * d / 2 - cx, y + s * i * w / 2 + c * j * d / 2 - cy)); return m; }, w0 = w, d0 = d;
    while (far() > R - 2.2 * K) { const a = (x - cx) * c + (y - cy) * s, b = -(x - cx) * s + (y - cy) * c; if (Math.abs(a) >= Math.abs(b) ? w > w0 * 0.45 : d <= d0 * 0.45) { w -= 0.8; x -= c * 0.4 * Math.sign(a); y -= s * 0.4 * Math.sign(a); } else { d -= 0.8; x += s * 0.4 * Math.sign(b); y -= c * 0.4 * Math.sign(b); } if (w < w0 * 0.4 || d < d0 * 0.4) return null; }
    return [x, y, w, d];
  };
  const solid = [];
  for (const [x0, y0, w0, d0, h, deg, g, dark] of S.houses || []) {
    const f = fit(x0, y0, w0, d0, deg || 0); if (!f) continue; const [x, y, w, d] = f, top = C(dark ? I.roof2 : I.roof); solid.push([x, y, Math.hypot(w, d) / 2 + 2]);
    k.at(x, y, deg || 0, (q) => { q.obj(0, 0); g ? q.gable(0, 0, w, d, h, h + g, { axis: w > d ? 'u' : 'v', wall: W, roof: top, over: 0.5, edge: W2, rib: 1.2 }) : q.box(0, 0, w, d, h, W, { top }); });
  }
  const paths = [...(S.roads || []).map((d) => [d.l, d.w / 2 + 3]), ...(S.rails || []).map((l) => [l, 4])];
  for (const T of S.trees || []) {
    const ok = (p) => Math.hypot(p[0] - cx, p[1] - cy) < R - 4 * K && !inPoly(S.outline, p[0], p[1]) && lineDist(p, S.outline, true) > (T.off ?? 4) && paths.every(([l, m]) => lineDist(p, l) > m) && !solid.some((t) => Math.hypot(p[0] - t[0], p[1] - t[1]) < t[2]) && (!T.in || inPoly(T.in, p[0], p[1])) && !(T.not || []).some((n) => inPoly(n, p[0], p[1]));
    const B = T.box || (T.in ? [Math.min(...T.in.map((p) => p[0])), Math.min(...T.in.map((p) => p[1])), Math.max(...T.in.map((p) => p[0])), Math.max(...T.in.map((p) => p[1]))] : [cx - R, cy - R, cx + R, cy + R]);
    for (const p of scatter(r, B, T.n, T.gap || 7, ok)) k.tree((T.lod || 'ctx') + '-' + r.pick(T.t || ['broad', 'tall', 'round']), p[0], p[1], r.r(...(T.s || [0.85, 1.25])), LEAF.ctx);
  }
  const P = C(I.pole);
  for (const p of S.poles || []) for (const [x, y, dx, dy] of along(p.l, p.step || 28, p.off || 5, 8)) { if (Math.hypot(x - cx, y - cy) > R - 3) continue; k.obj(x, y); k.box(x, y, 0.32, 0.32, p.h || 9, P); k.bar([x - dy * 1.1, y + dx * 1.1, (p.h || 9) - 0.7], [x + dy * 1.1, y - dx * 1.1, (p.h || 9) - 0.7], 0.16, P); }
}

/* ───────── walls, hedges and gates along any outline (plan metres) ───────── */
export function wallRun(k, line, h, th, col, cap, closed) {
  const n = line.length, m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) { const a = line[i], b = line[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), c = Math.max(1, Math.round(L / 12)); for (let j = 0; j < c; j++) { const p = [a[0] + (b[0] - a[0]) * j / c, a[1] + (b[1] - a[1]) * j / c], q = [a[0] + (b[0] - a[0]) * (j + 1) / c, a[1] + (b[1] - a[1]) * (j + 1) / c]; k.obj((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); k.strip([p, q], th, 0, C(col), { h, mat: 'm', top: C(cap || col) }); } }
}
/** thin posts with two wires */
export function fence(k, line, col = '#D8D2C6', h = 1.4, step = 4) {
  for (let i = 0; i < line.length - 1; i++) { const a = line[i], b = line[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / step)); for (let j = 0; j <= m; j++) { const x = a[0] + (b[0] - a[0]) * j / m, y = a[1] + (b[1] - a[1]) * j / m; k.obj(x, y); k.box(x, y, 0.16, 0.16, h, C(col)); if (j < m) for (const z of [0.5, 1.0]) k.bar([x, y, h * z - 0.08], [a[0] + (b[0] - a[0]) * (j + 1) / m, a[1] + (b[1] - a[1]) * (j + 1) / m, h * z - 0.08], 0.06, C(col)); } }
}
export function hedge(k, line, step, types, r, s = [0.85, 1.12], tint) { for (const p of along(line, step, 0, step / 2)) k.tree(r.pick(types), p[0], p[1], r.r(...s), tint); }
/** a line of the outline moved inwards by d */
export const inside = (O, d) => inset(O, d);
export function gate(k, a, b, col = TIMBER) { for (const p of [a, b]) { k.obj(p[0], p[1]); k.box(p[0], p[1], 1.1, 1.1, 2.7, C(col)); k.box(p[0], p[1], 1.3, 1.3, 0.16, C(WHITE), { y: 2.7 }); k.glow(p[0], p[1], 5); } }

/* ───────── farm buildings ───────── */
/** poultry house: L along u, W along v. o: roof, vary, wall 'net' | 'shut' | 'open', eave, ridge, vent, solar */
export function coop(q, u, v, L, W, deg, o = {}) {
  q.at(u, v, deg, (s) => {
    const e = o.eave ?? 2.7, rd = o.ridge ?? e + W * 0.2, post = C(o.post || '#D9D4CA'), base = C('#CFC9BE'); s.obj(0, 0); s.box(0, 0, L, W, 0.22, base);
    s.gable(0, 0, L, W, e, rd, { axis: 'u', walls: false, roof: C(o.roof || '#C9CDCF'), vary: o.vary && o.vary.map((c) => C(c)), sheet: o.sheet || 3, over: 0.9, overEnd: 0.6, th: 0.1, edge: C(o.edge || o.roof || '#B9BDBF'), soffit: C('#8B8780') });
    const shut = o.wall === 'shut', band = C(shut ? (o.side || '#E6E2D8') : (o.net || '#57544D')), h0 = shut ? 0.9 : 0.75;
    for (const t of [-1, 1]) { s.box(0, t * (W / 2 - 0.2), L - 0.4, 0.14, h0, C(o.low || '#D6D0C4'), { y: 0.2 }); if (o.wall !== 'open') s.box(0, t * (W / 2 - 0.2), L - 0.4, 0.06, e - h0 - 0.25, band, { y: 0.2 + h0 }); }
    for (const t of [-1, 1]) { const x = t * (L / 2 - 0.2), a = W / 2 - 0.2; s.box(x, 0, 0.14, W - 0.4, h0, C(o.low || '#D6D0C4'), { y: 0.2 }); if (o.wall !== 'open') { s.box(x, 0, 0.06, W - 0.4, e - h0 - 0.2, band, { y: 0.2 + h0 }); s.face('m', [[x + t * 0.04, -a, e], [x + t * 0.04, a, e], [x + t * 0.04, 0, rd - 0.15]], C(o.gable || '#B8A88E'), [0, 0, e]); } s.box(x + t * 0.05, 0, 0.1, 2.6, Math.min(2.3, e - 0.3), C('#8F877A'), { y: 0.2 }); }
    const n = Math.max(2, Math.round(L / 4.2)); for (let i = 0; i <= n; i++) for (const t of [-1, 1]) s.box(-L / 2 + 0.2 + (L - 0.4) * i / n, t * (W / 2 - 0.12), 0.2, 0.2, e, post);
    if (o.vent) { const m = Math.round(L / 5); for (let i = 0; i < m; i++) s.box(-L / 2 + (i + 0.5) * L / m, 0, 1.5, 0.9, 0.42, C(o.vent === true ? '#F1EFE9' : o.vent), { y: rd - 0.12 }); }
    if (o.ridgeCap) s.box(0, 0, L * 0.94, 1.5, 0.4, C(o.ridgeCap), { y: rd - 0.1 });
    if (o.fans) for (const t of [-1, 0, 1]) s.box(L / 2 + 0.15, t * W * 0.27, 0.3, 1.5, 1.5, C('#8E9498'), { y: 0.7 });
    if (o.solar) solarRoof(s, L, W, e, rd, o.solar === 2 ? [-1, 1] : [o.solar === -1 ? -1 : 1]);
    s.glow(0, 0, W * 0.8, 0.12, 0.12);
  });
}
/** rows of panels on a gable roof whose ridge runs along u */
export function solarRoof(s, L, W, e, rd, sides) {
  const a = W / 2, h = (x) => rd - (rd - e) * x / a + 0.16, n = Math.floor((L - 2) / 4.4);
  for (const t of sides) for (let i = 0; i < n; i++) for (const [x0, x1] of [[a * 0.14, a * 0.5], [a * 0.56, a * 0.92]]) { const u0 = -L / 2 + 1 + (L - 2 - n * 4.4) / 2 + i * 4.4, u1 = u0 + 4.1; s.face('m', [[u0, t * x0, h(x0)], [u1, t * x0, h(x0)], [u1, t * x1, h(x1)], [u0, t * x1, h(x1)]], C('#2B4473'), [0, 0, 0]); s.face('m', [[(u0 + u1) / 2 - 0.05, t * x0, h(x0) + 0.03], [(u0 + u1) / 2 + 0.05, t * x0, h(x0) + 0.03], [(u0 + u1) / 2 + 0.05, t * x1, h(x1) + 0.03], [(u0 + u1) / 2 - 0.05, t * x1, h(x1) + 0.03]], C('#8FA3C6'), [0, 0, 0]); }
}
export function silo(q, u, v, col = '#E3E6E7') { q.obj(u, v); for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(u + a * 0.8, v + b * 0.8, 0.14, 0.14, 2.2, C('#9A9FA2')); q.cyl(u, v, 0.25, 1.35, 1.3, 3, C(col), { n: 14, cap: false }); q.cyl(u, v, 1.35, 1.35, 3, 6.6, C(col), { n: 14 }); q.cyl(u, v, 1.35, 0.15, 6.6, 7.4, C('#CFD3D5'), { n: 14 }); }
/** plain hall / warehouse with a pitched roof; doors towards −v */
export function hall(q, u, v, L, W, deg, o = {}) {
  q.at(u, v, deg, (s) => {
    const e = o.eave ?? 5, rd = o.ridge ?? e + W * 0.13; s.obj(0, 0); s.box(0, 0, L + 1, W + 1, 0.2, C('#D5CFC4'));
    s.gable(0, 0, L, W, e, rd, { axis: o.axis || 'u', y: 0.2, wall: C(o.wall || '#EDEAE2'), roof: C(o.roof || '#E6E8E8'), vary: o.vary && o.vary.map((c) => C(c)), over: o.over ?? 0.7, edge: C(o.edge || o.roof || '#D2D5D5'), end: o.end && C(o.end) });
    const n = o.doors ?? 2; for (let i = 0; i < n; i++) s.box(-L / 2 + (i + 0.5) * L / n, -W / 2 - 0.04, Math.min(4, L / n * 0.6), 0.1, Math.min(3.6, e - 0.8), C(o.door || '#8D9499'), { y: 0.2 });
    if (o.solar) solarRoof(s, L, W, e, rd, o.solar === 2 ? [-1, 1] : [1]);
  });
}

/* ───────── town buildings ───────── */
/** row of n shop units, front towards −v, centred */
export function shophouses(q, u, v, n, deg, o = {}) {
  const uw = o.w || 5.4, d = o.d || 12, F = o.floors || 3, fh = 3.3;
  q.at(u, v, deg, (s) => {
    s.obj(0, 0); const L = n * uw; s.box(0, -d / 2 - 1.6, L, 3.2, 0.16, C('#DDD6C9'));
    for (let i = 0; i < n; i++) {
      const x = -L / 2 + (i + 0.5) * uw, c = C((o.tones || ['#F7F4ED', '#EFE8DB', '#F7F4ED', '#E3D9C8'])[i % (o.tones ? o.tones.length : 4)]), H = F * fh + 0.3; s.box(x, 0, uw - 0.06, d, H, c);
      s.box(x, -d / 2 - 0.03, uw - 0.9, 0.1, 2.5, C(GLASS), { y: 0.25, mat: 'g' }); s.box(x, -d / 2 - 0.75, uw - 0.3, 1.5, 0.14, C(['#A77B53', '#4C5A63', '#C9A961', '#6D8B57'][(i + (o.seed || 0)) % 4]), { y: 2.95 });
      for (let f = 1; f < F; f++) for (const e of [-1, 1]) { s.box(x, e * (d / 2 + 0.02), uw * 0.62, 0.1, 1.7, C(GLASS), { y: f * fh + 0.75, mat: 'g' }); if (e < 0) s.box(x, -d / 2 - 0.35, uw * 0.72, 0.7, 0.12, c, { y: f * fh + 0.35 }); }
      s.box(x, 0, uw - 0.7, d - 0.7, 0.06, C('#D6CFC2'), { y: H }); s.box(x + uw * 0.18, d * 0.22, 1.5, 1.2, 0.9, C('#E9E6DF'), { y: H }); if (i % 3 === 1) s.box(x - uw * 0.12, -d * 0.12, 2.6, 3.4, 0.12, C('#2B4473'), { y: H + 0.25 });
      if (i < n) s.box(-L / 2 + i * uw, 0, 0.22, d + 0.3, H + 0.45, C('#FBF9F4'));
    }
    s.box(L / 2, 0, 0.22, d + 0.3, F * fh + 0.75, C('#FBF9F4')); s.glow(-L / 4, -d / 2 - 2, 9, 0.18, 0.4); s.glow(L / 4, -d / 2 - 2, 9, 0.18, 0.4);
  });
}
/** two-storey family house, front towards −v */
export function house2(q, u, v, deg, o = {}) {
  q.at(u, v, deg, (s) => {
    const wall = C(o.wall || WHITE), roof = C(o.roof || DARK), g = C(GLASS); s.obj(0, 0);
    s.box(0, 0, 10.6, 9.4, 0.3, C('#E2DACB')); s.box(-0.6, 0, 8, 8, 3.1, wall, { y: 0.3 }); s.gable(-0.6, 0, 8, 8, 6.3, 8.6, { axis: o.axis || 'v', y: 3.4, wall: o.upper ? C(o.upper) : wall, roof, over: 0.6, soffit: C(TIMBER), edge: C('#2F3236') });
    s.box(5, -0.4, 3.6, 6.6, 0.24, roof, { y: 2.7 }); for (const e of [-1, 1]) s.box(6.5, -0.4 + e * 3, 0.18, 0.18, 2.7, C(TIMBER)); car(s, 5, -0.6, 90, o.car || '#DAD7D0');
    s.box(-1.6, -4.02, 3.6, 0.1, 2.2, g, { y: 0.5, mat: 'g' }); s.box(1.9, -4.02, 1.1, 0.12, 2.2, C(TIMBER), { y: 0.35 }); for (const x of [-2.6, 1.2]) for (const e of [-1, 1]) s.box(x, e * 4.02, 1.9, 0.1, 1.4, g, { y: 4.1, mat: 'g' }); s.box(-0.6, 4.02, 4.4, 0.1, 2.2, g, { y: 0.5, mat: 'g' }); s.box(-4.62, 0.4, 0.1, 2.4, 1.3, g, { y: 4.2, mat: 'g' });
    s.glow(0, -6, 7, 0.12, 0.4);
  });
}
/** parking bays on both sides of an aisle that runs along u */
export function parking(q, u, v, L, deg, cars = 0.6, seed = 3) {
  q.at(u, v, deg, (s) => {
    const r = rng(seed), n = Math.floor(L / 2.7); s.obj(0, 0); s.patch([[-L / 2, -8.2], [L / 2, -8.2], [L / 2, 8.2], [-L / 2, 8.2]], 0.075, C('#CFC8BA'), { kind: 0 });
    for (const e of [-1, 1]) for (let i = 0; i <= n; i++) { const x = -L / 2 + i * 2.7; if (x > L / 2) continue; s.patch([[x - 0.06, e * 3.2], [x + 0.06, e * 3.2], [x + 0.06, e * 8], [x - 0.06, e * 8]], 0.09, C('#FBF8F1')); if (i < n && r() < cars) car(s, x + 1.35, e * 5.6, e > 0 ? 90 : -90, r.pick(['#F4F4F2', '#DAD7D0', '#3A3D42', '#7B1F22', '#5D6B78', '#F0F0EE', '#2F3338'])); }
  });
}
