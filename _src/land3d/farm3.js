/* Farm 3, Pak Phraek (Kanchanaburi). Outline: approximate, matched to satellite imagery (_src/land/farm3.json, metres east/north).
   The twelve houses, lanes and planting are traced on the satellite view; looks and heights from the owner's drone photos
   (images/farm3/photo-01, photo-02, gallery-02) and ground photos 04–06 (gate, spray portal, house ends). */
import { C, rng } from './kit.js';
import { TIMBER, along, car, coop, hall, hedge, inPoly, lamp, pond, scatter, silo, solarRoof, surround, tank, wallRun } from './pieces.js';

export const OUTLINE = [[256.01, 208.21], [233.34, 0], [0, 15.24], [35.39, 220.46]];
export const ROAD = [[29, 347], [35, 293], [33, 240], [27.6, 205], [12, 110], [-4.6, 15], [-17, -53], [-32, -108]];
const WROAD = [[-6, 21], [-60, 33.7], [-143.7, 53], [-243.7, 126]];
export const PLOT = { center: [124, 110], R: 208, lat: 14.0503, lon: 99.5598, gate: [20, 113.6], dir: [0.12, 0.99] };
const A = 82.7, LANE = [[17, 113.8], [60, 112], [150, 107.8], [252, 103.4]];
const N = [[97.2, 158.6], [126, 158], [155.2, 156.6], [184.5, 155.5], [212.9, 154.4], [241.4, 153.7]], S = [[53.5, 60.6], [82.4, 59], [110.7, 58], [139.1, 56.5], [168.9, 55.5], [197.9, 54.3]];
/** strip between two rows of houses, given its middle line and width */
const gapPoly = (x, y, half, len) => { const c = Math.cos(A * Math.PI / 180), s = Math.sin(A * Math.PI / 180), p = (a, b) => [x + c * a - s * b, y + s * a + c * b]; return [p(-len, -half), p(len, -half), p(len, half), p(-len, half)]; };
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

export function context(k) {
  surround(k, {
    center: PLOT.center, R: PLOT.R, outline: OUTLINE, seed: 31,
    fields: [
      { p: [[-150, 40], [-8, 26], [10, 110], [26, 206], [30, 250], [-60, 262], [-150, 220]], c: '#D6DBC3' }, { p: [[-6, 10], [-18, -50], [-34, -110], [-160, -110], [-160, 40], [-60, 28]], c: '#E2DEC9' },
      { p: [[2, 8], [180, -4], [176, -110], [-20, -110], [-10, -50]], c: '#E3DFC8', kind: 5.52 }, { p: [[240, -2], [262, 210], [352, 200], [352, -40], [250, -60]], c: '#DADDC6' }, { p: [[40, 228], [252, 217], [262, 262], [36, 262]], c: '#DFE0CB' }, { p: [[262, 214], [352, 208], [352, 330], [250, 330]], c: '#E3DFC9' },
    ],
    roads: [{ l: ROAD, w: 6.6, dash: [0] }, { l: WROAD, w: 5.6 }, { l: [[256, 103], [282, 102], [276, 60], [282, 10]], w: 3.2, verge: 0, c: '#DCD0BB' }, { l: [[34, 252], [110, 249], [170, 246]], w: 3, verge: 0, c: '#DCD0BB' }],
    houses: [[86.6, 268, 9, 15, 3.2, -4, 1.6], [104, 272, 9, 7, 3, 0, 1.2, 1], [148, 265, 12, 17, 3.4, 4, 1.8, 1], [131, 318, 10, 16, 3.4, -20, 1.6], [150, 312, 12, 11, 3.2, -10, 1.6, 1], [-116, 166, 24, 13, 4.4, -62, 2, 1], [-128, 140, 26, 12, 4.4, -62, 2], [-104, 188, 24, 11, 4, -62, 1.8], [-122, 116, 14, 11, 3.6, -30, 1.6]],
    trees: [
      { in: [[-140, 46], [-12, 32], [6, 110], [22, 204], [26, 246], [-60, 256], [-140, 220]], n: 330, gap: 5.6, t: ['broad', 'tall', 'round'], s: [0.7, 1.15], lod: 'cxl', off: 7 },
      { in: [[238, -4], [260, 208], [346, 196], [346, -40], [250, -60], [186, -46], [190, -4]], n: 110, gap: 7.5, t: ['broad', 'broad', 'round', 'tall'], s: [0.9, 1.5], lod: 'cxl' }, { in: [[8, 9], [180, -3], [180, -14], [6, -4]], n: 20, gap: 7, t: ['round', 'bush', 'broad'], s: [0.8, 1.2], lod: 'cxl', off: 3 },
      { in: [[40, 226], [250, 215], [262, 330], [36, 330]], n: 60, gap: 9, t: ['broad', 'round', 'bush'], s: [0.8, 1.3], lod: 'cxl', not: [[[40, 226], [180, 219], [180, 244], [40, 250]]] }, { in: [[-160, 30], [-14, 6], [-40, -110], [-160, -110]], n: 26, gap: 14, t: ['broad', 'round'], s: [0.9, 1.4], lod: 'cxl' },
      { in: [[-10, -10], [180, -20], [170, -108], [-24, -108]], n: 10, gap: 18, t: ['round', 'bush'], s: [0.8, 1.2], lod: 'cxl' },
    ],
    poles: [{ l: ROAD, off: -5.2, step: 34 }],
  });
}

const TILE = ['#5F5A57', '#69635F', '#57524F', '#716B66'], NET = ['#43454C', '#3B3D44', '#4C4E55'], SILVER = ['#DCE1E2', '#D5DBDD', '#E3E7E7'];
const base = (k, c, kind) => { k.obj(124, 110); k.patch(OUTLINE, 0.05, C(c), { kind }); };
function lanes(k, c) {
  k.obj(124, 110); k.strip(LANE, 8, 0.085, C(c)); k.strip([[33, 14.6], [120, 9], [214, 3.2]], 3.6, 0.08, C(c)); k.strip([[42, 211.5], [140, 206], [250, 199.6]], 3.6, 0.08, C(c)); k.strip([[36.8, 14], [48.5, 107.5]], 5.4, 0.08, C(c)); k.strip([[81.6, 113], [93.6, 207]], 4.2, 0.08, C(c));
  for (const q of [...N, ...S]) { const p = gapPoly(q[0], q[1], 0.1, 46); k.strip([[p[0][0] - 8.7, p[0][1] + 1.1], [p[1][0] - 8.7, p[1][1] + 1.1]], 2.6, 0.078, C(c)); }
}
function portal(k) {                                                  // spray portal over the entrance lane
  k.at(66.4, 111.6, -2.6, (q) => { q.obj(0, 0); for (const e of [-1, 1]) q.box(0, e * 3, 5, 0.35, 5.2, C('#F4F5F5')); q.gable(0, 0, 5.4, 6.6, 5.2, 6.8, { axis: 'u', walls: false, roof: C('#EDF1F4'), over: 0.6, edge: C('#7FB2DF') }); for (const e of [-1, 1]) q.face('m', [[e * 2.72, -3.2, 5.2], [e * 2.72, 3.2, 5.2], [e * 2.72, 0, 6.7]], C('#7FB2DF'), [0, 0, 5]); });
}
function yard(k, fresh) {
  hall(k, 49.4, 197.6, 21, 16.4, A, { roof: fresh ? '#E3E7E7' : '#DCE4EC', wall: '#F1EFE8', eave: 4.4, ridge: 6.6, doors: 3 }); hall(k, 20.6, 43.8, 41, 19, 77, { roof: fresh ? '#D5DEE8' : '#C3D1E6', wall: '#E9ECEF', eave: 5.6, ridge: 8.2, doors: 4, solar: fresh ? 1 : 0 });
  k.at(64, 126.6, -4, (q) => { q.obj(0, 0); q.hip(0, 0, 9, 7, 3.3, 5.2, { roof: C('#4F7FB5'), over: 1 }); q.box(0, 0, 8.6, 6.6, 3.1, C('#F6F4EE'), { y: 0.2 }); q.box(0, -3.34, 5, 0.1, 1.5, C('#2C3B44'), { y: 1.1, mat: 'g' }); q.glow(0, -5, 7); }); portal(k);
  for (const [x, y] of [[19.6, 118.6], [18, 108.6]]) { k.obj(x, y); k.box(x, y, 1, 1, 2.6, C('#D9D3C7')); }
}

export function now(k) {
  const r = rng(41); base(k, '#CBB592', 4); lanes(k, '#C9C4B9'); yard(k);
  k.obj(64, 128); k.patch([[52, 118.6], [79, 117.4], [82, 131], [72, 139], [60, 137]], 0.07, C('#7FA05A'), { kind: 2 });
  N.forEach((p, i) => coop(k, p[0], p[1], 91, 13, A, { roof: TILE[0], vary: TILE, sheet: 6, net: '#5C5A52', eave: 2.7, ridge: 5.2, gable: '#9A948A' })); S.forEach((p, i) => coop(k, p[0], p[1], 90, 12.6, A, { roof: TILE[0], vary: [1, 3, 4].includes(i) ? NET : TILE, sheet: 6, net: '#5C5A52', wall: [1, 3, 4].includes(i) ? 'shut' : 'net', side: '#4C4E55', eave: 2.7, ridge: 5.2, gable: '#9A948A' }));
  // banana rows between the southern houses, single trees between the northern ones
  const plant = (a, b, n, types, w = 5, s = [0.75, 1.1]) => { const [x, y] = mid(a, b), g = gapPoly(x + 1.6, y, w, 42); k.obj(x, y); k.patch(g, 0.066, C('#8E9B5E'), { kind: 3 }); for (const p of scatter(r, [x - 16, y - 46, x + 16, y + 46], n, 2.2, (q) => inPoly(g, q[0], q[1]))) k.tree('lo-' + r.pick(types), p[0], p[1], r.r(...s)); };
  const ban = ['palm', 'palm', 'bush', 'round']; plant(S[0], S[1], 62, ban, 4.4); plant(S[1], S[2], 74, ban, 5); plant(S[2], S[3], 74, ban, 5); plant(S[4], S[5], 58, ban, 4); plant([197.9, 54.3], [224, 52.6], 40, ban, 2.6); plant(N[4], N[5], 34, ['bush', 'round'], 3.6);
  for (const [t, x, y, s] of [['broad', 45, 177.6, 1.95], ['broad', 77.6, 185, 1.75], ['round', 78.6, 199, 1.3], ['round', 83.6, 158, 1.5], ['round', 81.6, 147, 1.3], ['broad', 34, 160, 1], ['round', 32, 146, 1.4], ['round', 30.6, 132, 1.5], ['broad', 33.6, 153, 0.9], ['round', 138, 193, 1.6], ['round', 137.4, 171, 1.1], ['round', 136, 157, 1.2], ['round', 135, 147, 1.1], ['round', 134.6, 134, 1.4], ['round', 134, 123.6, 1.3], ['round', 114.6, 195.6, 1.2], ['broad', 172, 193, 1], ['round', 167, 156, 1.4], ['broad', 163, 133, 0.9], ['round', 162.6, 125, 1.4], ['broad', 201, 183, 1.05], ['round', 156, 88, 1.3], ['round', 157.6, 96, 1.2], ['round', 153, 42, 1.4], ['round', 38, 60, 1.2], ['broad', 226, 191, 0.8], ['palm', 27, 119.6, 1], ['palm', 31, 119, 1.05], ['palm', 35, 118.6, 0.98], ['palm', 27, 106.6, 1.02], ['palm', 31, 106.2, 0.96], ['palm', 43, 120, 1], ['broad', 12, 11.6, 1.1]]) k.tree(t, x, y, s);
  k.at(133.4, 114.6, -3, (q) => { q.obj(0, 0); q.box(0, 0, 8, 5, 0.14, C('#4C6FC0'), { y: 2.6 }); for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * 3.7, b * 2.2, 0.12, 0.12, 2.6, C('#D9D4CA')); });
  wallRun(k, [[33.6, 219], [18.6, 117.4]], 1.8, 0.2, '#CFC8BC'); wallRun(k, [[16.6, 108], [1.4, 16.4], [232, 1.2], [254.6, 207], [35.6, 219.2]], 1.6, 0.16, '#CFC8BC'); car(k, 40, 111, -3, '#F5F5F3'); car(k, 52, 199, 80, '#F2F2EE', true); car(k, 31, 78, 78, '#F2F2EE', true); tank(k, 88, 109.6, 1.2, 3); 
  for (const [x, y] of along(LANE, 34, 5, 30)) { k.obj(x, y); k.box(x, y, 0.2, 0.2, 7.5, C('#A9A59D')); }
}

/** the same twelve houses with new roofs, closed walls and planted strips */
function refreshed(k, r, solarSide) {
  base(k, '#9DB573', 2); lanes(k, '#DAD5CA');
  [...N, ...S].forEach((p, i) => { coop(k, p[0], p[1], 91, 12.8, A, { roof: SILVER[0], vary: SILVER, sheet: 6, wall: 'shut', side: '#F1EDE3', gable: '#F1EDE3', low: '#B9C6AE', post: '#E9E5DB', eave: 2.9, ridge: 5.5, fans: 1, solar: solarSide(i) }); const t = i < 6 ? -1 : 1, [x, y] = p; silo(k, x + t * 6.0 - 7.4, y + t * 47.6, '#EEF0F0'); });
}
export function renewed(k) {
  const r = rng(42); refreshed(k, r, (i) => (i % 2 ? 0 : -1)); yard(k, 1);
  for (const [a, b] of [[S[0], S[1]], [S[1], S[2]], [S[2], S[3]], [S[3], S[4]], [S[4], S[5]], [N[0], N[1]], [N[1], N[2]], [N[2], N[3]], [N[3], N[4]], [N[4], N[5]]]) { const g = gapPoly(...mid(a, b), 0.1, 40); hedge(k, [[g[0][0] + 1.8, g[0][1]], [g[1][0] + 1.8, g[1][1]]], 5.6, ['lo-round', 'lo-broad', 'lo-round'], r, [0.85, 1.05]); }
  front(k, r); k.obj(224, 52); hedge(k, [[212, 8], [222, 94]], 6, ['lo-broad', 'lo-round'], r, [0.9, 1.1]); hedge(k, [[222, 8], [231, 92]], 6, ['lo-broad', 'lo-tall'], r, [0.9, 1.1]);
}
function front(k, r) {
  k.obj(58, 150); pond(k, 58, 158, 11, 13, 7); for (const [t, x, y, s] of [['broad', 45, 178, 1.5], ['broad', 77.6, 186, 1.4], ['flower', 45, 143, 1.4], ['flower', 71, 145, 1.4], ['round', 74, 168, 1.4], ['broad', 38, 160, 1], ['palm', 27, 119.6, 1.05], ['palm', 33, 119.2, 1.05], ['palm', 39, 118.8, 1.05], ['palm', 45, 118.4, 1.05], ['palm', 26, 107.4, 1.05], ['palm', 32, 107, 1.05], ['palm', 38, 106.6, 1.05], ['broad', 34, 88, 1.1], ['flower', 41, 96, 1.3], ['broad', 12.6, 12.6, 1]]) k.tree(t, x, y, s);
  wallRun(k, [[33.6, 219], [18.6, 117.4]], 1.9, 0.24, '#F1ECE1'); wallRun(k, [[16.6, 108], [1.4, 16.4], [232, 1.2], [254.6, 207], [35.6, 219.2]], 1.9, 0.24, '#F1ECE1'); hedge(k, [[36.4, 214], [23.4, 124]], 3.4, ['bush', 'round'], r, [0.9, 1.1]); hedge(k, [[18.6, 102], [14, 74]], 3.4, ['bush', 'round'], r, [0.9, 1.1]);
  car(k, 45, 111.2, -3, '#F2F2EE', true); car(k, 100, 109.4, 177, '#6D8B57', true); car(k, 180, 106, -3, '#F2F2EE', true); for (let i = 0; i < 4; i++) car(k, 31 + i * 3, 128 - i * 0.2, 84, ['#F4F4F2', '#DAD7D0', '#3A3D42', '#F0F0EE'][i]); for (const [x, y] of along(LANE, 26, 5.2, 18)) lamp(k, x, y);
}
export function complete(k) {
  const r = rng(43); refreshed(k, r, (i) => (i < 6 ? 2 : -1)); yard(k, 1);
  // front: feed mill with tall silos, processing hall, small office court
  k.at(59, 160, A, (q) => { hall(q, 0, 0, 40, 18, 0, { roof: '#3E4247', wall: '#F4F1E9', eave: 7, ridge: 9.6, doors: 4, door: '#6D8B57' }); q.obj(26, 0); for (const [a, b] of [[25, -5], [25, 1.6], [31.6, -5], [31.6, 1.6]]) { q.cyl(a, b, 3, 3, 0, 12.6, C('#E6E9EA'), { n: 24 }); q.cyl(a, b, 3, 0.3, 12.6, 14.4, C('#D2D7D9'), { n: 24 }); } q.box(28.3, -1.6, 1.4, 1.4, 17, C('#C9CED1')); q.bar([28.3, -1.6, 16.6], [12, 0, 9.6], 0.8, C('#C9CED1')); }); 
  k.at(33, 86, 80, (q) => { q.obj(0, 0); q.patch([[-14, -8], [14, -8], [14, 8], [-14, 8]], 0.08, C('#DAD5CA'), { kind: 0 }); tank(q, -8, 0, 4.6, 4.6, '#7E9B77'); tank(q, 3, 0, 4.6, 4.6, '#7E9B77'); });
  // the far end: a thirteenth and fourteenth house, fertiliser shed, orchard strip
  coop(k, 224.6, 52.4, 88, 12.8, A, { roof: '#A9C08B', vary: ['#A9C08B', '#B3C897', '#A1B983'], sheet: 6, wall: 'shut', side: '#F1EDE3', gable: '#F1EDE3', low: '#B9C6AE', eave: 2.9, ridge: 5.5, fans: 1, solar: -1 }); silo(k, 222.6, 99.4, '#EEF0F0');
  // rows of ground panels between the northern houses
  for (let i = 0; i < 5; i++) { const [x, y] = mid(N[i], N[i + 1]); k.at(x + 1.4, y, A, (q) => { for (let j = 0; j < 9; j++) { const u = -38 + j * 9.4; q.obj(u, 0); q.face('m', [[u, -3.4, 0.7], [u + 6.4, -3.4, 0.7], [u + 6.4, 3.4, 2.1], [u, 3.4, 2.1]], C('#2B4473'), [u + 3, 0, -9]); q.face('m', [[u, -3.4, 0.66], [u + 6.4, -3.4, 0.66], [u + 6.4, 3.4, 2.06], [u, 3.4, 2.06]], C('#B9BEC2'), [u + 3, 0, 99]); for (const e of [0.9, 5.5]) q.box(u + e, 1.6, 0.14, 0.14, 1.7, C('#9A9FA2')); for (const t of [2.13, 4.26]) q.face('m', [[u + t - 0.05, -3.4, 0.74], [u + t + 0.05, -3.4, 0.74], [u + t + 0.05, 3.4, 2.14], [u + t - 0.05, 3.4, 2.14]], C('#8FA3C6'), [u + 3, 0, -9]); } }); }
  for (const [a, b] of [[S[0], S[1]], [S[1], S[2]], [S[2], S[3]], [S[3], S[4]], [S[4], S[5]]]) { const g = gapPoly(...mid(a, b), 0.1, 40); hedge(k, [[g[0][0] + 1.8, g[0][1]], [g[1][0] + 1.8, g[1][1]]], 5.6, ['lo-round', 'lo-broad'], r, [0.85, 1.05]); }
  for (const [t, x, y, s] of [['broad', 77.6, 190, 1.2], ['palm', 27, 119.6, 1.05], ['palm', 33, 119.2, 1.05], ['palm', 39, 118.8, 1.05], ['palm', 45, 118.4, 1.05], ['palm', 26, 107.4, 1.05], ['palm', 32, 107, 1.05], ['palm', 38, 106.6, 1.05], ['broad', 12.6, 12.6, 1], ['flower', 78, 128, 1.4], ['round', 34, 206, 1.3]]) k.tree(t, x, y, s);
  wallRun(k, [[33.6, 219], [18.6, 117.4]], 1.9, 0.24, '#F1ECE1'); wallRun(k, [[16.6, 108], [1.4, 16.4], [232, 1.2], [254.6, 207], [35.6, 219.2]], 1.9, 0.24, '#F1ECE1'); hedge(k, [[36.4, 214], [23.4, 124]], 3.4, ['bush', 'round'], r, [0.9, 1.1]);
  car(k, 45, 111.2, -3, '#F2F2EE', true); car(k, 100, 109.4, 177, '#6D8B57', true); car(k, 180, 106, -3, '#F2F2EE', true); car(k, 44, 150, 80, '#F2F2EE', true); for (let i = 0; i < 4; i++) car(k, 31 + i * 3, 128 - i * 0.2, 84, ['#F4F4F2', '#DAD7D0', '#3A3D42', '#F0F0EE'][i]); for (const [x, y] of along(LANE, 26, 5.2, 18)) lamp(k, x, y);
}
