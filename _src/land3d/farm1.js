/* Farm 1, Tha Makham (Kanchanaburi). Outline: Department of Lands parcels (as in _src/land/farm1.json, metres east/north).
   Houses, lane, trees and neighbours traced on the georeferenced satellite view; looks and heights from the owner's drone photos
   (images/farm1/main-01, gallery-02, photo-01, photo-02). */
import { C, rng } from './kit.js';
import { TIMBER, WHITE, along, blob, car, coop, hall, hedge, house2, inset, lamp, pond, sala, scatter, shophouses, silo, smooth, surround, wallRun, inPoly, lineDist } from './pieces.js';

export const OUTLINE = [[50.65, 150.06], [25.17, 163.73], [47.74, 200.02], [53.88, 197.96], [122.13, 167.54], [89.15, 0], [5.65, 58.68], [0, 67.2], [38.7, 131.3]];
export const ROAD = [[-211, 99.9], [-152, 91], [-93, 76.4], [-34.5, 58.7], [12.5, 36.6], [53.7, 14], [83, -5], [112.5, -22.7], [142, -41.8], [168, -64]];
export const PLOT = { center: [60, 97], R: 142, lat: 14.0459, lon: 99.5138, gate: [30, 41], dir: [0.85, 0.53] };
const LANE = [[29.6, 41.4], [35, 51], [41.4, 62.9], [52.1, 82.9], [62.9, 102.9], [70.7, 118.6], [79.3, 135.7], [85, 152.9], [89.3, 167.1], [92.6, 177.6]];
const RAIL = [[-211, 63], [-93, 36.6], [-22.8, 10.2], [24.3, -13.4], [71.4, -38.4], [110, -70]];
const WROAD = [[-33, 64], [-40.4, 92.5], [-55, 139.6], [-67, 186.6], [-77, 239.6], [-82, 269]];

export function context(k) {
  surround(k, {
    center: PLOT.center, R: PLOT.R, outline: OUTLINE, seed: 11,
    fields: [
      { p: [[97, -8], [128, 168], [132, 240], [260, 240], [260, -60], [120, -60]], c: '#E3DFC8', kind: 5.955 }, { p: [[52, 204], [124, 173], [130, 260], [-30, 260], [-28, 232], [22, 214]], c: '#E3DFC8', kind: 5.955 },
      { p: [[-31, 66], [-3, 68], [36, 133], [48, 151], [23, 165], [46, 203], [20, 214], [-30, 232], [-70, 236], [-64, 180], [-52, 138], [-38, 92]], c: '#D9DDC6' },
    ],
    water: [[[111.6, 212], [121.4, 211], [118, 186], [107, 187]]],
    roads: [{ l: ROAD, w: 9, dash: [0], edge: [-4, 4] }, { l: WROAD, w: 6.4 }, { l: [[94, -6], [103.5, 40], [116, 104], [127.4, 163], [131, 200], [136, 250]], w: 3.2, verge: 0, c: '#DCD0BB' }, { l: [[115.5, -10], [186, 204], [198, 250]], w: 1.6, verge: 0, c: '#D5CAB4' }, { l: [[162, -51], [212, 240]], w: 1.6, verge: 0, c: '#D5CAB4' }],
    rails: [RAIL],
    houses: [
      [8.6, 49.6, 33, 8.2, 2.9, -38, 1.3, 1], [25, 5.6, 62, 12, 4.4, -28.4, 1.7], [68.5, -22.5, 40, 13, 4.4, -37, 1.7, 1], [103, -45, 40, 13, 4.4, -36, 1.7], [-28, -10, 58, 34, 7, -28, 2.4], [28, -40, 46, 28, 7, -28, 2.4, 1],
      [-64.5, 124, 23, 33, 6.4, 17, 2.4], [-60, 84, 30, 9, 3.4, -13, 1.3, 1], [-57, 207, 14, 10, 3.4, 32, 1.4, 1], [-38, 189, 15, 9, 3.4, 32, 1.4], [-34, 113, 12, 9, 3, 24, 1.2, 1], [-14, 109, 10, 7, 3, 60, 1], [-18, 143, 9, 8, 3, 20, 1.1],
    ],
    trees: [
      { in: [[-31, 68], [-2, 70], [36, 133], [46, 150], [22, 165], [44, 203], [18, 214], [-30, 230], [-66, 232], [-60, 180], [-50, 138], [-38, 92]], n: 96, gap: 7, t: ['broad', 'broad', 'tall', 'round'], s: [0.95, 1.4], off: 5 },
      { in: [[-40, 60], [10, 34], [50, 10], [40, 0], [-20, 28], [-70, 48]], n: 16, gap: 7, t: ['broad', 'round'] }, { in: [[125, 172], [131, 172], [137, 240], [130, 240]], n: 9, gap: 6, t: ['round', 'bush'], s: [1, 1.6] },
      { in: [[-110, 260], [-80, 250], [-70, 190], [-58, 145], [-90, 140], [-120, 200]], n: 16, gap: 8 }, { in: [[95, -10], [130, -36], [150, -60], [110, -70], [60, -46]], n: 14, gap: 7, t: ['broad', 'round', 'bush'] },
    ],
    poles: [{ l: ROAD, off: 6.4, step: 30 }],
  });
}

/* ───────── the farm as it stands ───────── */
const GREY = ['#C9CED1', '#BFC5C8', '#D3D7D9', '#C4CACD'], RUST = ['#7E4037', '#884A3E', '#743A33', '#935548'], WORN = ['#8A493D', '#A3705F', '#7B4036', '#C0A093', '#95594B'], SLATE = ['#6A6E72', '#74787C', '#606468'];
/* x, y, length, width, angle, roof */
export const HOUSES = [
  [18.2, 63.9, 32, 13.2, -31.5, GREY], [30.9, 83.8, 34, 13, -30, GREY], [42.1, 103, 32, 13, -30.4, GREY], [53.4, 121.4, 32, 10.6, -27.3, GREY], [61.6, 139.2, 29.5, 12, -20.3, RUST], [69.6, 155.8, 26.5, 15.5, -22.6, RUST], [44.6, 170.2, 27.5, 11.6, -25, RUST], [66.2, 182.2, 48, 12.2, -20.5, RUST],
  [69.6, 51.6, 49, 12, -33, ['#F2F2EE', '#EDEEEA'], 1], [74.5, 66.9, 44.5, 12.6, -30.4, SLATE], [80.6, 81.6, 37, 12.6, -30, WORN], [88.6, 103.6, 33, 14.2, -24.5, WORN], [93.6, 124.4, 27.6, 13, -18.3, WORN], [99, 145, 24.6, 12.4, -18.9, RUST], [104.6, 165.6, 22, 11.6, -20.5, WORN],
];
const STRIPS = [[[33, 120.6], [62.5, 104.4]], [[36, 185.6], [82, 167.5]], [[73, 99.5], [101, 85.5]], [[78, 119.8], [106, 108.6]], [[84, 139.6], [109.5, 131]], [[92, 159.4], [113.5, 151.6]], [[23, 98], [44, 86]]];
function ground(k, base, kind) { k.obj(60, 97); k.patch(OUTLINE, 0.05, C(base), { kind }); }

export function now(k) {
  const r = rng(21); ground(k, '#BBAA90', 4);
  k.obj(60, 100); for (const s of STRIPS) k.strip(s, 4.4, 0.065, C('#8F9A62'), { kind: 3 }); k.strip(LANE, 5.4, 0.085, C('#CBC6BC')); k.patch([[24, 46.4], [42, 33.6], [48.5, 42], [33, 53]], 0.08, C('#CBC6BC'), { kind: 0 }); k.patch([[60, 21.6], [87.6, 2.6], [90, 12], [66, 26]], 0.08, C('#C6C0B4'), { kind: 0 });
  HOUSES.forEach(([x, y, L, W, a, roof, vent], i) => coop(k, x, y, L, W, a, { roof: roof[0], vary: roof, vent: vent && '#9BA0A3', wall: i % 4 === 1 ? 'shut' : 'net', side: '#CFC8BA', eave: 2.8, ridge: 2.8 + W * 0.23 }));
  // office with the blue roof, hatchery, tall feed store
  hall(k, 47.4, 47, 17, 17, -35, { roof: '#2F63B4', edge: '#28559C', eave: 5.2, ridge: 7.2, doors: 3, wall: '#EFEDE6' }); k.at(41.6, 38.8, -35, (q) => { q.obj(0, 0); q.box(0, 0, 16, 4.6, 0.16, C('#5C97CC'), { y: 3.3 }); for (const x of [-7.6, -2.5, 2.5, 7.6]) q.box(x, -2, 0.2, 0.2, 3.3, C('#E9E6DE')); });
  hall(k, 61.6, 36.4, 16.5, 16.5, -33, { roof: '#6A6E72', vary: SLATE, eave: 4.2, ridge: 6.4, doors: 2, wall: '#D9D4C9' }); hall(k, 77.6, 26.8, 18, 21, -34, { roof: '#F0F1EE', eave: 7, ridge: 9.4, doors: 2, wall: '#F1EFE8', edge: '#DDE0DF' });
  // the big trees by the road, planting between the houses
  for (const [t, x, y, s] of [['broad', 50.6, 31.4, 1.5], ['broad', 57.4, 26.6, 1.42], ['broad', 45.4, 34.6, 1.1], ['round', 84.6, 8, 1.3], ['broad', 52, 155, 1.0], ['round', 48.4, 153, 1.2], ['tall', 33, 164, 0.9], ['broad', 38, 160.4, 0.9], ['round', 22, 79.5, 1.3], ['bush', 26, 77.6, 1.5], ['round', 33, 97, 1.2], ['bush', 90, 176.5, 1.6], ['round', 86.4, 181, 1.3], ['bush', 100.5, 175, 1.5]]) k.tree(t, x, y, s);
  for (const s of STRIPS) hedge(k, s, 2.5, ['bush', 'bush', 'round', 'palm', 'round'], r, [0.75, 1.15]);
  hedge(k, [[93.4, 14], [104, 68], [119, 145], [120.4, 163]], 3.1, ['bush', 'round', 'bush', 'palm'], r, [0.7, 1.15]); hedge(k, [[56, 194.6], [84, 182.6], [118, 167.6]], 3.4, ['bush', 'round', 'broad'], r, [0.7, 1]);
  wallRun(k, [[89.15, 0.4], [121.8, 167.3], [53.8, 197.7], [47.8, 199.7], [25.6, 163.7]], 1.7, 0.16, '#C9C3B7'); wallRun(k, [[50.4, 150], [38.6, 131.4], [0.5, 67.3]], 1.7, 0.16, '#C9C3B7');
  car(k, 68.2, 121.6, 152, '#F5F5F3'); car(k, 81.6, 142, 72, '#F2F2EE', true); car(k, 35.6, 45.4, 58, '#E5E3DD'); car(k, 72, 17.6, -34, '#F2F2EE', true); silo(k, 57.4, 88.4); silo(k, 66.5, 108); silo(k, 82, 129.5);
  for (const [x, y] of [[46, 75], [66, 107.6], [82, 145]]) { k.obj(x, y); k.box(x, y, 0.2, 0.2, 7.5, C('#A9A59D')); }
}

/* ───────── idea 1: carry on farming, renewed ───────── */
export function renewed(k) {
  const r = rng(22), silver = ['#DCE1E2', '#D5DBDD', '#E3E7E7']; ground(k, '#9CB375', 2);
  k.obj(60, 100); k.strip(LANE, 6.2, 0.085, C('#DAD5CA')); k.patch([[24, 46.4], [44, 32.4], [50, 41], [33, 54]], 0.08, C('#DAD5CA'), { kind: 0 }); k.patch([[62, 20.6], [88, 2.4], [90.5, 13], [68, 27]], 0.08, C('#DAD5CA'), { kind: 0 });
  HOUSES.forEach(([x, y, L, W, a], i) => coop(k, x, y, L, W, a, { roof: silver[0], vary: silver, wall: 'shut', side: '#F1EDE3', gable: '#F1EDE3', low: '#B9C6AE', post: '#E9E5DB', eave: 2.9, ridge: 2.9 + W * 0.22, fans: 1, solar: i % 3 === 2 ? 0 : -1 }));
  hall(k, 47.4, 47, 17, 17, -35, { roof: '#2F63B4', edge: '#28559C', eave: 5.2, ridge: 7.4, doors: 3, wall: '#F7F5EF', door: '#2C3B44' }); k.at(41.6, 38.8, -35, (q) => { q.obj(0, 0); q.box(0, 0, 16, 4.6, 0.2, C(TIMBER), { y: 3.4 }); for (const x of [-7.6, -2.5, 2.5, 7.6]) q.box(x, -2, 0.22, 0.22, 3.4, C('#F7F5EF')); q.glow(0, -2, 9); });
  hall(k, 61.6, 36.4, 16.5, 16.5, -33, { roof: silver[0], vary: silver, eave: 4.4, ridge: 6.6, doors: 2, wall: '#F7F5EF', door: '#6D8B57' }); hall(k, 77.6, 26.8, 18, 21, -34, { roof: '#F0F1EE', eave: 7, ridge: 9.4, doors: 2, wall: '#F7F5EF', door: '#6D8B57', solar: 1 });
  for (const [x, y] of [[36.4, 69.4], [47.5, 89.4], [58, 108.6], [67, 90.6], [76, 111.6], [84, 131.6]]) silo(k, x, y, '#EEF0F0'); for (const [x, y] of [[80, 13.5], [84, 11]]) silo(k, x, y, '#EEF0F0');
  for (const s of STRIPS) hedge(k, s, 4.4, ['round', 'broad', 'round'], r, [0.85, 1.05]); hedge(k, [[93.6, 14], [104, 68], [119, 145], [120, 162]], 5, ['tall', 'round', 'broad'], r, [0.8, 1]); hedge(k, [[56, 194.6], [84, 182.6], [118, 167.6]], 5, ['tall', 'broad'], r, [0.8, 1]);
  for (const [t, x, y, s] of [['broad', 50.6, 31.4, 1.5], ['broad', 57.4, 26.6, 1.42], ['broad', 45.4, 34.6, 1.1], ['broad', 52, 155, 1.0], ['tall', 33, 164, 0.95], ['broad', 38, 160.4, 0.95], ['flower', 27.4, 51, 1.3], ['flower', 30.6, 56.4, 1.2], ['flower', 23, 53, 1.2], ['round', 90, 176, 1.3]]) k.tree(t, x, y, s);
  wallRun(k, [[89.15, 0.4], [121.8, 167.3], [53.8, 197.7], [47.8, 199.7], [25.6, 163.7], [50.4, 150], [38.6, 131.4], [0.5, 67.3], [6, 58.8], [26, 44.6]], 1.9, 0.2, '#F1ECE1'); wallRun(k, [[34.6, 38.6], [60, 20.8]], 1.2, 0.2, '#F1ECE1');
  car(k, 46.4, 72.4, 62, '#6D8B57', true); car(k, 72.5, 17.6, -34, '#F2F2EE', true); car(k, 81.6, 142, 72, '#F2F2EE', true); for (const [x, y] of [[30.5, 46.6], [33, 45], [35.6, 43.2]]) car(k, x, y, 56, '#E5E3DD'); for (const [x, y] of along(LANE, 21, 3.8, 14)) lamp(k, x, y);
}

/* ───────── idea 2: homes and shops in the town ───────── */
export function town(k) {
  const r = rng(23); ground(k, '#97B46D', 2); const P = C('#DDD6C9');
  k.obj(60, 97); k.strip(LANE, 7, 0.085, P); k.patch([[5.8, 59], [89, 0.6], [92.6, 18], [15.5, 74]], 0.075, C('#D8D0C1'), { kind: 0 });
  // two rows of shops face the road, parking in front
  shophouses(k, 23.4, 60, 4, -35, { d: 11, seed: 1 }); shophouses(k, 67.6, 31.4, 8, -35, { d: 12, seed: 0 });
  const slot = (x, y, a, c) => car(k, x, y, a, c); for (let i = 0; i < 15; i++) { const t = i / 14, x = 40 + 44 * t, y = 31.6 - 30.6 * t; if (r() < 0.62) slot(x + 1.8, y + 2.6, 55, r.pick(['#F4F4F2', '#DAD7D0', '#3A3D42', '#7B1F22', '#5D6B78'])); }
  // market hall behind the shops
  hall(k, 80, 55.6, 26, 15, -34, { axis: 'u', roof: '#3E4247', wall: '#EFE8DB', eave: 5.4, ridge: 8.8, doors: 4, door: '#2C3B44', over: 1.6 }); k.glow(74, 47, 13);
  // houses along the lane
  const tone = [['#3E4247'], ['#5A4B40'], ['#3E4247', TIMBER], ['#6B5648']], H = [];
  const put = (x, y, a, i) => { const [roof, upper] = tone[i % 4]; H.push([x, y]); house2(k, x, y, a, { roof, upper, car: r.pick(['#F4F4F2', '#DAD7D0', '#3A3D42', '#7B1F22']) }); };
  [[39.5, 82, 0], [27.6, 88.6, 1], [50, 101.6, 2], [37.5, 108.4, 3], [59, 120.4, 0], [47.6, 126.6, 1], [69.6, 139.6, 2], [57.6, 144.2, 3]].forEach(([x, y, i]) => put(x, y, 60, i)); [[78, 156.5, 1], [66.4, 160.6, 0], [54.6, 164.6, 2], [42.6, 168.6, 3]].forEach(([x, y, i]) => put(x, y, 160, i)); [[62, 184.4, 0], [74.4, 180, 1], [50.4, 188.6, 2]].forEach(([x, y, i]) => put(x, y, -20, i));
  [[79.4, 92, 1], [87.4, 110.6, 0], [95.4, 129.4, 3], [101.6, 148.4, 2], [106.6, 164.4, 1]].forEach(([x, y, i]) => put(x, y, -114, i)); [[93.6, 86.6, 2], [100.6, 105.6, 1]].forEach(([x, y, i]) => put(x, y, 66, i));
  k.strip([[33, 95.6], [18, 77.6]], 4.6, 0.08, P); k.strip([[86.4, 158], [60, 173.6], [38, 180]], 5.4, 0.08, P);
  // small park with a pond
  pond(k, 66, 82.6, 6.4, 4.4, 6); sala(k, 60.6, 73.4, 4.6, 4.6); k.strip(smooth([[56, 87], [62, 76.6], [70, 75.6], [75.6, 81], [72, 89.4], [64, 91]], 5), 1.6, 0.075, C('#E9E1D2'));
  const free = (p) => inPoly(inset(OUTLINE, 3), p[0], p[1]) && lineDist(p, LANE) > 5 && H.every((h) => Math.hypot(h[0] - p[0], h[1] - p[1]) > 7.6) && !(p[1] < 74 - p[0] * 0.62 + 8) && Math.hypot(p[0] - 80, p[1] - 55.6) > 17 && Math.hypot(p[0] - 66, p[1] - 82.6) > 8.5;
  for (const p of scatter(r, [0, 0, 122, 200], 92, 4.4, free)) k.tree(r.pick(['broad', 'round', 'tall', 'flower', 'round']), p[0], p[1], r.r(0.65, 1));
  for (const [x, y] of along([[36, 36.6], [87, 1.6]], 6.4, 1.4, 3)) k.tree('round', x, y, 1.05); for (const [x, y] of along(LANE, 15, 4.2, 20)) lamp(k, x, y); hedge(k, inset(OUTLINE, 1.5).slice(0, 6), 2.4, ['bush'], r, [0.8, 1]);
}
