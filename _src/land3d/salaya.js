/* Salaya, deed 25984 — model data.
   Outline: Department of Lands parcel (the same numbers as _src/land/salaya.json, metres east/north).
   Buildings, walls, trees and roads: traced on the georeferenced satellite view and the owner's drone photos
   (images/salaya/loc-01, main-01, overview-01, gallery-03). Heights are estimates from those photos.
   Plan frame F: u = depth from the front road (0 → 160 m, the back leg reaches 205), v = along the frontage, south → north. */
import { C, Frame, LEAF, rng } from './kit.js';
import { DARK, DECK, GLASS, LAWN, PATH, TIMBER, WHITE, along, barnhouse, blob, car, circle, cottage, glasshouse, inPoly, inset, lamp, lineDist, packing, pond, sala, scatter, shop, smooth, tunnelHouse, villa } from './pieces.js';

export const OUTLINE = [[9.73, 3.34], [0, 6.12], [9.73, 75.22], [50.89, 71.33], [60.9, 136.67], [75.36, 131.67], [233.86, 87.73], [203.13, 4.17], [49.91, 47.83], [31, 17.8], [19.05, 0]];
export const F = new Frame([203.13, 4.17], [-0.9617, 0.2741], [0.2741, 0.9617]);
export const toUV = ([x, y]) => { const a = x - 203.13, b = y - 4.17; return [a * -0.9617 + b * 0.2741, a * 0.2741 + b * 0.9617]; };
const OUV = OUTLINE.map(toUV);

export const PLOT = {
  center: [117, 70], R: 170, dir: [0.2741, -0.9617], lat: 13.8037, lon: 100.2726,
  gate: F.p(-3, 52),
  hwy: [[-152, 199.6], [-40, 195.6], [48, 192.0], [150, 186.2], [248, 180.0], [373, 173.4]],
  front: [[250.8, 172], [246, 140], [241.4, 104], [238.6, 85.6], [231.2, 65], [220.8, 36.6], [208.5, 2.8], [196, -30], [183, -62], [170, -94]],
};

const PLOT_IN = (d) => inset(OUV, d);

/* ───────── surroundings: ivory, quiet ───────── */
export function context(k) {
  const W = C('#F4EEE2'), W2 = C('#EFE8DA'), RF = C('#FBF8F0'), RF2 = C('#EAE3D4'), road = C('#D8CFC0'), line = C('#FBF8F1'), r = rng(5), R = PLOT.R;
  const cx = PLOT.center[0], cy = PLOT.center[1], n = 96, disc = circle(cx, cy, R + 0.6, n);
  k.obj(cx, cy);
  k.patch(disc, 0, C('#EDE6D8'), { kind: 0, mat: 'gnd' });
  // fields
  k.patch([[62.5, 140], [77, 135.4], [236.6, 91.4], [244.5, 142], [246.5, 168.5], [150, 174.4], [66, 178.6], [54, 160]], 0.03, C('#DDDFC9'), { kind: 3 });
  k.patch([[236, 52], [300, 74], [300, -20], [222, -4], [219, 6]], 0.03, C('#E2E0CC'), { kind: 3 });
  k.patch([[-60, 178], [40, 176], [40, 80], [8, 78], [-3, 6], [-60, -10]], 0.03, C('#DCDFCA'), { kind: 3 });
  k.patch([[-10, -4], [22, -3], [60, -20], [110, -44], [110, -110], [-10, -110]], 0.03, C('#DCDFCA'), { kind: 3 });
  k.patch([[95, 206], [250, 199], [250, 250], [95, 250]], 0.03, C('#DDE0CB'), { kind: 3 });
  // Highway 4006 — two carriageways and a median
  k.strip(PLOT.hwy, 21, 0.05, C('#E3DBCD')); k.strip(PLOT.hwy, 18.6, 0.09, road);
  k.strip(PLOT.hwy, 1.5, 0.1, C('#F3EDE1'), { h: 0.22, mat: 'm' });
  for (const o of [-4.95, 4.95]) for (const [x, y, dx, dy] of along(PLOT.hwy, 9, o)) k.in(new Frame([x, y], [dx, dy], [-dy, dx]), (q) => q.patch([[-1.7, -0.1], [1.7, -0.1], [1.7, 0.1], [-1.7, 0.1]], 0.12, line));
  for (const o of [-8.7, 8.7, -1.3, 1.3]) k.strip(PLOT.hwy.map((p, i, a) => { const q = a[Math.min(i + 1, a.length - 1)], w = a[Math.max(0, i - 1)], l = Math.hypot(q[0] - w[0], q[1] - w[1]); return [p[0] - (q[1] - w[1]) / l * o, p[1] + (q[0] - w[0]) / l * o]; }), 0.16, 0.12, line);
  // front road
  k.strip(PLOT.front, 9.6, 0.05, C('#E3DBCD')); k.strip(PLOT.front, 7.8, 0.085, road);
  for (const [x, y, dx, dy] of along(PLOT.front, 7, 0)) k.in(new Frame([x, y], [dx, dy], [-dy, dx]), (q) => q.patch([[-1.3, -0.08], [1.3, -0.08], [1.3, 0.08], [-1.3, 0.08]], 0.115, C('#F3E3B8')));
  k.strip([[212, -5], [262, -15], [345, -32]], 4.6, 0.06, C('#E1D8C8'));
  // neighbours to the south, in the plot's own frame
  const roofs = (f, u0, u1, v0, v1, e, g, bays, col) => { const w = (v1 - v0) / bays; for (let i = 0; i < bays; i++) k.in(F, (q) => { q.obj((u0 + u1) / 2, (v0 + v1) / 2); q.gable((u0 + u1) / 2, v0 + w * (i + 0.5), u1 - u0, w, e, g, { axis: 'u', wall: W, roof: col || RF, over: 0.3, edge: W2, rib: 1.6 }); }); };
  roofs(k, 84, 155, -24, -5, 7.6, 9.2, 2); roofs(k, 120, 166, -42, -30.5, 6.6, 8.2, 1, RF2); roofs(k, 69, 116, -41, -29.5, 6.6, 8.2, 1); roofs(k, 16, 65, -40, -28.5, 6.2, 7.8, 1, RF2); roofs(k, 40, 71, -15.5, -5, 4.6, 5.6, 1);
  k.in(F, (q) => {
    q.box(76, -14, 12, 17, 5.2, W, { top: RF2 });
    q.patch([[4, -23], [40, -23], [40, -4], [4, -4]], 0.05, C('#E6DECF'));
    q.patch([[40, -27.5], [150, -28], [150, -25], [40, -24.500]], 0.05, C('#E6DECF'));
    q.patch([[94, -46], [172, -47], [172, -58], [94, -56]], 0.04, C('#D3DCD6'), { mat: 'gnd' });
    for (let i = 0; i < 8; i++) car(q, 9 + i * 3.7, -9.5, 90, ['#E9E3D7', '#F6F2E9', '#DDD5C6'][i % 3], i % 3 !== 1);
    q.gable(73, -54, 26, 10, 3.6, 5, { axis: 'u', wall: W, roof: RF2, over: 0.4, edge: W2 }); q.box(46, -52, 14, 9, 4.6, W, { top: RF }); q.gable(30, -53, 9, 9, 4.6, 6.4, { axis: 'v', wall: W, roof: RF2, edge: W2 });
  });
  // sheds across the road
  // a building that would stick out over the round edge is shortened to end inside it (or left out), so nothing is sliced open
  const fit = (x, y, w, d, deg) => {
    const t = deg * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), far = () => { let m = 0; for (const i of [-1, 1]) for (const j of [-1, 1]) m = Math.max(m, Math.hypot(x + c * i * w / 2 - s * j * d / 2 - cx, y + s * i * w / 2 + c * j * d / 2 - cy)); return m; }, w0 = w, d0 = d;
    while (far() > R - 2.2) { const a = (x - cx) * c + (y - cy) * s, b = -(x - cx) * s + (y - cy) * c; if (Math.abs(a) >= Math.abs(b) ? w > w0 * 0.45 : d <= d0 * 0.45) { w -= 0.8; x -= c * 0.4 * Math.sign(a); y -= s * 0.4 * Math.sign(a); } else { d -= 0.8; x += s * 0.4 * Math.sign(b); y -= c * 0.4 * Math.sign(b); } if (w < w0 * 0.4 || d < d0 * 0.4) return null; }
    return [x, y, w, d];
  };
  const box = (x0, y0, w0, d0, h, deg, g, c) => { const f = fit(x0, y0, w0, d0, deg); if (!f) return; const [x, y, w, d] = f; k.at(x, y, deg, (q) => { q.obj(0, 0); g ? q.gable(0, 0, w, d, h, h + g, { axis: w > d ? 'u' : 'v', wall: W, roof: c || RF, over: 0.5, edge: W2, rib: 1.2 }) : q.box(0, 0, w, d, h, W, { top: c || RF }); }); };
  for (let i = 0; i < 4; i++) box(212 + i * 11.83, -32 - i * 4.35, 38, 10, 4.2, 69.8, 1.6, i % 2 ? RF2 : RF);
  box(252, 98.5, 13, 15, 4.6, -12, 1.6); box(277, 93, 34, 13, 5, -12, 1.8, RF2); box(265, 152, 11, 12, 5.8, -10, 2.2); box(279, 148, 11, 14, 6, -10, 2.2, RF2); box(262, 128, 10, 9, 3.6, -10, 1.6);
  box(50.5, 224, 34, 30, 9, -3, 0); box(86, 230, 30, 26, 7, -3, 0, RF2); box(86, 208.500, 18, 8, 4.2, -3, 1.6); box(116, 211.5, 8, 12, 4, -3, 1.6, RF2); box(130, 210, 7, 11, 4.4, -3, 1.6); box(146, 210.5, 10, 13, 4.4, -3, 1.8, RF2);
  box(31, 170, 20, 13, 5.2, -6, 2.4); box(-2, 170, 18, 15, 5, -6, 2.2, RF2); box(27, 152, 13, 11, 4.6, -6, 2); box(1, 147, 15, 14, 4.8, -6, 2, RF2); box(-12, 118, 36, 13, 4.6, -4, 1.8); box(28, 119, 15, 13, 4.2, -4, 1.8, RF2); box(-32, 176, 20, 16, 5.4, -4, 2); box(44, 128, 12, 9, 3.6, -6, 1.4); box(-40, 146, 11, 9, 4, 8, 1.8); box(-36, 36, 13, 11, 4, 12, 1.8, RF2);
  // trees
  const hw = PLOT.hwy, fr = PLOT.front, ctx = LEAF.ctx, taken = [[31, 170, 13], [-2, 170, 13], [27, 152, 10], [1, 147, 12], [-12, 118, 20], [28, 119, 11], [-32, 176, 14], [44, 128, 9], [-40, 146, 9], [-36, 36, 10], [50, 224, 26], [86, 230, 24], [86, 208, 11], [116, 211, 9], [130, 210, 8], [146, 210, 9], [252, 98, 12], [277, 93, 20], [265, 152, 10], [279, 148, 11], [262, 128, 8], [212, -32, 22], [224, -36, 22], [236, -40, 22], [248, -45, 22]];
  const ok = (p) => Math.hypot(p[0] - cx, p[1] - cy) < R - 4 && !inPoly(OUTLINE, p[0], p[1]) && lineDist(p, OUTLINE, true) > 4.5 && lineDist(p, hw) > 14.5 && lineDist(p, fr) > 7.5 && !taken.some((t) => Math.hypot(p[0] - t[0], p[1] - t[1]) < t[2]);
  const uv = (p) => toUV(p), south = (p) => { const [u, v] = uv(p); return v < 0 && v > -62 && u > 0 && u < 172; };
  for (const p of scatter(r, [-56, -100, 62, 180], 150, 6.6, (p) => ok(p) && !south(p) && (p[0] < 56))) k.tree(r.pick(['ctx-broad', 'ctx-tall', 'ctx-broad', 'ctx-round', 'ctx-palm']), p[0], p[1], r.r(0.85, 1.3), ctx);
  for (const p of scatter(r, [20, -100, 176, -30], 70, 7, (p) => ok(p) && !south(p))) k.tree(r.pick(['ctx-broad', 'ctx-tall', 'ctx-round']), p[0], p[1], r.r(0.85, 1.25), ctx);
  const th = [[78, 150, 15], [101, 141, 10], [118, 160, 14], [146, 137, 11], [160, 158, 13], [186, 125, 12], [205, 150, 15], [228, 118, 11], [222, 163, 10], [92, 166, 9], [176, 168, 8], [132, 124, 7], [232, 140, 8]];
  for (const p of scatter(r, [60, 92, 244, 176], 210, 3.1, (p) => ok(p) && p[1] > 90 && p[0] < 242 && th.some((t) => Math.hypot(p[0] - t[0], (p[1] - t[1]) * 1.4) < t[2] * r.r(0.55, 1)))) k.tree(r() < 0.24 ? 'ctx-round' : 'ctx-bush', p[0], p[1], r.r(1.1, 2.2), ctx);
  for (const p of scatter(r, [236, -20, 290, 86], 34, 7, (p) => ok(p))) k.tree(r.pick(['ctx-bush', 'ctx-round', 'ctx-broad']), p[0], p[1], r.r(0.8, 1.2), ctx);
  for (const p of scatter(r, [240, 86, 290, 172], 26, 7.5, (p) => ok(p))) k.tree(r.pick(['ctx-round', 'ctx-broad']), p[0], p[1], r.r(0.8, 1.05), ctx);
  for (const p of scatter(r, [90, 200, 250, 240], 34, 7.5, (p) => ok(p))) k.tree(r.pick(['ctx-round', 'ctx-broad', 'ctx-bush']), p[0], p[1], r.r(0.8, 1.15), ctx);
  // power poles along the front road and street lights on the highway median
  const P = C('#DED5C5');
  for (const [x, y, dx, dy] of along(fr, 27, 5.4, 8)) { if (Math.hypot(x - cx, y - cy) > R - 2) continue; k.obj(x, y); k.box(x, y, 0.32, 0.32, 9, P); k.bar([x - dy * 1.1, y + dx * 1.1, 8.3], [x + dy * 1.1, y - dx * 1.1, 8.3], 0.16, P); }
  for (const [x, y, dx, dy] of along(hw, 32, 0, 6)) { if (Math.hypot(x - cx, y - cy) > R - 3) continue; k.obj(x, y); k.box(x, y, 0.24, 0.24, 9.5, P); k.bar([x - dy * 2.6, y + dx * 2.6, 9.5], [x + dy * 2.6, y - dx * 2.6, 9.5], 0.14, P); }
}

/* ───────── shared bits inside the plot ───────── */
const FRONT = OUV.slice(6, 8);                                    // NE corner, SE corner
const fu = (v) => FRONT[1][0] + (FRONT[0][0] - FRONT[1][0]) * (v - FRONT[1][1]) / (FRONT[0][1] - FRONT[1][1]);   // front line: u at a given v
function edgeWall(k, h, th, col, cap) {                           // N, W, S sides (the front has its own fence)
  const n = OUV.length;
  for (let i = 0; i < n; i++) {
    if (i === 6) continue;
    const a = OUV[i], b = OUV[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 12));
    for (let j = 0; j < m; j++) { const p = [a[0] + (b[0] - a[0]) * j / m, a[1] + (b[1] - a[1]) * j / m], q = [a[0] + (b[0] - a[0]) * (j + 1) / m, a[1] + (b[1] - a[1]) * (j + 1) / m]; k.obj((p[0] + q[0]) / 2, (p[1] + q[1]) / 2); k.strip([p, q], th, 0, col, { h, mat: 'm', top: cap || col }); }
  }
}

/* ───────── state 0: the land as it is ───────── */
export function now(k) {
  const white = C('#F3F2EE'), conc = C('#BDB8AF'), brick = C('#B0613F'), dark = C('#2B2D30'), maroon = C('#7A3A37'), r = rng(9);
  k.in(F, (q) => {
    q.obj(80, 44); q.patch(OUV, 0.05, C('#AC8673'), { kind: 1 });
    edgeWall(q, 2.15, 0.2, conc, C('#CFCAC1'));
    // front fence: white base and posts, maroon rails, set back at the gate
    const run = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 3.1)); for (let i = 0; i <= m; i++) { const p = [a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m]; q.obj(p[0], p[1]); q.box(p[0], p[1], 0.32, 0.32, 1.75, white); if (i < m) { const n = [a[0] + (b[0] - a[0]) * (i + 1) / m, a[1] + (b[1] - a[1]) * (i + 1) / m]; q.strip([p, n], 0.22, 0, white, { h: 0.55, mat: 'm' }); q.strip([p, n], 0.07, 0.62, maroon, { h: 0.9, mat: 'm' }); q.strip([p, n], 0.2, 1.52, white, { h: 0.12, mat: 'm' }); } } };
    run([fu(0) + 0.5, 0.4], [fu(36), 36]); run([fu(36), 36], [4.6, 42.5]); run([4.6, 42.5], [4.6, 60.5]); run([4.6, 65.5], [fu(66), 66]); run([fu(66), 66], [fu(88) + 0.4, 88.2]);
    q.obj(0, 50); q.patch([[fu(36.500), 36.5], [4.3, 42.8], [4.3, 65.2], [fu(65.500), 65.5]], 0.09, C('#A9A8A5'), { kind: 0 });
    // guard house with the blue roof
    q.obj(1.2, 62.4); q.box(1.2, 62.4, 5, 5.4, 0.85, white); q.box(1.2, 62.4, 3.2, 3.2, 2.7, white, { y: 0.85 }); q.box(1.2, 62.4, 3.3, 3.3, 1.05, dark, { y: 1.75, mat: 'g' }); q.hip(1.2, 62.4, 3.6, 3.6, 3.6, 4.9, { roof: C('#2E7DBD'), over: 0.75, edge: C('#256AA3') });
    car(q, 0.9, 44.6, 74, '#F5F5F3'); car(q, 0.9, 49.2, 90, '#F0F1F2'); car(q, 0.7, 54.4, 84, '#3A3D42');
    // the two-bay shed (white metal roof, brick below, open above)
    const shed = (u, v, w, d) => {
      q.obj(u, v); q.box(u, v, w, d, 0.18, C('#C8C4BB'));
      q.gable(u, v, w, d, 5.1, 6.9, { axis: 'v', walls: false, roof: C('#EDEEEE'), over: 0.5, th: 0.12, edge: C('#DADBDB'), soffit: C('#A9ABAD') });
      const c = [[u - w / 2 + 0.3, v - d / 2 + 0.3], [u + w / 2 - 0.3, v - d / 2 + 0.3], [u + w / 2 - 0.3, v + d / 2 - 0.3], [u - w / 2 + 0.3, v + d / 2 - 0.3]];
      for (let i = 0; i < 4; i++) { const a = c[i], b = c[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(L / 4.6); for (let j = 0; j < m; j++) { const p = [a[0] + (b[0] - a[0]) * j / m, a[1] + (b[1] - a[1]) * j / m], n = [a[0] + (b[0] - a[0]) * (j + 1) / m, a[1] + (b[1] - a[1]) * (j + 1) / m]; q.box(p[0], p[1], 0.36, 0.36, 5.05, white); if (!(i % 2 === 1 && j % 3 === 1)) q.strip([p, n], 0.16, 0, brick, { h: 1.9, mat: 'm', top: C('#C98261') }); q.strip([p, n], 0.2, 4.75, white, { h: 0.3, mat: 'm' }); } }
      for (let j = 1; j < 5; j++) { const y = v - d / 2 + d * j / 5; q.bar([u - w / 2, y, 5.0], [u + w / 2, y, 5.0], 0.16, C('#8E8F90')); q.bar([u - w / 2, y, 5.0], [u, y, 6.7], 0.14, C('#8E8F90')); q.bar([u + w / 2, y, 5.0], [u, y, 6.7], 0.14, C('#8E8F90')); }
    };
    shed(80.8, 40.8, 19.4, 26.6); shed(60.6, 36.6, 19.6, 23);
    // brick building with the dark roof
    q.obj(61.8, 58.4); q.box(61.8, 58.4, 21.6, 14.4, 2.1, brick); q.box(61.8, 58.4, 21.2, 14.0, 1.5, dark, { y: 2.1 }); q.box(61.8, 58.4, 21.8, 14.6, 0.75, white, { y: 3.6 });
    for (let i = 0; i <= 5; i++) for (const s of [-1, 1]) q.box(61.8 - 10.8 + i * 4.32, 58.4 + s * 7.2, 0.4, 0.4, 4.2, white); for (let i = 1; i < 4; i++) for (const s of [-1, 1]) q.box(61.8 + s * 10.8, 58.4 - 7.2 + i * 3.6, 0.4, 0.4, 4.2, white);
    q.gable(61.8, 58.4, 21.8, 14.6, 4.35, 6.3, { axis: 'v', y: 4.2, wall: C('#A9ABAC'), roof: C('#6A6B6D'), over: 0.9, edge: C('#7E7F80') });
    // the old timber-roofed hall: columns, beams and what is left of the tiles
    const wood = C('#6B4F41'), post = C('#C2BCB2'), tile = [C('#57524E'), C('#4C4744'), C('#665C55'), C('#5F4E45'), C('#767069')];
    const hall = (u0, u1, v0, v1, nu, nv, keep) => {
      const roof = (v) => 3.5 + 1.7 * (1 - Math.abs((v - (v0 + v1) / 2) / ((v1 - v0) / 2)));
      q.obj((u0 + u1) / 2, (v0 + v1) / 2); q.box((u0 + u1) / 2, (v0 + v1) / 2, u1 - u0, v1 - v0, 0.12, C('#A7A098'));
      for (let i = 0; i <= nu; i++) { const u = u0 + (u1 - u0) * i / nu; for (let j = 0; j <= nv; j++) { const v = v0 + (v1 - v0) * j / nv; if (j === 0 || j === nv || i % 2 === 0) q.box(u, v, 0.32, 0.32, roof(v) - 0.1, post); if (j < nv) q.bar([u, v, roof(v)], [u, v0 + (v1 - v0) * (j + 1) / nv, roof(v0 + (v1 - v0) * (j + 1) / nv)], 0.2, wood); } }
      const mv = nv * 2; for (let j = 0; j <= mv; j++) { const v = v0 + (v1 - v0) * j / mv; q.bar([u0, v, roof(v) + 0.12], [u1, v, roof(v) + 0.12], 0.13, wood); }
      const cu = Math.round((u1 - u0) / 1.9), cv = nv * 2;
      for (let i = 0; i < cu; i++) for (let j = 0; j < cv; j++) { if (r() > keep) continue; const a = u0 + (u1 - u0) * i / cu, b = u0 + (u1 - u0) * (i + 1) / cu, c = v0 + (v1 - v0) * j / cv, d = v0 + (v1 - v0) * (j + 1) / cv, h = 0.22 + r() * 0.08; q.face('m', [[a, c, roof(c) + h], [b, c, roof(c) + h], [b, d, roof(d) + h], [a, d, roof(d) + h]], r.pick(tile), [(a + b) / 2, (c + d) / 2, -20]); }
    };
    hall(94, 130, 38.5, 56, 7, 4, 0.74); hall(92.5, 107, 28.6, 38.3, 3, 2, 0.4);
    q.obj(105, 31.5); q.gable(104.6, 31.6, 6, 6.6, 3, 3.8, { axis: 'v', wall: C('#D9D3C8'), roof: C('#E9E6DF'), over: 0.3 });
    // covered walkway along the north side, the overgrown yard beside it
    q.obj(104, 61); q.patch([[95, 57.2], [130, 57.2], [130, 65], [95, 65]], 0.09, C('#8B9468'), { kind: 2 }); q.patch(blob(108, 61.2, 8.5, 2.1, 3), 0.11, C('#7D8C7A'), { mat: 'w' });
    const walk = (a, b, w) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(L / 4.4); q.obj((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); q.strip([a, b], w, 3.0, C('#7C7D7E'), { h: 0.16, mat: 'm', top: C('#88898A') }); q.strip([a, b], w - 0.6, 0.02, C('#B8B2A8'), { h: 0.12, mat: 'm' }); for (let i = 0; i <= m; i++) for (const s of [-1, 1]) { const t = i / m, dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L; q.box(a[0] + dx * L * t - dy * s * (w / 2 - 0.25), a[1] + dy * L * t + dx * s * (w / 2 - 0.25), 0.22, 0.22, 3, C('#DEDAD2')); } };
    walk([75, 67.2], [133, 67.2], 3.3); walk([132, 65.6], [132, 57], 3.0);
    // long white store at the back
    q.at(162.6, 69, 7.4, (s) => { s.obj(0, 0); s.gable(0, 0, 8, 23.6, 3.1, 3.9, { axis: 'v', wall: C('#E9E7E1'), roof: C('#F1F1EF'), over: 0.4, edge: C('#D9D9D6') }); for (let i = 0; i < 5; i++) s.box(-4.02, -9 + i * 4.5, 0.08, 2.4, 2.1, C('#8D9196'), { y: 0.1 }); });
    // water tower and pump house
    q.obj(92.9, 82.4); q.cyl(92.9, 82.4, 1.25, 0.9, 0, 0.8, C('#4A4D52')); q.cyl(92.9, 82.4, 0.42, 0.34, 0.8, 10.6, white, { cap: false }); q.cyl(92.9, 82.4, 0.34, 1.75, 10.6, 12.2, white, { cap: false, n: 18 }); q.cyl(92.9, 82.4, 1.75, 1.75, 12.2, 12.9, white, { cap: false, n: 18 }); q.cyl(92.9, 82.4, 1.75, 0.5, 12.9, 13.9, white, { n: 18 });
    q.obj(87.6, 81.2); q.box(87.6, 81.2, 2.6, 2.6, 2.4, C('#8C8880'), { top: C('#6F6B65') });
    for (const [u, v] of [[14, 24], [30, 75], [40, 12], [118, 80], [146, 12], [150, 84]]) { q.obj(u, v); q.box(u, v, 0.18, 0.18, 7, C('#A9A59D')); q.bar([u, v, 7], [u + 1.3, v, 7.2], 0.12, C('#A9A59D')); }
  });
  // trees where they stand today (plan metres)
  const T = [['broad', 184.5, 89, 1.12], ['broad', 195.5, 86.5, 1.1], ['tall', 188.5, 80, 0.98], ['broad', 185, 76.5, 1.0], ['broad', 190, 69.8, 1.0], ['broad', 199.4, 71.4, 1.16], ['tall', 183, 64, 1.05], ['broad', 186.4, 58.6, 1.18], ['round', 184.5, 51, 1.35], ['round', 194.6, 56, 1.2], ['round', 195.5, 47, 1.5], ['broad', 166.4, 36.6, 1.3], ['broad', 173, 37.6, 0.95], ['round', 193.5, 34.5, 1.45], ['round', 180.6, 47.6, 1.4], ['palm', 177.4, 91.2, 1.0], ['palm', 190.4, 92.4, 0.92], ['palm', 176.3, 55.2, 1.08], ['palm', 179.6, 58.2, 1.0], ['palm', 174.8, 51.4, 0.95], ['bush', 178.8, 52.4, 1.3], ['bush', 88.6, 108, 1.4], ['bush', 94, 114, 1.2], ['bush', 27, 44, 1.6], ['round', 76.5, 127, 1.5]];
  for (const [t, x, y, s] of T) k.tree(t, x, y, s);
}

/* ───────── pieces that belong to this plot ───────── */
function frontNew(q, col, gates) {                                 // clean white wall, planted, with a gate
  const g0 = gates[0], g1 = gates[1], seg = (v0, v1) => { const m = Math.max(1, Math.round((v1 - v0) / 10)); for (let i = 0; i < m; i++) { const a = v0 + (v1 - v0) * i / m, b = v0 + (v1 - v0) * (i + 1) / m; q.obj(fu((a + b) / 2), (a + b) / 2); q.strip([[fu(a) + 0.4, a], [fu(b) + 0.4, b]], 0.3, 0, C(WHITE), { h: 1.7, mat: 'm' }); } };
  seg(0.3, g0); seg(g1, 88.3); for (const v of gates) { q.obj(fu(v), v); q.box(fu(v) + 0.4, v, 1.1, 1.1, 2.7, C(col)); q.box(fu(v) + 0.4, v, 1.3, 1.3, 0.16, C(WHITE), { y: 2.7 }); q.glow(fu(v), v, 5); }
}
const greenEdge = (k, q, r, every, types, gap = 3.2) => { const L = PLOT_IN(gap), n = L.length; for (let i = 0; i < n; i++) { if (i === 6) continue; const a = L[i], b = L[(i + 1) % n]; for (const p of along([a, b], every, 0, every / 2)) q.tree(r.pick(types), p[0], p[1], r.r(0.85, 1.12)); } };

/* ───────── idea 1: one family, several houses ───────── */
export function family(k) {
  const r = rng(31);
  k.in(F, (q) => {
    q.obj(80, 44); q.patch(OUV, 0.05, C(LAWN), { kind: 2 }); edgeWall(q, 2.15, 0.24, C(WHITE)); frontNew(q, TIMBER, [46.5, 55.5]);
    const P = C(PATH), lane = smooth([[52, 62], [57, 75], [70, 81], [100, 82], [136, 81.5], [152, 76], [156, 60], [156.5, 34], [163, 14], [177, 4], [186, -12], [187, -34]], 5);
    q.obj(20, 51); q.patch([[fu(47.5), 47.5], [40, 47.6], [40, 54.4], [fu(54.5), 54.5]], 0.08, P); q.patch(circle(48, 51, 12.4, 44), 0.085, P); q.strip(lane, 4, 0.08, P);
    q.obj(48, 51); q.prism(circle(48, 51, 4.6, 30), 0.35, C('#EFE9DC'), { mat: 'm', topMat: 'gnd', top: C('#86A860'), kind: 2 }); q.tree('broad', 48, 51, 1.25, null, 0.3); for (let i = 0; i < 10; i++) q.tree('bush', 48 + Math.cos(i * 0.628) * 3.5, 51 + Math.sin(i * 0.628) * 3.5, 0.62, LEAF.flower, 0.3);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { q.tree('palm', 3 + i * 6.2, 51 + s * 5.8, 1.06); lamp(q, 6 + i * 6.2, 51 + s * 4.3); }
    villa(q, 75, 50); const wall = C(WHITE), slab = C('#FDFCF8');
    sala(q, 98, 68.500, 6.6, 6.6); q.strip(smooth([[93, 60.5], [95.5, 63], [98, 65]], 4), 1.8, 0.08, P);
    // garage
    q.obj(55, 74); q.box(47.5, 73.6, 15, 9.4, 3.1, wall); q.box(47.5, 73.6, 17, 11, 0.32, slab, { y: 3.1 }); q.box(47.5, 73.6, 15.8, 9.8, 0.16, slab, { y: 3.42, topMat: 'gnd', top: C('#8DA968') }); for (let i = 0; i < 3; i++) q.box(42.6 + i * 4.8, 68.85, 3.9, 0.12, 2.5, C('#6F665C'), { y: 0.1 }); q.patch([[40, 68.9], [55, 68.9], [54, 62], [44, 62]], 0.082, P); car(q, 44, 65.6, 88, '#2F3338'); car(q, 57.4, 53, 60, '#F4F4F2');
    // garden with a pond
    pond(q, 121, 27, 11.5, 13, 8); q.strip(smooth([[98, 38], [106, 30], [106.5, 16], [116, 8.500], [130, 9], [136, 20], [136, 34], [126, 44], [112, 46], [102.5, 45]], 6), 1.9, 0.075, P); sala(q, 134.500, 12.5, 5, 5); for (const [u, v] of [[106, 24], [122, 8], [136.500, 27], [119, 45], [104, 36]]) lamp(q, u, v);
    // relatives' houses
    cottage(q, 144, 66, 0); cottage(q, 144, 44, 0); cottage(q, 144, 22, 0, { roof: '#5A4B40' }); cottage(q, 178, -20.500, 180 + 9, { roof: DARK }); cottage(q, 176.5, -40, 180 + 9, { roof: '#5A4B40' });
    for (const v of [66, 44, 22]) { q.obj(152, v); q.strip([[149.5, v + 5], [156, v + 5]], 3, 0.078, P); } car(q, 153.5, 70.6, 95, '#D9D7D2'); car(q, 153.4, 26.6, 95, '#7B1F22');
    // vegetable beds near the cottages
    for (let i = 0; i < 5; i++) { q.obj(184, 9); q.box(189 + i * 2.4 - 6, 9, 1.4, 7, 0.4, C('#A98A63'), { top: C(['#7FA64B', '#A5C45C', '#6E9A44', '#8FAF4F', '#9DBB57'][i]) }); }
    for (const [t, u, v, s] of [['broad', 16, 20, 1.15], ['broad', 28, 12, 1.05], ['tall', 36, 26, 1.0], ['broad', 12, 74, 1.1], ['broad', 24, 80, 1.05], ['round', 22, 30, 1.2], ['flower', 10, 36, 1.3], ['flower', 30, 38, 1.2], ['flower', 14, 62, 1.2], ['flower', 30, 64, 1.3], ['broad', 62, 18, 1.2], ['broad', 74, 12, 1.0], ['tall', 88, 18, 1.0], ['round', 96, 28, 1.3], ['flower', 100, 34, 1.2], ['broad', 108, 58, 1.15], ['broad', 118, 66, 1.1], ['tall', 128, 58, 1.0], ['flower', 110, 72, 1.3], ['round', 124, 74, 1.3], ['broad', 131, 40, 0.95], ['flower', 112, 40, 1.1], ['round', 100, 12, 1.4], ['palm', 86, 66.500, 1.0], ['palm', 89, 69.5, 0.9], ['palm', 92, 33, 1.0], ['palm', 88, 31, 0.92], ['broad', 170, 4, 1.05], ['flower', 194, -2, 1.2], ['round', 190, -46, 1.4], ['broad', 180, -48.5, 0.95], ['round', 169, -30, 1.2], ['flower', 62, 66, 1.1], ['round', 34, 74, 1.2]]) q.tree(t, u, v, s);
    for (let i = 0; i < 9; i++) { q.tree('bush', 67.2, 37 + i * 1.3, 0.75); q.tree('bush', 67.2, 57 + i * 1.1, 0.75); }
    greenEdge(k, q, r, 7.2, ['tall', 'broad', 'round']); for (const p of along([[fu(3) + 2.6, 3], [fu(44) + 2.6, 44]], 1.9)) q.tree('bush', p[0], p[1], 0.95); for (const p of along([[fu(58) + 2.6, 58], [fu(86) + 2.6, 86]], 1.9)) q.tree('bush', p[0], p[1], 0.95);
  });
}

/* ───────── idea 2: a farm close to the city ───────── */
export function farm(k) {
  const r = rng(47);
  k.in(F, (q) => {
    const P = C('#E3D8C1'), soil = C('#B79A78');
    q.obj(80, 44); q.patch(OUV, 0.05, C('#A3B878'), { kind: 2 }); edgeWall(q, 2.15, 0.2, C('#EAE4D7')); frontNew(q, '#6D8B57', [46, 56]);
    q.obj(70, 51); q.patch([[fu(47), 47], [158, 47.6], [158, 53.2], [fu(55), 55]], 0.08, P); q.patch([[38, 53], [43, 53], [43, 85.5], [38, 85.5]], 0.078, P); q.patch([[38, 4], [42, 4], [42, 48], [38, 48]], 0.078, P); q.patch([[93, 4], [97, 4], [97, 48], [93, 48]], 0.078, P);
    q.strip(smooth([[156, 50], [164, 40], [168, 20], [176, 6], [186, -10], [187, -44]], 6), 3.6, 0.079, P);
    // shop, café and parking by the road
    shop(q, 22, 70);
    q.obj(18, 26); q.patch([[2, 10], [33, 10], [33, 44.5], [2, 44.5]], 0.075, C('#D5CDBE')); for (let i = 0; i <= 9; i++) for (const u of [7.5, 27.5]) q.patch([[u - 2.6, 12 + i * 3.3 - 0.06], [u + 2.6, 12 + i * 3.3 - 0.06], [u + 2.6, 12 + i * 3.3 + 0.06], [u - 2.6, 12 + i * 3.3 + 0.06]], 0.09, C('#FBF8F1')); q.box(17.5, 26.5, 2.6, 28, 0.2, C('#F0EADC'), { top: C('#8FAE66') });
    [[0, 7.5, '#F2F2F0'], [1, 7.5, '#3A3D42'], [3, 7.5, '#7B1F22'], [4, 7.5, '#E5E3DD'], [6, 7.5, '#5D6B78'], [0, 27.5, '#F4F4F2'], [2, 27.5, '#DAD7D0'], [3, 27.5, '#2F3338'], [7, 27.5, '#F0F0EE'], [5, 27.5, '#8E9AA3']].forEach(([i, u, c]) => car(q, u, 13.65 + i * 3.3, u < 10 ? 180 : 0, c));
    // tunnels
    for (let i = 0; i < 10; i++) tunnelHouse(q, 51 + i * 9.7, 69.5, 0, i);
    // open beds
    const beds = ['#6F9A3E', '#8DB34A', '#A9C75F', '#7B4A57', '#9DBF55', '#5F8C3C', '#C3CF6B']; for (let i = 0; i < 23; i++) { const u = 45.6 + i * 2.06; q.obj(u, 25); q.box(u, 25.500, 1.35, 41, 0.36, C('#9C7B58'), { topMat: 'gnd', top: C(beds[(Math.floor(i / 3) * 2 + (i % 3 === 1 ? 1 : 0)) % 7]) }); }
    // glasshouse: four ridges
    glasshouse(q, 113.3, 26);
    // packing house with solar roof, tanks, pond
    packing(q, 150.5, 70);
    car(q, 139.4, 66, 178, '#6D8B57', true); car(q, 139.4, 75, 182, '#F2F2EE', true); for (const [u, v] of [[133.5, 58.5], [133.5, 63.3]]) { q.obj(u, v); q.cyl(u, v, 1.9, 1.9, 0, 4.4, C('#D7DBDD'), { n: 20 }); q.cyl(u, v, 1.9, 0.2, 4.4, 5.1, C('#C5CACD'), { n: 20 }); }
    pond(q, 146, 25, 9.5, 14, 4); q.box(146, 41.5, 3, 2.4, 2, C(WHITE), { top: C(DARK) });
    // orchard in the back leg
    const L = PLOT_IN(4.2); for (let u = 164; u < 206; u += 6) for (let v = -52; v < 24; v += 6) if (inPoly(L, u, v) && lineDist([u, v], [[156, 50], [164, 40], [168, 20], [176, 6], [186, -10], [187, -44]]) > 3.6) q.tree('fruit', u + r.r(-0.3, 0.3), v + r.r(-0.3, 0.3), r.r(0.95, 1.15));
    for (const [t, u, v, s] of [['broad', 34.5, 60, 0.95], ['round', 36, 84, 1.3], ['broad', 8, 84, 1.0], ['round', 17.5, 14, 1.15], ['round', 17.5, 20.5, 1.15], ['round', 17.5, 27, 1.15], ['round', 17.5, 33.5, 1.15], ['round', 17.5, 39.500, 1.15], ['tall', 160, 82, 0.95], ['round', 158, 10, 1.3], ['flower', 5, 57.5, 1.1], ['flower', 30, 56.5, 1.1]]) q.tree(t, u, v, s);
    for (const p of along([[fu(3) + 2.4, 3], [fu(44) + 2.4, 44]], 1.9)) q.tree('bush', p[0], p[1], 0.85); for (const p of along([[fu(58) + 2.4, 58], [fu(86) + 2.4, 86]], 1.9)) q.tree('bush', p[0], p[1], 0.85); for (let i = 0; i < 9; i++) lamp(q, 8 + i * 17, 46.4);
  });
}

/* ───────── idea 3: a holiday house in its own garden ───────── */
export function holiday(k) {
  const r = rng(63);
  k.in(F, (q) => {
    const P = C('#E6DDC9'), drive = smooth([[fu(52), 52], [8, 53], [22, 60], [38, 63], [52, 58], [60, 52]], 7);
    q.obj(80, 44); q.patch(OUV, 0.05, C('#97B46D'), { kind: 2 }); edgeWall(q, 2.15, 0.24, C('#EFEADF')); frontNew(q, '#5A4B40', [48.5, 56]);
    q.obj(30, 56); q.strip(drive, 4.4, 0.08, P); q.patch(circle(60, 51, 8, 36), 0.082, P);
    barnhouse(q, 76, 46);
    q.obj(62, 68); q.box(59.5, 69.5, 9, 7, 0.24, C('#4A4D51'), { y: 2.7 }); for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(59.5 + a * 4.1, 69.5 + b * 3.1, 0.2, 0.2, 2.7, C(TIMBER)); q.patch([[54.5, 65.5], [64.5, 65.5], [64.5, 73.5], [54.5, 73.5]], 0.079, P); car(q, 57.4, 69.4, 88, '#F2F2F0'); car(q, 61.8, 69.4, 92, '#34404A');
    // pond, pier, pavilion
    pond(q, 117, 38, 11, 19, 12); q.obj(108, 33); q.box(107.5, 33, 9, 1.7, 0.4, C(DECK)); sala(q, 105, 14.500, 6, 6); q.obj(117, 36); q.prism(blob(118.5, 45, 3, 2.6, 5, 18), 0.4, C('#D9CFB8'), { mat: 'm', topMat: 'gnd', top: C('#8FAE66'), kind: 2 }); q.tree('broad', 118.500, 45, 0.85, null, 0.3);
    q.strip(smooth([[98, 27], [103, 19], [112, 13], [126, 13], [132, 26], [131.500, 48], [126, 61], [112, 64], [100, 60]], 6), 1.7, 0.075, P);
    // orchard: rows at the back and in the leg
    const L = PLOT_IN(5); for (let u = 138; u < 206; u += 6.4) for (let v = -52; v < 86; v += 6.4) if (inPoly(L, u, v) && Math.hypot(u - 183, v + 38) > 11) q.tree('fruit', u + r.r(-0.25, 0.25), v + r.r(-0.25, 0.25), r.r(0.98, 1.18));
    q.obj(183, -38); q.patch(circle(183, -38, 7, 30), 0.078, P); for (let i = 0; i < 8; i++) q.box(183 + Math.cos(i * 0.785) * 4.4, -38 + Math.sin(i * 0.785) * 4.4, 1.0, 1.0, 0.45, C(TIMBER)); q.cyl(183, -38, 0.9, 0.9, 0, 0.45, C('#6E6961')); q.glow(183, -38, 9, 0.12, 0.26);
    // front garden, loose groups of trees
    const no = (p) => inPoly(PLOT_IN(3.4), p[0], p[1]) && lineDist(p, drive) > 4.4 && Math.hypot(p[0] - 60, p[1] - 51) > 10.500 && !(p[0] > 52 && p[1] > 62 && p[1] < 76);
    for (const p of scatter(r, [0, 2, 66, 87], 46, 5.6, no)) q.tree(r.pick(['broad', 'tall', 'broad', 'round', 'flower', 'tall']), p[0], p[1], r.r(0.9, 1.25));
    for (const p of scatter(r, [66, 2, 134, 26], 15, 6.5, (p) => no(p) && Math.hypot(p[0] - 105, p[1] - 14.5) > 7 && lineDist(p, [[98, 27], [112, 13], [126, 13], [132, 26]]) > 3 && Math.hypot(p[0] - 117, p[1] - 30) > 17)) q.tree(r.pick(['broad', 'tall', 'flower']), p[0], p[1], r.r(0.9, 1.15));
    for (const p of scatter(r, [70, 70, 134, 87], 16, 6.5, (p) => no(p) && lineDist(p, [[87, 63], [96, 63]]) > 8)) q.tree(r.pick(['broad', 'tall', 'round', 'flower']), p[0], p[1], r.r(0.9, 1.15));
    for (const [t, u, v, s] of [['palm', 84.500, 25.5, 1.0], ['palm', 88, 24, 0.95], ['palm', 97, 56, 1.0], ['palm', 100, 54, 0.92], ['flower', 69, 26, 1.2], ['flower', 84, 71, 1.2], ['bush', 68.8, 34, 1], ['bush', 68.8, 36, 1], ['bush', 68.8, 47, 1], ['bush', 68.8, 58, 1]]) q.tree(t, u, v, s);
    for (const p of along(drive, 7, 3.2, 4)) lamp(q, p[0], p[1]); for (const p of along([[fu(3) + 2.6, 3], [fu(46) + 2.6, 46]], 1.9)) q.tree('bush', p[0], p[1], 0.95); for (const p of along([[fu(58) + 2.6, 58], [fu(86) + 2.6, 86]], 1.9)) q.tree('bush', p[0], p[1], 0.95);
  });
}
