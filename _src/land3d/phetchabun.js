/* Phetchabun, Highway 2275 (110-1-59 rai). Outline: Department of Lands parcels (as in _src/land/phetchabun.json, metres east/north).
   Orchard rows, eucalyptus, the cleared field, tracks and ponds are traced on the georeferenced satellite view and the owner's
   drone photos brought to scale (images/phetchabun/gallery-04, overview-01); tree heights estimated from gallery-01 and gallery-03. */
import { C, rng } from './kit.js';
import { DARK, DECK, GLASS, TIMBER, WHITE, along, blob, car, circle, cottage, glasshouse, hall, hedge, inPoly, inset, lamp, lineDist, parasol, parking, pond, pool, sala, scatter, silo, smooth, surround, tank, tunnelHouse, wallRun } from './pieces.js';

export const OUTLINE = [[0, 393.5], [279.7, 374.94], [685.79, 351.28], [683.69, 234.78], [677.4, 0], [553.42, 35.64], [381.82, 123.08], [308.15, 138.65], [239.58, 154.83], [197.65, 166.5], [10.78, 186.87]];
export const ROAD = [[-37, 700], [-33.5, 525], [-28, 430], [-21, 330], [-13.6, 230], [-6.4, 150], [2, 60], [10, -40], [20, -160], [30, -300]];
const NLANE = [[-16, 402], [60, 397.4], [200, 389], [280, 383.6], [400, 377], [560, 368], [690, 361.4], [820, 355], [990, 347]];
export const PLOT = { center: [343, 212], R: 430, lat: 15.8632, lon: 101.1226, gate: [5.6, 292], dir: [0.075, -0.997] };
const MID = [[5, 303.4], [60, 302.6], [180, 301], [262, 299], [372, 295.4], [500, 291.6], [683, 287.4]];
/** trees in rows inside a polygon: gx, gy = spacing, deg = row direction, j = wobble, keep = share planted */
function rows(k, r, poly, o) {
  const a = (o.deg ?? -3.4) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), xs = poly.map((p) => p[0] * c + p[1] * s), ys = poly.map((p) => -p[0] * s + p[1] * c), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), j = o.j ?? 0.8;
  for (let v = y0 + (o.v0 ?? o.gy / 2), m = 0; v < y1; v += o.gy, m++) for (let u = x0 + (o.stag && m % 2 ? o.gx : o.gx / 2); u < x1; u += o.gx) { const q = [u + r.r(-j, j), v + r.r(-j, j)], p = [q[0] * c - q[1] * s, q[0] * s + q[1] * c]; if (!inPoly(poly, p[0], p[1]) || r() > (o.keep ?? 1) || (o.not && o.not(p))) continue; k.tree(Array.isArray(o.t) ? r.pick(o.t) : o.t, p[0], p[1], r.r(...(o.s || [0.9, 1.1])), o.tint); }
}

export function context(k) {
  const I = ['#E4DAC6', '#E1DEC8', '#DADDC6', '#E6DECC', '#D5DBC2', '#E2D6C2'], f = (p, i, kind) => ({ p, c: I[i], kind });
  surround(k, {
    center: PLOT.center, R: PLOT.R, outline: OUTLINE, seed: 61, ground: '#E9E1D1',
    fields: [
      f([[230, 392], [396, 383], [398, 520], [234, 520]], 0, 5.48), f([[400, 383], [514, 376], [516, 510], [402, 516]], 5, 5.48), f([[518, 376], [698, 367], [700, 470], [560, 520], [518, 512]], 0, 5.49), f([[0, 455], [228, 446], [230, 640], [-10, 640]], 4, 3), f([[234, 524], [560, 524], [560, 640], [234, 640]], 2, 3),
      f([[702, 366], [830, 358], [834, 480], [704, 480]], 4, 3), f([[688, 352], [742, 349], [738, 0], [680, 0]], 2, 3), f([[752, 348], [834, 344], [826, 0], [746, 0]], 3, 5.49), f([[688, -4], [840, -14], [834, -120], [640, -60]], 1, 3),
      f([[30, 180], [196, 160], [190, 90], [34, 100]], 1, 3), f([[210, 160], [380, 117], [372, 100], [222, 118]], 3, 3), f([[222, 114], [378, 98], [356, 30], [290, 26]], 0, 5.96), f([[386, 118], [552, 30], [540, 2], [366, 26]], 5, 5.35), f([[556, 30], [676, -4], [690, -46], [560, -10]], 3, 5.92), f([[60, 14], [250, 14], [250, -44], [36, -44]], 0, 5.99),
      f([[30, -50], [500, -50], [500, -130], [30, -130]], 1, 5.99), f([[256, 8], [540, -8], [640, -80], [260, -46]], 4, 3), f([[30, -134], [620, -140], [620, -240], [30, -240]], 0, 3),
      f([[-40, 500], [-300, 500], [-300, 404], [-40, 400]], 2, 3), f([[-38, 392], [-300, 386], [-300, 320], [-34, 322]], 5, 5.0), f([[-34, 316], [-300, 312], [-300, 240], [-26, 244]], 0, 3), f([[-24, 236], [-300, 232], [-300, 150], [-18, 152]], 4, 5.02), f([[-16, 146], [-300, 144], [-300, 20], [-6, 20]], 1, 3), f([[-4, 14], [-300, 10], [-300, -160], [8, -160]], 3, 3),
    ],
    water: [[[-240, 158], [-166, 156], [-162, 196], [-236, 196]], [[108, 104], [142, 104], [142, 118], [110, 120]], blob(196, 142, 9, 6, 3)],
    roads: [{ l: ROAD, w: 23, median: 3.4, dash: [-6.6, 6.6], edge: [-10.8, 10.8, -2.4, 2.4] }, { l: NLANE, w: 5.6 }, { l: [[-34, 398], [-300, 392]], w: 5 }, { l: [[28, -47], [250, -43]], w: 4, verge: 0, c: '#DCD0BB' }, { l: [[750, 352], [742, 0], [738, -8]], w: 4, verge: 0, c: '#DCD0BB' }],
    houses: [
      ...[[14, 424, 13, 18, 1], [34, 420, 12, 14, 0], [50, 432, 14, 12, 1], [64, 416, 12, 16, 0], [82, 416, 13, 17, 1], [98, 428, 15, 12, 0], [112, 414, 10, 15, 1], [122, 434, 16, 14, 0], [140, 414, 17, 18, 1], [160, 430, 12, 14, 0], [172, 412, 12, 13, 1], [186, 416, 14, 18, 0], [30, 440, 12, 11, 1], [80, 438, 15, 11, 0], [204, 412, 12, 12, 1]].map(([x, y, w, d, b]) => [x, y, w, d, 3.8, -3, 1.8, b]),
      [46, 70, 13, 15, 4, 2, 1.8], [80, 63, 13, 11, 3.8, 2, 1.6, 1], [57, 29, 13, 20, 4, 2, 2], [82, 28, 13, 16, 4, 2, 1.8, 1], [-48, 238, 26, 18, 4, 4, 2], [-60, 220, 16, 13, 3.6, 4, 1.6, 1], [-62, 166, 13, 12, 3.6, 4, 1.8], [-20, -36, 18, 14, 4, 4, 1.8, 1], [-24, -100, 20, 12, 4, 4, 1.8], [-24, 440, 16, 13, 4, 4, 1.8, 1], [742, 288, 10, 12, 3.6, 0, 1.6],
    ],
    trees: [
      { in: [[690, 350], [740, 347], [738, 2], [680, 2]], n: 520, gap: 6, t: ['tall'], s: [1.1, 1.5], lod: 'cxl', off: 4 }, { box: [-36, 404, 224, 450], n: 60, gap: 8, t: ['round', 'broad', 'bush'], s: [0.9, 1.4], lod: 'cxl' }, { in: [[200, 150], [300, 110], [300, 20], [170, 20], [120, 140]], n: 46, gap: 9, t: ['broad', 'round'], s: [0.9, 1.5], lod: 'cxl' }, { in: [[30, 100], [150, 110], [150, 16], [34, 16]], n: 60, gap: 8, t: ['broad', 'round'], s: [0.9, 1.4], lod: 'cxl' },
      { in: [[260, 22], [560, -6], [700, -60], [260, -20]], n: 60, gap: 9, t: ['broad', 'round', 'bush'], s: [0.9, 1.5], lod: 'cxl' }, { in: [[-300, 420], [-46, 410], [-46, 520], [-300, 520]], n: 80, gap: 10, t: ['broad', 'round'], s: [1, 1.6], lod: 'cxl' }, { in: [[-90, 390], [-40, 390], [-14, 20], [-70, 20]], n: 70, gap: 10, t: ['broad', 'round'], s: [1, 1.5], lod: 'cxl' }, { box: [-300, -200, -10, 380], n: 60, gap: 24, t: ['broad', 'round'], s: [1, 1.7], lod: 'cxl' },
      { box: [240, 400, 720, 640], n: 40, gap: 30, t: ['broad', 'round'], s: [1.1, 1.8], lod: 'cxl' }, { box: [40, -220, 760, -50], n: 70, gap: 24, t: ['broad', 'round', 'bush'], s: [1, 1.7], lod: 'cxl' }, { in: [[752, 346], [832, 342], [826, 4], [748, 4]], n: 90, gap: 11, t: ['round'], s: [1, 1.3], lod: 'cxl' },
    ],
    poles: [{ l: ROAD, off: 14, step: 40, h: 10 }, { l: ROAD, off: -14, step: 40, h: 10 }],
  });
}

const EUN = [[181, 341], [256, 343], [264, 372], [420, 369.6], [683, 353.4], [681.6, 292], [500, 296.4], [262, 304], [182, 306]], EUS = [[240, 158], [308, 143], [382, 127.6], [554, 40], [675, 5], [682, 285], [643, 285.6], [640, 168], [497, 157], [486, 150], [470, 154], [372, 171], [262, 178], [240, 176]];
const CLEAR = [[371, 292.6], [494.6, 287], [486.6, 170], [472, 176], [378, 177]], MANGO = [[100, 188], [206, 176], [240, 180], [366, 180], [368, 286], [240, 291], [104, 293]], EAST = [[497, 160], [640, 170], [642, 283], [497, 286]];
const pondA = [[214, 182], [238, 181], [239, 197], [215, 198]], pondB = [[526, 250], [539, 250], [539, 264], [527, 265]];
const nearPond = (p) => (p[0] > 209 && p[0] < 244 && p[1] < 202 && p[1] > 178) || (Math.hypot(p[0] - 532, p[1] - 257) < 15);
function ponds(k, c1 = '#40565C', c2 = '#8FAE98') { k.obj(226, 190); k.patch(pondA, 0.12, C(c1), { mat: 'w' }); k.obj(532, 257); k.patch(pondB, 0.12, C(c2), { mat: 'w' }); }
/** the belt of big trees along the highway, with a gap for the entrance */
const belt = (k, r, n = 150, gate = [290, 306]) => { for (const p of scatter(r, [2, 188, 24, 393], n, 4.8, (q) => inPoly(inset(OUTLINE, 2.4), q[0], q[1]) && !(q[1] > gate[0] && q[1] < gate[1]))) k.tree(r.pick(['lo-broad', 'lo-broad', 'lo-round']), p[0], p[1], r.r(1, 1.45)); };

export function now(k) {
  const r = rng(71); k.obj(343, 212); k.patch(OUTLINE, 0.05, C('#B58D68'), { kind: 5.49 });
  k.patch(EUN, 0.06, C('#7C8159'), { kind: 3 }); k.patch(EUS, 0.06, C('#7A8058'), { kind: 3 }); k.patch(MANGO, 0.07, C('#8D9B5C'), { kind: 3 }); k.patch(EAST, 0.07, C('#7F9556'), { kind: 3 }); k.patch(CLEAR, 0.08, C('#C6B080'), { kind: 5.49 }); k.patch([[2, 392], [26, 390.6], [36, 187], [11, 189]], 0.065, C('#8A9A5E'), { kind: 3 });
  k.strip(MID, 4.4, 0.1, C('#D0AF8C')); k.strip([[499, 292], [502, 361]], 3, 0.1, C('#D0AF8C')); k.strip([[14, 192], [100, 183], [200, 171]], 3.4, 0.095, C('#C9A783')); ponds(k);
  belt(k, r); for (const p of scatter(r, [26, 262, 62, 322], 34, 5, () => true)) k.tree(r.pick(['lo-broad', 'lo-round']), p[0], p[1], r.r(1, 1.5)); for (const [x, y, n] of [[80, 288, 5], [96, 262, 4], [82, 228, 6], [40, 246, 3], [30, 214, 4], [66, 196, 7], [100, 210, 3]]) for (const p of scatter(r, [x - 8, y - 9, x + 8, y + 9], n, 5, () => true)) k.tree('lo-fruit', p[0], p[1], r.r(1.3, 1.7));
  // the sparse mango rows by the village lane, then the full orchard
  for (const [y0, x1, keep] of [[386, 250, 0.9], [374, 262, 0.82], [362, 262, 0.74], [350, 200, 0.8], [338, 178, 0.6], [326, 176, 0.88], [314, 176, 0.86]]) for (let x = 27; x < x1; x += 8.8) if (r() < keep) k.tree('lo-fruit', x + r.r(-0.8, 0.8), y0 - 0.066 * x + r.r(-0.8, 0.8), r.r(1.3, 1.75));
  rows(k, r, MANGO, { gx: 9.4, gy: 9.8, deg: -2, t: ['lo-fruit', 'lo-fruit', 'lo-broad'], s: [1.35, 1.75], j: 0.9, keep: 0.97, not: nearPond }); for (let x = 226; x < 372; x += 9) k.tree('lo-fruit', x, 303.8 - 0.02 * x + 2, r.r(1.3, 1.6)); rows(k, r, [[424, 172], [468, 170], [466, 156], [428, 158]], { gx: 9, gy: 8, t: 'lo-fruit', s: [1.4, 1.6] }); for (const [x, y] of [[476, 257], [482, 237], [470, 212], [398, 172], [408, 170]]) k.tree('lo-broad', x, y, 1.05);
  for (const p of scatter(r, [497, 158, 642, 286], 210, 7.2, (q) => inPoly(EAST, q[0], q[1]) && !nearPond(q))) k.tree(r.pick(['lo-fruit', 'xlo-broad', 'lo-fruit']), p[0], p[1], p[0] % 2 > 1 ? r.r(1.4, 1.8) : r.r(1.1, 1.5));
  const euc = { gx: 6, gy: 6.4, t: 'xlo-tall', s: [0.95, 1.4], j: 1.3, deg: -3.4 }; rows(k, r, EUN, euc); rows(k, r, EUS, { ...euc, not: (p) => inPoly(CLEAR, p[0], p[1]) });
}

/* ───────── shared by the ideas ───────── */
const LAWN2 = '#93B269', PAVE = '#DDD5C6', TRACK = '#D9CDB6', GREENS = ['#7DA648', '#96BC55', '#6E9A40', '#A3C35E', '#88AE4B', '#B7C767'];
const at = (x, t) => 300 - 0.017 * x + t;
/** the wind-break of eucalyptus kept along the south-east and east edges */
function windbreak(k, r) { const P = [[384, 127], [554, 40], [675, 4], [683, 236], [684.6, 350], [668, 350], [664, 240], [660, 26], [560, 60], [392, 145]]; k.obj(600, 120); k.patch(P, 0.06, C('#86925F'), { kind: 3 }); rows(k, r, P, { gx: 6, gy: 6.4, t: 'xlo-tall', s: [1, 1.4], j: 1.2 }); }
function frontage(k, r, g = [286, 302]) { const edge = (y) => 10.78 - (y - 186.87) * 0.05217; k.obj(6, 290); for (const y of g) { k.box(edge(y) + 1.4, y, 2.4, 2.4, 5.4, C(TIMBER)); k.box(edge(y) + 1.4, y, 2.9, 2.9, 0.4, C(WHITE), { y: 5.4 }); } wallRun(k, [[edge(189) + 1, 189], [edge(g[0]) + 1, g[0]]], 1.8, 0.4, '#F1ECE1'); wallRun(k, [[edge(g[1]) + 1, g[1]], [1.4, 391]], 1.8, 0.4, '#F1ECE1'); belt2(k, r, g); }
function belt2(k, r, g) { for (const [y0, y1] of [[192, g[0] - 5], [g[1] + 5, 388]]) for (let y = y0; y < y1; y += 8.4) { const x = 10.78 - (y - 186.87) * 0.05217 + 6.4; k.tree(r() < 0.3 ? 'flower' : 'lo-broad', x, y, r.r(0.95, 1.2)); } }
/** field of crops in alternating strips */
function crops(k, poly, frac, tones, r) { k.obj(poly[0][0], poly[0][1]); k.patch(poly, 0.075, C(tones), { kind: 5 + frac }); }
const quad = (x0, x1, t0, t1) => [[x0, at(x0, t0)], [x1, at(x1, t0)], [x1, at(x1, t1)], [x0, at(x0, t1)]];

/* ───────── idea 1: one big orchard ───────── */
export function orchard(k) {
  const r = rng(72); k.obj(343, 212); k.patch(OUTLINE, 0.05, C('#9DB673'), { kind: 2 }); windbreak(k, r); frontage(k, r, [288, 304]); const P = C(TRACK);
  k.obj(343, 292); k.strip([[4, at(4, -4)], [682, at(682, -4)]], 7, 0.1, C(PAVE)); for (const x of [96, 214, 332, 450, 560]) k.strip([[x, at(x, 80 - (x - 96) * 0.016)], [x + 2, x < 200 ? 186 : x < 320 ? 164 : x < 400 ? 146 : x < 500 ? 104 : 70]], 5, 0.095, P); k.strip([[98, at(98, 78)], [660, at(660, 60)]], 4.4, 0.09, P); k.strip(smooth([[98, 188], [214, 172], [334, 146], [392, 150], [452, 116], [562, 72], [652, 48], [656, 220], [662, at(662, 60)]], 5), 4.4, 0.09, P);
  // blocks: mango, durian, longan and two fields
  const grid = (poly, t, s, g = 9.4) => { k.obj(poly[0][0], poly[0][1]); k.patch(poly, 0.07, C('#A6B97A'), { kind: 5.98 }); rows(k, r, inset(poly, 3), { gx: g, gy: g, deg: -1, t, s, j: 0.3 }); };
  grid(quad(102, 210, 4, 74), 'lo-fruit', [1.4, 1.6]); grid(quad(220, 328, 4, 72), 'lo-fruit', [1.4, 1.6]); grid(quad(338, 446, 4, 68), 'lo-tall', [0.7, 0.85], 8.6); grid(quad(456, 556, 4, 64), 'lo-round', [1.2, 1.4], 7.6); grid(quad(566, 656, 4, 58), 'lo-round', [1.2, 1.4], 7.6);
  grid([[102, at(102, -12)], [210, at(210, -12)], [210, 178], [102, 190]], 'lo-fruit', [1.4, 1.6]); grid([[220, at(220, -12)], [328, at(328, -12)], [328, 154], [220, 174]], 'lo-fruit', [1.4, 1.6]); crops(k, [[338, at(338, -12)], [446, at(446, -12)], [446, 206], [338, 208]], 0.985, GREENS[1]); crops(k, [[338, 202], [446, 200], [446, 126], [400, 152], [338, 152]], 0.985, GREENS[5]);
  grid([[456, at(456, -12)], [556, at(556, -12)], [556, 190], [456, 190]], 'lo-tall', [0.7, 0.85], 8.6); crops(k, [[456, 184], [556, 184], [556, 80], [456, 120]], 0.985, GREENS[3]); grid([[566, at(566, -12)], [652, at(652, -12)], [650, 180], [566, 180]], 'lo-fruit', [1.4, 1.6]); crops(k, [[566, 174], [650, 174], [648, 54], [566, 76]], 0.985, GREENS[0]);
  // reservoir in the middle, pump house, tanks
  k.obj(392, 203); k.prism(blob(392, 203, 40, 19, 5, 40, 0.1), 0.6, C('#D9CFB8'), { topMat: 'gnd' }); k.patch(blob(392, 203, 37, 16.5, 5, 40, 0.1), 0.66, C('#3E716C'), { mat: 'w' }); hall(k, 438, 190, 8, 6, 0, { roof: '#6D8B57', wall: WHITE, eave: 3, ridge: 4.4, doors: 1 });
  // buying yard by the highway
  k.obj(56, 240); k.patch([[17, 194], [90, 188], [90, at(90, -10)], [13, at(13, -10)]], 0.085, C(PAVE), { kind: 0 }); hall(k, 66, 240, 52, 26, 87, { roof: '#E3E7E7', wall: '#F7F5EF', eave: 7, ridge: 10.5, doors: 5, door: '#6D8B57', solar: 2, over: 1.4 }); hall(k, 68, 203, 26, 18, -3, { roof: '#A9C08B', wall: '#F7F5EF', eave: 5.4, ridge: 8, doors: 3, door: '#6D8B57' });
  k.at(33, 214, 87, (q) => { q.obj(0, 0); q.box(0, 0, 18, 9, 3.6, C(WHITE)); q.box(0, 0, 20.4, 11.4, 0.4, C('#FDFCF8'), { y: 3.6 }); q.box(0, 4.55, 14, 0.12, 2.4, C(GLASS), { y: 0.7, mat: 'g' }); q.box(0, -4.55, 14, 0.12, 2.4, C(GLASS), { y: 0.7, mat: 'g' }); q.glow(0, 7, 12); }); for (const [x, y] of [[84, 262], [84, 254], [84, 246]]) silo(k, x, y, '#EEF0F0');
  for (const [x, y, a] of [[44, 262, 87], [44, 246, 87], [36, 278, -3], [150, at(150, -4), 178], [300, at(300, -4), 178], [100, 230, 90]]) car(k, x, y, a, '#F2F2EE', true); for (let i = 0; i < 7; i++) car(k, 24 + i * 0.1, 232 + i * 3.4, 0, ['#F4F4F2', '#DAD7D0', '#3A3D42', '#7B1F22', '#5D6B78', '#F0F0EE', '#2F3338'][i]);
  k.obj(56, 340); crops(k, [[20, 385], [90, 380], [90, at(90, 8)], [20, at(20, 8)]], 0.485, GREENS[4]); for (const [x, y] of along([[98, 190], [98, 372]], 9, -4.5, 4)) k.tree('lo-tall', x, y, 0.85); hedge(k, [[30, 386], [280, 371], [660, 348.6]], 9.5, ['lo-broad', 'lo-tall'], r, [0.9, 1.15]); for (const [x, y] of along([[12, at(12, -4)], [660, at(660, -4)]], 26, 6, 8)) lamp(k, x, y);
}

/* ───────── idea 2: farm stay behind the restaurant ───────── */
export function farmstay(k) {
  const r = rng(73); k.obj(343, 212); k.patch(OUTLINE, 0.05, C(LAWN2), { kind: 2 }); windbreak(k, r); frontage(k, r, [288, 304]); const P = C(PAVE);
  // restaurant, terrace and car park
  k.obj(50, 292); k.strip(smooth([[4, at(4, -4)], [40, at(40, -4)], [96, at(96, -4)], [130, 286], [150, 264], [152, 232], [166, 206], [200, 194], [240, 192], [276, 206], [292, 236], [288, 268], [270, 288], [300, 293], [400, 291], [540, 288], [650, 286]], 6), 6.4, 0.1, P);
  parking(k, 50, 256, 62, -3, 0.72, 5); parking(k, 50, 237, 62, -3, 0.55, 9); k.strip([[80, 294], [80, 236]], 6, 0.09, P); k.at(52, 344, -3, (q) => { q.obj(0, 0); q.patch([[-40, -26], [44, -26], [44, 24], [-40, 24]], 0.07, C('#D8D0C1'), { kind: 0 }); hall(q, -6, 4, 44, 20, 0, { roof: DARK, wall: '#EFE8DB', eave: 5, ridge: 10.4, doors: 0, over: 2.6 }); for (let i = 0; i < 9; i++) q.box(-24 + i * 4.5, -6.1, 3.9, 0.14, 3.6, C(GLASS), { y: 0.4, mat: 'g' }); hall(q, 28, 6, 20, 14, 90, { roof: '#5A4B40', wall: TIMBER, eave: 4.6, ridge: 8.4, doors: 0, over: 1.6 }); q.box(-4, -14, 58, 12, 0.4, C(DECK)); for (let i = 0; i < 8; i++) { parasol(q, -28 + i * 7, -13); q.box(-28 + i * 7, -13, 1.6, 1.6, 0.7, C('#FBFAF6'), { y: 0.4 }); } q.glow(-6, -12, 26, 0.45, 0.6); q.glow(24, -12, 18, 0.45, 0.6); });
  // the lake and the cabins around it
  k.obj(220, 242); const lake = blob(222, 243, 44, 32, 7, 44, 0.12); k.prism(blob(222, 243, 46, 34, 7, 44, 0.12), 0.18, C('#D9CFB8'), { topMat: 'gnd' }); k.patch(lake, 0.22, C('#3E716C'), { mat: 'w' }); k.strip([[262, 262], [236, 250]], 2.6, 0.4, C(DECK), { h: 0.16, mat: 'm' }); k.at(232, 248, 26, (q) => sala(q, 0, 0, 8, 8)); k.strip([[176, 222], [194, 230]], 2.4, 0.4, C(DECK), { h: 0.16, mat: 'm' });
  const H = []; for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832 + 0.12, x = 222 + Math.cos(a) * 84, y = 243 + Math.sin(a) * 60; if (y < 176 + 12 && x < 200) continue; if (Math.abs(y - at(x, -4)) < 9) continue; H.push([x, y, a]); } for (const [x, y, a] of H) cottage(k, x, y, a * 57.3, { w: 9, d: 13, roof: r.pick([DARK, '#5A4B40', DARK]) });
  k.at(146, 318, -3, (q) => { pool(q, 0, 0, 24, 9); q.box(0, -8.4, 30, 5, 0.35, C(DECK)); for (let i = 0; i < 5; i++) parasol(q, -12 + i * 6, -8.2); q.glow(0, 0, 18); });
  const near = (p, m) => H.every((h) => Math.hypot(h[0] - p[0], h[1] - p[1]) > m) && !inPoly(blob(222, 243, 50, 38, 7, 44, 0.12), p[0], p[1]);
  for (const p of scatter(r, [96, 176, 330, 384], 210, 7.4, (q) => inPoly(inset(OUTLINE, 5), q[0], q[1]) && near(q, 10.5) && Math.abs(q[1] - at(q[0], -4)) > 6 && Math.hypot(q[0] - 146, q[1] - 316) > 20 && lineDist(q, [[130, 286], [150, 264], [152, 232], [166, 206], [200, 194], [240, 192], [276, 206], [292, 236], [288, 268], [270, 288]]) > 5)) k.tree(r.pick(['lo-broad', 'lo-broad', 'lo-round', 'lo-tall', 'flower']), p[0], p[1], r.r(0.95, 1.35));
  // flower rows, orchard, vegetables and greenhouses behind
  for (let i = 0; i < 9; i++) { const y = at(400, 14 + i * 6.4); k.obj(400, y); k.strip([[344, y + 1], [454, y - 0.9]], 4.4, 0.08, C(['#D98AA6', '#E7C15C', '#B79AD0', '#EFE6DA', '#E58F6B', '#C95F73', '#EBD58A', '#9FB56A', '#D9A6C0'][i]), { h: 0.5, mat: 'm' }); }
  const grid = (poly, t, s, g) => { k.obj(poly[0][0], poly[0][1]); k.patch(poly, 0.07, C('#A6B97A'), { kind: 5.98 }); rows(k, r, inset(poly, 3), { gx: g, gy: g, deg: -1, t, s, j: 0.4 }); }; grid(quad(466, 656, 6, 62), 'lo-fruit', [1.4, 1.65], 9.4); grid([[340, at(340, -14)], [452, at(452, -14)], [452, 214], [340, 218]], 'lo-fruit', [1.4, 1.65], 9.4); crops(k, [[340, 208], [452, 204], [452, 122], [400, 150], [340, 150]], 0.985, GREENS[5]); crops(k, [[464, at(464, -14)], [560, at(560, -14)], [560, 196], [464, 198]], 0.985, GREENS[1]); crops(k, [[464, 188], [560, 186], [560, 78], [464, 118]], 0.985, GREENS[3]); grid([[572, at(572, -14)], [652, at(652, -14)], [648, 60], [572, 76]], 'lo-round', [1.2, 1.4], 7.8);
  k.obj(330, 180); for (let i = 0; i < 3; i++) tunnelHouse(k, 300 + i * 10.6, 170 - i * 2.4, -14, i, 30); hedge(k, [[30, 386], [280, 371], [660, 348.6]], 10, ['lo-broad', 'lo-tall'], r, [0.9, 1.15]); for (const [x, y] of along([[12, at(12, -4)], [96, at(96, -4)], [300, 293], [650, 286]], 24, 6, 8)) lamp(k, x, y); for (const [x, y] of [[100, 230], [96, 206], [60, 206], [30, 212], [40, 200], [78, 202], [20, 366], [18, 326], [104, 372], [92, 382]]) k.tree('broad', x, y, 1.2);
}

/* ───────── idea 3: collecting and packing centre ───────── */
export function hub(k) {
  const r = rng(74); k.obj(343, 212); k.patch(OUTLINE, 0.05, C('#9DB673'), { kind: 2 }); windbreak(k, r); frontage(k, r, [284, 306]); const P = C(PAVE);
  k.obj(80, 280); k.patch([[17, 192], [150, 177], [152, 380], [20, 388.6]], 0.075, C('#D6CFC1'), { kind: 0 }); k.strip([[4, at(4, -5)], [152, at(152, -5)], [682, at(682, -5)]], 8, 0.1, C(PAVE));
  const W = '#F4F2EC', wh = (x, y, L, w, deg, o) => hall(k, x, y, L, w, deg, { wall: W, roof: '#E3E7E7', eave: 9, ridge: 12.4, doors: 7, door: '#4C5A63', over: 1.2, ...o });
  wh(104, 246, 76, 38, 87, { solar: 2 }); wh(108, 342, 60, 34, 87, { solar: 2, roof: '#DCE1E2' }); wh(52, 344, 56, 28, 87, { roof: '#A9C08B', door: '#6D8B57', eave: 7.4, ridge: 10.6, doors: 6 });
  // cold store and office
  k.at(56, 206, -5, (q) => { q.obj(0, 0); q.box(0, 0, 44, 20, 9.5, C('#EEF0EF'), { ribs: 1 }); q.box(0, 0, 44.6, 20.6, 0.7, C('#5C7E8C'), { y: 9.5 }); for (let i = 0; i < 6; i++) { q.box(-18 + i * 7.2, 10.05, 3.4, 0.12, 3.6, C('#4C5A63'), { y: 1 }); q.box(-14 + i * 6, -2, 3, 3, 1.6, C('#D5D8D8'), { y: 10.2 }); } q.glow(0, 13, 20); });
  k.at(32, 258, 87, (q) => { q.obj(0, 0); q.box(0, 0, 26, 12, 7.4, C(WHITE)); q.box(0, 0, 28, 14, 0.4, C('#FDFCF8'), { y: 7.4 }); for (const y of [0.8, 4.3]) for (const e of [-1, 1]) q.box(0, e * 6.05, 23, 0.12, 2.3, C(GLASS), { y, mat: 'g' }); q.box(0, 8.6, 8, 5, 0.3, C('#FDFCF8'), { y: 3.4 }); q.glow(0, 9, 14); });
  // trucks at the docks, cars by the office
  for (let i = 0; i < 7; i++) car(k, 77.6 - i * 0.1, 215 + i * 10.4, 178, '#F2F2EE', true); for (let i = 0; i < 5; i++) car(k, 80, 320 + i * 11, 178, ['#F2F2EE', '#6D8B57', '#F2F2EE', '#4C5A63', '#F2F2EE'][i], true); for (const [x, a] of [[30, 177], [190, 178], [330, 178]]) car(k, x, at(x, -3), a, '#F2F2EE', true); for (let i = 0; i < 9; i++) car(k, 19.6 + i * 0.05, 238 + i * 3.1, 0, r.pick(['#F4F4F2', '#DAD7D0', '#3A3D42', '#7B1F22', '#5D6B78', '#F0F0EE', '#2F3338']));
  for (const [x, y] of [[138, 214], [138, 222], [138, 230]]) tank(k, x, y, 3, 8, '#E6E9EA'); for (const [x, y] of along([[158, 178], [160, 378]], 8.6, 0, 3)) k.tree('lo-tall', x, y, 0.95);
  // own fields behind: greenhouses, vegetables, orchard, reservoir
  const O = C(TRACK); for (const x of [290, 416, 540]) k.strip([[x, at(x, 74 - (x - 290) * 0.02)], [x + 2, x < 300 ? 150 : x < 500 ? 118 : 72]], 5, 0.095, O); k.strip([[170, at(170, 76)], [660, at(660, 58)]], 4.4, 0.09, O);
  for (let i = 0; i < 3; i++) glasshouse(k, 190 + i * 33, 338 - i * 1.4, 88); const grid = (poly, t, s, g) => { k.obj(poly[0][0], poly[0][1]); k.patch(poly, 0.07, C('#A6B97A'), { kind: 5.98 }); rows(k, r, inset(poly, 3), { gx: g, gy: g, deg: -1, t, s, j: 0.4 }); };
  for (const [a, b, i] of [[168, 206, 1], [208, 246, 5], [248, 286, 0]]) crops(k, [[a, at(a, -13)], [b, at(b, -13)], [b, b < 200 ? 176 : b < 250 ? 168 : 156], [a, a < 200 ? 176 : 168]], 0.485, GREENS[i]); for (const [a, b, i] of [[296, 334, 3], [336, 374, 4], [376, 412, 1]]) crops(k, quad(a, b, 6, 66), 0.485, GREENS[i]); grid(quad(422, 536, 6, 62), 'lo-fruit', [1.4, 1.6], 9.4); grid(quad(546, 658, 6, 58), 'lo-fruit', [1.4, 1.6], 9.4);
  grid([[296, at(296, -13)], [412, at(412, -13)], [412, 218], [296, 220]], 'lo-round', [1.2, 1.4], 7.8); k.obj(352, 180); k.prism(blob(350, 182, 44, 22, 9, 40, 0.1), 0.6, C('#D9CFB8'), { topMat: 'gnd' }); k.patch(blob(350, 182, 41, 19.5, 9, 40, 0.1), 0.66, C('#3E716C'), { mat: 'w' }); for (const [a, b, i] of [[422, 460, 0], [462, 500, 3], [502, 538, 5]]) crops(k, [[a, at(a, -13)], [b, at(b, -13)], [b, 88], [a, 110]], 0.485, GREENS[i]); for (const [a, b, i] of [[548, 584, 4], [586, 620, 1], [622, 652, 3]]) crops(k, [[a, at(a, -13)], [b, at(b, -13)], [b, 52], [a, 66]], 0.485, GREENS[i]);
  hedge(k, [[160, 380], [280, 371], [660, 348.6]], 9.5, ['lo-broad', 'lo-tall'], r, [0.9, 1.15]); for (const [x, y] of along([[12, at(12, -5)], [660, at(660, -5)]], 26, 7, 8)) lamp(k, x, y);
}
