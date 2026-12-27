/* Kanchanaburi, the former resort. Outline: approximate — the owner's own marking on his drone photo, matched to satellite imagery
   (_src/land/kanchanaburi.json, metres east/north). Cabins, ring garden, main house, pond, ditch and trees are traced on the drone photos
   main-01, gallery-02 and gallery-04 after bringing them to scale; heights estimated from gallery-01, gallery-03 and overview-01. */
import { C, rng } from './kit.js';
import { DARK, DECK, GLASS, TIMBER, WHITE, along, blob, car, circle, coop, cottage, hall, hedge, inPoly, inset, lamp, lineDist, parasol, pond, sala, scatter, shop, smooth, surround, tunnelHouse, villa, wallRun, gate } from './pieces.js';

export const OUTLINE = [[104.18, 213.48], [97.17, 151.23], [50.4, -11], [-3.2, -6.4], [39.64, 221.21]];
export const ROAD = [[37.4, -98], [40, -64], [45.4, -42], [53.4, -20], [55.6, -11], [58.8, 0], [72.6, 50], [86.2, 100], [100.4, 151], [107.6, 213.5], [113, 262], [117.5, 330]];
export const PLOT = { center: [52, 105], R: 156, lat: 14.0485, lon: 99.5883, gate: [70.4, 60.4], dir: [0.186, 0.98] };
const POND = [[31.4, 85.4], [33.4, 121.8], [58.3, 117.4], [54, 98], [50.6, 84.2]], RING = [43, 45.5];
const DITCH = [[1.6, -3.6], [5, 14], [9.8, 38], [14.8, 62], [19.6, 86], [25, 112], [31, 141]];
/** x, y, turn of the five pairs of cabins */
const PAIRS = [[14.7, 14.3, 82], [16.6, 25.1, 80.4], [20.3, 37.4, 67], [23.7, 48.4, 65], [28.1, 58.1, 68.4]];

export function context(k) {
  surround(k, {
    center: PLOT.center, R: PLOT.R, outline: OUTLINE, seed: 41,
    fields: [
      { p: [[27, 232], [106, 226], [112, 276], [30, 284]], c: '#CFDABB', kind: 2 }, { p: [[-150, 240], [24, 230], [26, 290], [-150, 300]], c: '#E3DFC9' }, { p: [[-60, 16], [-5, 13], [6, 82], [-46, 86]], c: '#DADDC6', kind: 5.944 },
      { p: [[-60, 14], [-6, 11], [-10, -9], [-60, -5]], c: '#D6DBC1' }, { p: [[-160, -10], [-64, -6], [-62, 160], [-60, 226], [-160, 236]], c: '#E3DFC8' }, { p: [[63, -8], [70, 18], [220, 12], [220, -80], [44, -80], [46, -44]], c: '#E3DDC8' },
      { p: [[77, 40], [89, 82], [150, 78], [150, 36]], c: '#D8DDC3' }, { p: [[108, 160], [118, 262], [220, 250], [220, 150], [106, 146]], c: '#D9DDC5' },
    ],
    water: [[[-6.6, 176], [-7.6, 205], [21.6, 202], [18.2, 172]]],
    roads: [{ l: ROAD, w: 5.8 }, { l: [[-130, -7], [-30, -11.6], [20, -15], [49, -17.4]], w: 3.2, verge: 0, c: '#DCD0BB' }, { l: [[104, 220.5], [72, 224.5], [36, 228.6], [-20, 235], [-60, 239], [-160, 247]], w: 4, verge: 0, c: '#DCD0BB' }, { l: [[-9.4, -8], [-7.4, 2], [-2, 30], [4.4, 62], [9.6, 90], [14, 112]], w: 2.6, verge: 0, c: '#DFD5C4' }, { l: [[75, 37.4], [110, 34], [220, 26]], w: 4.4, verge: 0, c: '#DFD5C4' }, { l: [[103, 149], [122, 146], [140, 141]], w: 3.2, verge: 0, c: '#DCD0BB' }],
    houses: [
      [3, -21, 58, 5.6, 3.2, -4, 0.9], [-36, -42, 17, 28, 4.6, 6, 0], [18, -38, 26, 9, 4, -4, 1.4, 1], [-14, -52, 22, 16, 4.2, 4, 0, 1], [-37, 110, 16, 15, 3.8, 6, 2, 1], [-31, 133, 8, 13, 3.4, 8, 1.4],
      [1, 171.6, 8, 5.6, 2.8, -6, 1, 1], [-5, 160, 6.4, 15, 3, -24, 1.4], [6, 142, 5.6, 8, 2.8, 4, 1, 1], [101, 100.6, 16, 9, 3.2, -9, 1.8, 1], [113.5, 122, 10, 9, 3.4, -9, 1.8], [138, 125, 17, 19, 4.2, -6, 2.2], [121, 87, 15, 10, 3.6, -4, 1.8, 1], [172, 160, 8, 20, 3.6, -8, 1.6],
    ],
    trees: [
      { in: [[-36, 88], [6, 84], [17, 122], [28, 160], [38, 224], [-24, 230], [-40, 160]], n: 130, gap: 5.8, t: ['broad', 'broad', 'round', 'tall', 'palm'], s: [0.85, 1.3], off: 4.6 },
      { in: [[-14, -6], [-4, -6], [16, 90], [6, 90]], n: 20, gap: 4.6, t: ['round', 'broad'], s: [0.8, 1.05], off: 2.6 }, { in: [[-60, 18], [-8, 14], [4, 82], [-44, 84]], n: 26, gap: 7.5, t: ['round', 'bush'], s: [0.7, 1] },
      { in: [[90, 84], [104, 148], [150, 144], [150, 80]], n: 40, gap: 6, t: ['broad', 'round', 'palm'], s: [0.8, 1.15] }, { in: [[108, 152], [116, 212], [180, 202], [180, 150]], n: 66, gap: 6, t: ['broad', 'tall', 'round'], s: [0.85, 1.3] },
      { in: [[80, 42], [90, 80], [150, 76], [150, 38]], n: 34, gap: 6.4, t: ['round'], s: [0.75, 1] }, { in: [[66, 4], [74, 32], [120, 28], [118, 2]], n: 14, gap: 7, t: ['broad', 'round', 'bush'], s: [0.8, 1.15] }, { in: [[118, 214], [122, 262], [200, 250], [200, 208]], n: 40, gap: 7, t: ['round'], s: [0.8, 1] },
      { in: [[32, -24], [50, -26], [42, -60], [30, -60]], n: 9, gap: 6 }, { in: [[-160, 96], [-64, 96], [-64, 226], [-160, 226]], n: 14, gap: 14 }, { in: [[-50, 230], [100, 220], [104, 232], [-46, 244]], n: 14, gap: 8, t: ['bush', 'round'] },
    ],
    poles: [{ l: ROAD, off: 4.4, step: 27 }],
  });
}

/* ───────── buildings of the old resort ───────── */
const MAROON = ['#6B4440', '#643E3A', '#734B46', '#5E3A37'], AIR = { wall: '#EFE3BE', end: '#BFE0E4', roof: MAROON[0], vary: MAROON, slab: '#BDB6AA', post: '#9FB9BE', door: '#8A3F2A' }, NEW = { wall: WHITE, end: WHITE, roof: DARK, slab: DECK, post: TIMBER, door: GLASS };
/** two cabins side by side: two small gables, one porch; front towards −v */
function cabins(k, x, y, deg, o) {
  k.at(x, y, deg, (q) => {
    const roof = C(o.roof), vary = o.vary && o.vary.map((c) => C(c)); q.obj(0, 0); q.box(0, 0, 10.3, 12.6, 0.32, C(o.slab));
    for (const e of [-1, 1]) {
      q.gable(e * 2.6, 2.2, 5.05, 8, 3, 5.2, { axis: 'v', y: 0.3, wall: C(o.wall), end: C(o.end), roof, vary, sheet: 2.7, over: 0.2, overEnd: 0.6, th: 0.1, edge: roof, soffit: C('#B9A894') });
      q.box(e * 2.6, -1.84, 5, 0.08, 2.35, C(o.wall), { y: 0.32 }); q.box(e * 1.35, -1.9, 1.1, 0.1, 2, C(o.door), { y: 0.34, mat: o.door === GLASS ? 'g' : 'm' }); q.box(e * 3.5, -1.9, 1.5, 0.1, 1.1, C(GLASS), { y: 1.15, mat: 'g' }); q.box(e * 5.14, 2.4, 0.1, 1.5, 1.1, C(GLASS), { y: 1.2, mat: 'g' });
      if (o.slab === DECK) { q.box(e * 3.4, -4.4, 1.5, 0.7, 0.45, C('#FBFAF6'), { y: 0.32 }); q.box(e * 1.5, -4.2, 0.7, 0.7, 0.4, C(TIMBER), { y: 0.32 }); }
    }
    const T = [[-5.25, -1.5, 2.86], [5.25, -1.5, 2.86], [5.25, -6.45, 2.2], [-5.25, -6.45, 2.2]]; q.face('r', T, roof, [0, -4, -30], [[0, 0], [11.7, 0], [11.7, 5], [0, 5]]); q.face('m', T.map((p) => [p[0], p[1], p[2] - 0.12]), C('#B9A894'), [0, -4, 40]); q.face('m', [T[2], T[3], [T[3][0], T[3][1], 2.05], [T[2][0], T[2][1], 2.05]], roof, [0, 0, 2]);
    for (const u of [-5, -1.7, 1.7, 5]) q.box(u, -6.2, 0.16, 0.16, 2.2, C(o.post)); q.glow(0, -6, 8, 0.12, 0.5);
  });
}
/** the two-storey main house, front towards the ring garden */
function mainHouse(k, o) {
  k.at(41.3, 70.8, 46, (q) => {
    const roof = C(o.roof), cream = C(o.wall), g = C(GLASS); q.obj(0, 0); q.box(0, -0.4, 15.6, 15.6, 0.3, C(o.slab));
    q.box(0, 0.4, 13, 12.6, 3, cream, { y: 0.3 }); q.hip(0, 0.4, 13, 12.6, 3.3, 5.9, { roof, over: 1.5, edge: roof, soffit: C('#B9A894') });
    q.box(0.4, -0.6, 7.6, 11.6, 3.1, cream, { y: 3.5 }); q.gable(0.4, -0.6, 7.6, 11.6, 6.5, 8.7, { axis: 'v', y: 6.4, wall: cream, roof: C(o.top || o.roof), over: 0.9, overEnd: 1.4, edge: C(o.top || o.roof), soffit: C('#B9A894') });
    q.box(0.4, -7.4, 7, 2.2, 0.2, C(o.door === GLASS ? DECK : '#8A5A44'), { y: 3.35 }); q.box(0.4, -8.4, 7, 0.1, 0.95, C(o.post), { y: 3.5, mat: o.door === GLASS ? 'g' : 'm' }); for (const e of [-1, 1]) q.box(0.4 + e * 3.35, -8.3, 0.24, 0.24, 6.2, cream);
    q.box(0.4, -6.46, 3, 0.1, 2.2, g, { y: 3.6, mat: 'g' }); for (const [u, w] of [[-3.8, 2.2], [0.4, 2.4], [4.4, 2.2]]) q.box(u, -5.96, w, 0.1, 1.9, u === 0.4 ? C(o.door) : g, { y: u === 0.4 ? 0.4 : 1, mat: u === 0.4 && o.door !== GLASS ? 'm' : 'g' }); for (const e of [-1, 1]) { q.box(0.4 + e * 3.84, -1, 0.1, 2.2, 1.3, g, { y: 4.6, mat: 'g' }); q.box(e * 6.54, 0.6, 0.1, 2.6, 1.3, g, { y: 1.3, mat: 'g' }); }
    q.glow(0, -9, 10, 0.12, 0.55);
  });
}
/** kerb, path and planting around the round pond in the middle */
function ring(k, fresh) {
  const [x, y] = RING; k.obj(x, y); k.prism(circle(x, y, 12.5, 48), 0.16, C(fresh ? '#F1ECE1' : '#D9D4C9')); k.patch(circle(x, y, 12.1, 48), 0.18, C(fresh ? '#DDD5C6' : '#ABA69C'), { kind: 0 }); k.prism(circle(x, y, 9.3, 44), 0.42, C(fresh ? '#F1ECE1' : '#D6D0C4')); k.patch(circle(x, y, 8.7, 44), 0.44, C(fresh ? '#8FB167' : '#7C9450'), { kind: fresh ? 2 : 3 });
  k.patch(fresh ? circle(x, y, 6.4, 36) : blob(42.4, 47.2, 5, 3.4, 4), 0.46, C(fresh ? '#3E716C' : '#6C7657'), { mat: 'w' });
}
/** rectangular pond with a stone edge; pads = share of lily leaves */
function lily(k, r, pads, kerb = '#CDBFA6', water = '#56705A') {
  k.obj(44, 103); k.prism(inset(POND, -1.1), 0.16, C(kerb), { topMat: 'gnd' }); k.patch(POND, 0.19, C(water), { mat: 'w' }); const In = inset(POND, 0.9), tone = ['#7FA35A', '#8DB063', '#719550', '#9ABB70'];
  for (const p of scatter(r, [31, 83, 59, 122], Math.round(520 * pads), 1.05, (q) => inPoly(In, q[0], q[1]))) k.patch(circle(p[0], p[1], r.r(0.42, 0.78), 7), 0.225, C(r.pick(tone)), { mat: 'm' });
}
const BELT = [[20.5, 90], [27.4, 116], [33.5, 142], [38, 166], [44, 196], [48.4, 216], [41, 218], [35.6, 192], [30, 162], [24, 130], [16.5, 90]];
/** the trees that stand there now and stay in every idea */
function kept(k, r, belt = 46) {
  for (const p of scatter(r, [15, 88, 50, 220], belt, 3.6, (q) => inPoly(BELT, q[0], q[1]))) k.tree(r.pick(['broad', 'broad', 'round', 'broad', 'tall']), p[0], p[1], r.r(0.75, 1.1));
  for (const [t, x, y, s] of [['broad', 54.6, 92.6, 1.15], ['broad', 57, 97.6, 1], ['broad', 53, 77.4, 1], ['broad', 58, 74.4, 1.3], ['broad', 57.4, 81.6, 1.15], ['broad', 71, 73.4, 1.1], ['round', 65, 78, 1.2], ['broad', 24.6, 92, 1.15], ['broad', 28.4, 86.4, 1], ['palm', 46.4, 84.6, 1.15], ['palm', 33.4, 64.4, 0.8], ['palm', 31.2, 63.2, 0.7], ['broad', 10.6, 38.4, 1.05], ['broad', 24.4, 3.4, 0.95], ['round', 15.6, -6, 1.2], ['round', 61.6, 29.4, 1.2], ['broad', 57.4, 42.4, 0.8], ['round', 53, 36, 1.3], ['round', 47.6, 58.6, 1.2], ['round', 53.6, 57, 1.1], ['round', 17, 62, 1.1], ['round', 18.4, 71, 1.2], ['round', 20.4, 76, 1.3]]) k.tree(t, x, y, s);
  for (const [x, y] of along([[36, 124.6], [60, 120.4]], 4.6, 0, 1)) k.tree('round', x, y, r.r(1, 1.3));
}

export function now(k) {
  const r = rng(51); k.obj(50, 100); k.patch(OUTLINE, 0.05, C('#C9AE8E'), { kind: 4 });
  k.patch([[39.4, 127], [60, 122.6], [62, 100], [71, 78], [77, 82], [96.4, 151.2], [103.2, 212.2], [48.6, 218.6], [44, 180]], 0.06, C('#D8B692'), { kind: 4 }); k.patch([[5.6, -3.4], [48.6, -8], [54, 5], [29, 4], [24, 9], [8, 8]], 0.06, C('#D3C2A4'), { kind: 4 });
  k.obj(14, 60); k.strip(DITCH, 6.4, 0.075, C('#8BA05A'), { kind: 3 }); k.strip(DITCH.map(([x, y]) => [x - 0.6, y]), 1.7, 0.1, C('#6F8455'), { mat: 'w' }); k.strip([[2, -3.6], [20, -6], [37, -8]], 2.6, 0.1, C('#7F8C6C'), { mat: 'w' });
  // weathered concrete yard and the gravel court
  k.obj(44, 36); k.patch([[20.8, 9], [29.6, 12.4], [57.2, 7], [58.6, 13], [60.6, 31], [65.4, 48], [69.6, 61], [68, 66.6], [56.4, 66], [50, 62], [36, 60.6], [31, 51], [27.4, 40.4], [23.8, 30], [22, 19.4]], 0.08, C('#B4AFA5'), { kind: 0 }); k.patch([[31.8, 16.2], [34, 27.4], [60, 22.4], [57.6, 12.4]], 0.1, C('#C3AD9B'), { kind: 4 }); k.patch([[31.8, 16.2], [32.9, 21.6], [58.8, 17], [57.6, 12.4]], 0.11, C('#B0B0AE'), { kind: 4 });
  for (const p of PAIRS) cabins(k, ...p, AIR); mainHouse(k, { ...AIR, top: '#8D626B' }); ring(k, false);
  k.at(42.4, 6, -13.8, (q) => { q.obj(0, 0); q.box(0, 0, 26.6, 6.4, 0.14, C('#AFA99E')); q.gable(0, 0, 26.6, 6.4, 3, 4.1, { axis: 'u', walls: false, roof: C(MAROON[0]), vary: MAROON.map((c) => C(c)), sheet: 3, over: 0.35, edge: C(MAROON[1]), soffit: C('#A9998A') }); for (let i = 0; i <= 6; i++) for (const e of [-1, 1]) q.box(-13 + i * 4.33, e * 3, 0.18, 0.18, 3, C('#B9B3A8')); q.box(-8, 0, 7, 2.6, 1.1, C('#8C7A66')); q.box(4, 0.4, 5, 2.2, 0.9, C('#7D8B78')); });
  k.at(34.4, 81.4, -20, (q) => { q.obj(0, 0); q.gable(0, 0, 10.4, 12, 3, 3.7, { axis: 'v', walls: false, roof: C('#B9B8B2'), vary: ['#B9B8B2', '#AEADA7', '#C5C4BE'].map((c) => C(c)), over: 0.3, edge: C('#9E9D97'), soffit: C('#8F8D86') }); for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) q.box(a * 4.9, b * 5.6, 0.18, 0.18, 3, C('#B5AEA2')); });
  hall(k, 28.4, 71.6, 4.6, 5, -22, { roof: MAROON[0], wall: '#DCD2BB', eave: 2.4, ridge: 3.1, doors: 1, over: 0.3 }); k.at(23.2, 72.8, 20, (q) => { q.obj(0, 0); for (const a of [-1, 1]) for (const b of [-1, 1]) q.box(a * 1.1, b * 1.1, 0.16, 0.16, 6.6, C('#A9A59D')); q.box(0, 0, 2.6, 2.6, 0.16, C('#A9A59D'), { y: 4.2 }); q.cyl(0, 0, 0.95, 0.95, 4.36, 6.2, C('#4F86C2'), { n: 18 }); q.gable(0, 0, 2.6, 2.6, 6.6, 7.1, { axis: 'u', walls: false, roof: C('#C9C4BA'), over: 0.3 }); });
  lily(k, r, 1); kept(k, r);
  // ring garden: reeds, grasses and the bougainvillea; brush piles, sand and gravel on the cleared ground
  for (const p of scatter(r, [34, 37, 52, 54], 34, 1.7, (q) => Math.hypot(q[0] - 43, q[1] - 45.5) < 8 && Math.hypot(q[0] - 42.4, (q[1] - 47.2) * 1.3) > 5)) k.tree('bush', p[0], p[1], r.r(0.7, 1.2)); for (const [x, y, s] of [[35.8, 43.4, 1], [37.4, 40.4, 1.1], [36, 41, 0.9], [49.6, 60.2, 0.7]]) k.tree('flower', x, y, s, undefined, 0);
  for (const [x, y] of [[68, 194], [74.6, 194.4], [80, 193.6], [57, 187.4], [57.4, 179.6], [61, 175], [75, 180], [66, 170], [65, 163.6], [61, 201]]) { k.obj(x, y); k.cyl(x, y, 2.3, 0.5, 0.05, 1, C('#8F8272'), { n: 9 }); }
  k.obj(75, 133); k.cyl(75, 133.6, 4.2, 0.4, 0.05, 1.7, C('#DDB56C'), { n: 16 }); k.cyl(75.6, 127, 3.4, 0.4, 0.05, 1.5, C('#A5A6AA'), { n: 16 }); for (const [x, y, a, b, s] of [[84, 128, 8, 8.5, 3], [68, 97, 5, 4, 5], [55, 146, 6, 5, 8], [66, 148, 4, 5, 2]]) k.patch(blob(x, y, a, b, s), 0.075, C('#A8967F'), { kind: 4 }); k.patch(blob(85, 129, 5.6, 6.4, 7), 0.095, C('#9C978B'), { mat: 'w' });
  for (const p of scatter(r, [7, -4, 50, 6], 60, 1.9, (q) => inPoly([[8, -2], [48, -6.6], [52, 1], [29, 2.4], [22, 7], [9, 6]], q[0], q[1]) && Math.hypot(q[0] - 24.4, q[1] - 3.4) > 4)) { k.obj(p[0], p[1]); k.cyl(p[0], p[1], 0.42, 0.42, 0.05, 0.5, C('#A98F78'), { n: 9, top: C('#5F5147') }); }
  // salmon wall, blue gate, picket fence and the roofed entrance
  wallRun(k, [[57, 11.8], [50.2, -10.7], [-3, -6.1]], 1.35, 0.18, '#C98F7E', '#D9A696'); k.obj(58.4, 16); k.strip([[57.4, 13.2], [59, 18.6]], 0.08, 0.15, C('#8FB6CC'), { h: 1.3, mat: 'm' }); wallRun(k, [[59.3, 19.6], [68.6, 52.4]], 1.1, 0.08, '#7C4734'); wallRun(k, [[72.8, 66.8], [97, 151.2], [104, 213.2]], 0.55, 0.16, '#B8AC9C');
  k.at(70.6, 60.6, 73.6, (q) => { q.obj(0, 0); for (const u of [-3.4, 3.4]) { q.box(u, 0, 0.7, 0.7, 3.2, C('#4F86C2')); q.box(u, 0, 0.8, 0.8, 0.5, C('#E3C25B'), { y: 1.2 }); } q.gable(0, 0, 9.6, 1.5, 3.2, 3.8, { axis: 'u', walls: false, roof: C(MAROON[0]), over: 0.4 }); }); car(k, 61.6, 61.4, -8, '#F5F5F3');
}

/* ───────── shared by the ideas ───────── */
const LAWN2 = '#93B269', PAVE = '#DDD5C6';
function ground(k) { k.obj(50, 100); k.patch(OUTLINE, 0.05, C(LAWN2), { kind: 2 }); k.obj(14, 60); k.strip(DITCH, 3.4, 0.07, C('#7F9F5C'), { kind: 3 }); k.strip(DITCH.map(([x, y]) => [x - 0.4, y]), 1.5, 0.1, C('#4F7E76'), { mat: 'w' }); }
function edge(k, r, g0 = [68.8, 55], g1 = [71.9, 65.8]) {
  wallRun(k, [g0, [50.2, -10.7], [-3, -6.1]], 1.6, 0.22, '#F1ECE1'); wallRun(k, [g1, [97, 151.2], [104, 213.2], [40, 220.9]], 1.6, 0.22, '#F1ECE1'); const G = [g0, g1].map(([x, y]) => [x - 0.3, y]); gate(k, G[0], G[1], TIMBER);
  hedge(k, [[56, 15], g0], 3.1, ['round', 'bush'], r, [0.9, 1.1]); hedge(k, [[g1[0] - 1, g1[1] + 4], [94.8, 151], [101.4, 211]], 4.4, ['round', 'tall', 'round', 'broad'], r, [0.75, 0.95]); hedge(k, [[50, 217], [100, 211.4]], 5, ['broad', 'round'], r, [0.8, 1]);
}
/** canvas tent on a deck */
function tent(k, x, y, deg) { k.at(x, y, deg, (q) => { q.obj(0, 0); q.box(0, -1, 6.4, 9, 0.35, C(DECK)); q.gable(0, 0.4, 4.6, 5.6, 1.5, 3.7, { axis: 'v', y: 0.35, wall: C('#F3EAD8'), roof: C('#F6EFDF'), over: 0.7, overEnd: 0.9, roofMat: 'm', edge: C('#D9C9A8'), soffit: C('#E9DCC2') }); q.box(0, -2.46, 1.7, 0.08, 1.9, C('#C9A36A'), { y: 0.4 }); q.box(-1.8, -4.2, 0.8, 0.8, 0.45, C('#FBFAF6'), { y: 0.35 }); q.box(1.8, -4.2, 0.8, 0.8, 0.45, C('#FBFAF6'), { y: 0.35 }); q.glow(0, -3, 6, 0.4, 0.62); }); }

/* ───────── idea 1: the resort reopened ───────── */
export function lodge(k) {
  const r = rng(52); ground(k); edge(k, r); const P = C(PAVE);
  k.obj(44, 36); k.patch([[21, 9.6], [29.6, 12.6], [57.4, 7.6], [58.6, 13], [60.4, 24], [60, 31], [64, 45], [69.4, 58], [68.4, 65.6], [57, 65], [50, 62], [36, 60.6], [31, 51], [27.4, 40.4], [23.8, 30], [22, 19.4]], 0.08, P, { kind: 0 }); for (let i = 0; i < 8; i++) { const t = i / 8, x = 35.6 + 21 * t, y = 24.6 - 4.6 * t; k.patch([[x - 0.06, y - 4], [x + 0.06, y - 4], [x + 1.1, y + 0.4], [x + 0.98, y + 0.4]], 0.1, C('#FBF8F1')); if ([0, 1, 3, 4, 6].includes(i)) car(k, x + 1.9, y - 1.9, 76, ['#F4F4F2', '#3A3D42', '#7B1F22', '#DAD7D0', '#5D6B78', '#F0F0EE', '#2F3338'][i]); }
  for (const p of PAIRS) cabins(k, ...p, NEW); mainHouse(k, { ...NEW, wall: WHITE }); ring(k, true); for (const p of circle(43, 45.5, 7.6, 22)) k.tree(r.pick(['flower', 'bush', 'bush']), p[0], p[1], r.r(0.45, 0.62), undefined, 0.3); k.obj(43, 45.5); k.cyl(43, 45.5, 1.5, 1.5, 0.3, 0.85, C('#F1ECE1'), { n: 20 }); k.cyl(43, 45.5, 0.24, 0.24, 0.85, 2.1, C('#F1ECE1'), { n: 10 });
  // dining pavilion under the old long roof
  k.at(42.4, 5.6, -13.8, (q) => { q.obj(0, 0); q.box(0, 0, 27, 8, 0.3, C(DECK)); q.gable(0, 0, 26.6, 6.8, 3.1, 5.2, { axis: 'u', walls: false, roof: C(DARK), over: 0.9, soffit: C(TIMBER), edge: C('#2F3236') }); for (let i = 0; i <= 6; i++) for (const e of [-1, 1]) q.box(-13 + i * 4.33, e * 3.2, 0.2, 0.2, 3.2, C(TIMBER)); for (let i = 0; i < 6; i++) q.box(-10.8 + i * 4.33, 0, 2, 1, 0.75, C('#FBFAF6'), { y: 0.3 }); q.glow(-6, 0, 8, 0.4, 0.5); q.glow(6, 0, 8, 0.4, 0.5); });
  k.at(34.4, 81.4, -20, (q) => { q.obj(0, 0); q.box(0, 0.6, 11, 12, 0.35, C(DECK)); for (const [x, y] of [[-3, -2.6], [2.6, -2.6], [-3, 2.8], [2.6, 2.8]]) { q.box(x, y, 1, 1, 0.75, C('#FBFAF6'), { y: 0.35 }); parasol(q, x, y); } q.glow(0, 0, 9, 0.4, 0.5); });
  lily(k, r, 0.22, '#E3DBCB', '#3E716C'); k.obj(57, 107); k.strip([[60, 108.5], [47.4, 106]], 2.2, 0.35, C(DECK), { h: 0.14, mat: 'm' }); k.at(44.6, 105.4, -12, (q) => sala(q, 0, 0, 5.4, 5.4));
  // open lawn at the far end: marquee, tents, fire circle, loop path
  k.obj(72, 160); k.strip(smooth([[64, 66], [69, 84], [66, 104], [63.5, 122], [56, 134], [50, 156], [54, 184], [64, 202], [82, 203], [93, 190], [91.6, 166], [86, 142], [77, 116], [71, 96], [69, 84]], 6), 2.6, 0.085, P);
  k.at(73, 152, 74, (q) => { q.obj(0, 0); q.box(0, 0, 23, 11, 0.25, C(DECK)); for (const u of [-7.2, 0, 7.2]) { q.cyl(u, 0, 5.2, 0.16, 3, 6.4, C('#FBF8F0'), { n: 8, cap: false }); for (const [a, b] of [[-3.5, -3.5], [3.5, -3.5], [-3.5, 3.5], [3.5, 3.5]]) q.box(u + a, b, 0.12, 0.12, 3.05, C('#E4DCCB')); for (const b of [-1.8, 1.8]) q.box(u, b, 3, 0.9, 0.75, C('#FBFAF6'), { y: 0.25 }); q.glow(u, 0, 7, 0.4, 0.62); } });
  [[46.6, 152, -98], [47.4, 164, -96], [49, 176, -98], [51.4, 188, -104], [57.8, 199, -140], [71, 208, 178]].forEach((t) => tent(k, ...t)); k.obj(74, 184); k.prism(circle(74, 184, 4.6, 28), 0.12, C('#E4D9C4')); k.cyl(74, 184, 0.9, 0.9, 0.1, 0.5, C('#8C867C'), { n: 14 }); k.cyl(74, 184, 0.5, 0.06, 0.5, 1.3, C('#FF9A3C'), { n: 8 }); k.glow(74, 184, 11, 0.2, 1); for (const p of circle(74, 184, 3.5, 7)) k.at(p[0], p[1], Math.atan2(p[1] - 184, p[0] - 74) * 57.3 + 90, (q) => q.box(0, 0, 1.5, 0.5, 0.45, C(TIMBER)));
  for (const [t, x, y, s] of [['broad', 8, 3, 0.95], ['flower', 14, 0.4, 0.95], ['round', 20.6, -5, 1.3], ['broad', 30, -5.6, 1], ['flower', 37, -7, 0.9], ['round', 44, -7.4, 1.2], ['palm', 5.4, 9.6, 1], ['round', 3.4, -2, 1.2]]) k.tree(t, x, y, s);
  kept(k, r); for (const p of scatter(r, [58, 128, 100, 210], 20, 7, (q) => inPoly(inset(OUTLINE, 5), q[0], q[1]) && Math.hypot(q[0] - 74, q[1] - 184) > 9 && Math.hypot(q[0] - 73, q[1] - 152) > 14 && q[0] > 57)) k.tree(r.pick(['broad', 'round', 'flower', 'tall']), p[0], p[1], r.r(0.75, 1));
  for (const p of PAIRS) for (const e of [-6, 6]) { const a = (p[2] - 0) * Math.PI / 180; k.tree(r.pick(['round', 'flower']), p[0] + Math.cos(a) * e + Math.sin(a) * 6, p[1] + Math.sin(a) * e - Math.cos(a) * 6, 0.62); } for (const p of circle(43, 45.5, 13.4, 10)) lamp(k, p[0], p[1]); for (const p of along([[69, 84], [77, 116], [86, 142], [91.6, 166], [93, 190]], 14, 2.2, 6)) lamp(k, p[0], p[1]);
}

/* ───────── idea 2: one family's house in a garden ───────── */
export function retreat(k) {
  const r = rng(53); ground(k); edge(k, r, [53.8, 1.6], [55.9, 8.9]); const P = C(PAVE);
  k.obj(34, 4); k.patch(smooth([[55, 5.2], [47, 8], [40, 11.6], [30, 13.6], [19, 13.4], [12.6, 8], [14, 1], [22, -2.4], [34, -3.4], [45, -2.4], [54, 2]], 5), 0.08, P, { kind: 0 }); k.prism(blob(29, 4.6, 4.4, 2.8, 3), 0.25, C('#F1ECE1')); k.patch(blob(29, 4.6, 4, 2.4, 3), 0.27, C(LAWN2), { kind: 2 }); k.tree('broad', 29, 4.6, 0.9);
  villa(k, 33.6, 24, 76); hall(k, 11.4, 1.6, 7.6, 8, 78, { roof: DARK, wall: WHITE, eave: 2.9, ridge: 4.6, doors: 1, door: TIMBER }); car(k, 42.6, 3.4, 166, '#3A3D42'); car(k, 37.6, 0.4, 170, '#F4F4F2'); 
  cottage(k, 23.6, 72, 166, { w: 8.4, d: 13 }); k.strip(smooth([[43, 52], [40, 60], [33, 67], [30.6, 74]], 5), 1.8, 0.085, P); hedge(k, [[11.6, 20], [18, 54]], 3.2, ['round', 'bush'], r, [0.8, 1]);
  pond(k, 47, 104, 13.4, 18.6, 12); k.obj(60, 98); k.strip([[64, 97], [54, 99.4]], 2.4, 0.4, C(DECK), { h: 0.14, mat: 'm' }); k.at(52, 100, 14, (q) => sala(q, 0, 0, 5.6, 5.6));
  k.strip(smooth([[52, 50], [60, 66], [66, 86], [66, 106], [62, 126], [54, 140], [52, 160], [57, 184], [68, 200], [86, 200], [93, 184], [88, 160], [80, 138], [74, 120], [66, 106]], 6), 1.9, 0.085, P);
  // orchard, meadow and a fire circle
  for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) { const x = 61 + i * 5.6 + j * 1.5, y = 140 + j * 8 - i * 0.8; if (inPoly(inset(OUTLINE, 6), x, y) && Math.hypot(x - 78, y - 186) > 8) k.tree('round', x, y, r.r(0.95, 1.2)); }
  k.obj(78, 187); k.prism(circle(78, 187, 4.2, 28), 0.12, C('#E4D9C4')); k.cyl(78, 187, 0.8, 0.8, 0.1, 0.5, C('#8C867C'), { n: 14 }); k.cyl(78, 187, 0.45, 0.06, 0.5, 1.2, C('#FF9A3C'), { n: 8 }); k.glow(78, 187, 10, 0.2, 1); for (const p of circle(78, 187, 3.2, 6)) k.at(p[0], p[1], Math.atan2(p[1] - 187, p[0] - 78) * 57.3 + 90, (q) => q.box(0, 0, 1.5, 0.5, 0.45, C(TIMBER)));
  for (const p of scatter(r, [15, 88, 50, 220], 50, 3.6, (q) => inPoly(BELT, q[0], q[1]))) k.tree(r.pick(['broad', 'broad', 'round', 'tall']), p[0], p[1], r.r(0.75, 1.1));
  for (const [t, x, y, s] of [['broad', 56, 80, 1.15], ['broad', 61.6, 74, 1.1], ['flower', 50, 78, 1.1], ['broad', 71, 76, 1], ['broad', 74.6, 96, 0.95], ['flower', 34, 84, 1], ['round', 38, 80, 1], ['broad', 28, 90, 1.05], ['tall', 58, 56, 0.9], ['broad', 62.6, 52, 1], ['flower', 57, 62, 0.95], ['round', 17, 36, 1.2], ['tall', 13.6, 30, 0.85], ['broad', 20, 60, 0.9], ['broad', 72, 130, 1], ['flower', 60, 131, 1.05], ['round', 48.6, 128, 1.2], ['broad', 42, 127, 0.95], ['palm', 56.6, 30, 1], ['palm', 58.4, 36, 1.05], ['palm', 60, 42, 0.95], ['flower', 21, 8.6, 0.9], ['round', 47.4, 12.8, 0.9], ['broad', 47, 208, 1], ['broad', 92, 206, 0.9]]) k.tree(t, x, y, s);
  for (const [x, y] of along([[52, 50], [60, 66], [66, 86], [66, 106], [62, 126]], 11, 1.7, 4)) lamp(k, x, y); for (const [x, y] of along([[52, 160], [57, 184], [68, 200]], 12, 1.7, 4)) lamp(k, x, y);
}

/* ───────── idea 3: orchard, vegetables and fish ───────── */
export function mixed(k) {
  const r = rng(54); ground(k); edge(k, r); const P = C(PAVE), soil = C('#A98A66');
  k.obj(60, 60); k.strip(smooth([[72, 60], [64, 60.6], [57.6, 56], [50, 36], [44, 18], [36, 10], [24, 9]], 6), 4, 0.085, P); k.strip(smooth([[64, 60.6], [66, 76], [68, 96], [73, 116], [80, 140], [87, 166], [92, 196]], 6), 3, 0.085, P); k.patch([[52, 44], [66, 40], [70, 58], [58, 62]], 0.08, P, { kind: 0 });
  cottage(k, 18, 16, 172, { w: 9.4, d: 15 }); k.at(20.6, 43.4, -12, (q) => sala(q, 0, 0, 5, 5)); pond(k, 21.6, 35.4, 6.4, 4.6, 5); shop(k, 40.2, 29.6, 164); car(k, 60, 45.6, 74, '#F4F4F2'); car(k, 63, 44.8, 74, '#3A3D42'); car(k, 66.6, 52, 254, '#F2F2EE', true);
  // vegetables: three tunnels and open beds
  for (let i = 0; i < 3; i++) tunnelHouse(k, 22.6 + i * 10.4, 66.4 - i * 1.8, -12, i, 24); const G = ['#7DA648', '#96BC55', '#6E9A40', '#A3C35E', '#88AE4B', '#B7C767'];
  for (let i = 0; i < 9; i++) { const x = 26 + i * 3, y = -0.6 - i * 0.62; k.obj(x, y); k.at(x, y, -14, (q) => { q.box(0, 0, 1.5, 9.4, 0.4, C('#8B6B4C'), { topMat: 'gnd', top: C(G[i % 6]) }); }); }
  // fish pond with aerators, ducks' house, hen house
  lily(k, r, 0.05, '#D6C7A8', '#3E716C'); for (const [x, y] of [[42, 95], [46, 110]]) { k.obj(x, y); k.cyl(x, y, 1.5, 0.2, 0.2, 0.9, C('#EDF3F1'), { n: 14, cap: false }); } k.obj(57, 108); k.strip([[60, 108.4], [52.6, 107]], 1.8, 0.35, C(DECK), { h: 0.12, mat: 'm' }); hall(k, 64.6, 108, 4, 3.4, 74, { roof: '#A77B53', wall: WHITE, eave: 1.9, ridge: 2.9, doors: 1, over: 0.3 }); coop(k, 76.5, 101.6, 15, 6.6, 74, { roof: '#A9C08B', eave: 2.5, ridge: 4, net: '#D9D2C0', side: '#EFE8DA' });
  hall(k, 58.6, 74.4, 13, 9, 74, { roof: '#DCE1E2', wall: WHITE, eave: 3.8, ridge: 5.6, doors: 2, door: '#6D8B57', solar: 1 });
  // orchard in rows with vegetables between
  const dir = [0.19, 0.982], O = inset(OUTLINE, 6), way = [[73, 116], [80, 140], [87, 166], [92, 196]], free = (p, m) => inPoly(O, p[0], p[1]) && !inPoly(BELT, p[0], p[1]) && lineDist(p, way) > m;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 14; j++) {
    const at = (t, o) => [45 + (i + o) * 6.3 + dir[0] * t, 131 - (i + o) + dir[1] * t], p = at(j * 6.2, 0), a = at(j * 6.2 - 2.8, 0.5), b = at(j * 6.2 + 2.8, 0.5);
    if (free(p, 3.6)) k.tree(i % 4 === 3 ? 'flower' : 'round', p[0], p[1], r.r(0.95, 1.25)); if (free(a, 3.2) && free(b, 3.2)) { k.obj((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); k.strip([a, b], 2.5, 0.066, soil, { kind: 4 }); for (const e of [-0.62, 0.62]) k.strip([[a[0] + e * dir[1], a[1] - e * dir[0]], [b[0] + e * dir[1], b[1] - e * dir[0]]], 0.8, 0.07, C(G[(i + (j >> 2)) % 6]), { h: 0.3, mat: 'm' }); }
  }
  for (const p of scatter(r, [15, 88, 50, 220], 44, 3.6, (q) => inPoly(BELT, q[0], q[1]))) k.tree(r.pick(['broad', 'palm', 'round', 'tall']), p[0], p[1], r.r(0.75, 1.05)); for (const [t, x, y, s] of [['broad', 9.6, 27, 0.95], ['broad', 24.6, 2.4, 0.8], ['flower', 30, 15.6, 0.9], ['palm', 12.4, 40, 1], ['palm', 15, 48, 1.05], ['round', 38, 38, 1.1], ['broad', 41, 45, 0.9], ['broad', 55.6, 88, 1], ['round', 61, 90, 1.2], ['broad', 28, 88, 0.95], ['round', 37, 52.4, 1.1], ['flower', 60.4, 33, 0.9], ['broad', 59.6, 128, 0.9]]) k.tree(t, x, y, s);
  for (const [x, y] of along([[66, 76], [68, 96], [73, 116], [80, 140], [87, 166]], 16, 2.2, 4)) lamp(k, x, y);
}
