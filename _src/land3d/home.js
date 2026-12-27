/* The front page: all five plots at one scale, each a slab of land lying on the same round table (one square of the table = 100 m).
   The plots are drawn by the same code as on their own pages (state "now"), only moved, raised and with lighter trees. */
import { C } from './kit.js';
import * as SA from './salaya.js';
import * as F1 from './farm1.js';
import * as F3 from './farm3.js';
import * as KB from './kanchanaburi.js';
import * as PB from './phetchabun.js';
import { circle } from './pieces.js';

export const LIFT = 9;                                              // thickness of a slab, metres
const R = 566, PLOTS = { phetchabun: PB, farm3: F3, salaya: SA, kanchanaburi: KB, farm1: F1 }, KEYS = Object.keys(PLOTS);
/** where each plot's own (0, 0) lies on the table: a wide stage and a tall one are laid out differently */
const LAY = {
  wide: { phetchabun: [-343, -42], farm1: [-440, -306], farm3: [-262, -340], kanchanaburi: [58, -342], salaya: [222, -262] },
  tall: { phetchabun: [-343, 46], farm3: [-338, -238], kanchanaburi: [-14, -246], farm1: [172, -232], salaya: [-216, -444] },
};
export const at = (state, slug) => LAY[state][slug];
export const outlineAt = (state, slug) => { const [x, y] = LAY[state][slug]; return PLOTS[slug].OUTLINE.map((p) => [p[0] + x, p[1] + y]); };

/** a football pitch, 105 × 68 m, so that the eye has something it knows */
export const PITCH = { wide: [322, -345], tall: [186, -372] };

/* trees seen from this far need little: every type one step lighter, the dense plantation thinned and its trees a little fuller */
const lighter = (n = { v: 0 }) => (type, s) => {
  if (type.startsWith('xlo-')) { n.v = (n.v + 0.618034) % 1; return n.v < 0.62 ? [type, s * 1.2] : null; }
  if (type.endsWith('palm')) { n.v = (n.v + 0.618034) % 1; return n.v < 0.6 ? ['xlo-round', s * 2] : null; }
  if (type.endsWith('bush')) return ['xlo-round', s * 0.55];
  return ['xlo-' + type.replace(/^\w+-/, ''), s];
};
function slab(k, slug, x, y) {
  const P = PLOTS[slug], O = P.OUTLINE; k.move(x, y); k.obj(0, 0);
  k.prism(O, LIFT - 1.5, C('#C3A883')); k.prism(O, 1.45, C('#8D7253'), { y: LIFT - 1.5 }); k.move(x, y, LIFT, lighter()); P.now(k); k.move(0, 0);
}
function table(k) {
  k.obj(0, 0); k.patch(circle(0, 0, R + 0.6, 140), 0, C('#EFE8DA'), { kind: 0, mat: 'gnd' });
  const line = C('#D8CCB5'); for (let i = -5; i <= 5; i++) { const s = Math.sqrt((R - 7) ** 2 - (i * 100) ** 2), n = 14; for (let j = 0; j < n; j++) { const a = -s + 2 * s * j / n, b = -s + 2 * s * (j + 1) / n; k.strip([[i * 100, a], [i * 100, b]], 1.1, 0.12, line, { kind: 0 }); k.strip([[a, i * 100], [b, i * 100]], 1.1, 0.12, line, { kind: 0 }); } }
}
function pitch(k, x, y) {
  k.at(x, y, 0, (q) => { const g = C('#C6CFA9'), w = C('#FDFCF7'), L = (a, b, c, d) => q.patch([[a, b], [c, b], [c, d], [a, d]], 0.34, w, { kind: 0 }); q.obj(0, 0); q.patch([[-57, -38.5], [57, -38.5], [57, 38.5], [-57, 38.5]], 0.2, g, { kind: 0 }); for (let i = 0; i < 6; i++) q.patch([[-52.5 + i * 17.5, -34], [-43.75 + i * 17.5, -34], [-43.75 + i * 17.5, 34], [-52.5 + i * 17.5, 34]], 0.26, C('#BAC59A'), { kind: 0 });
    const t = 0.55; for (const e of [-1, 1]) { L(-52.5, e * 34 - t, 52.5, e * 34 + t); L(e * 52.5 - t, -34, e * 52.5 + t, 34); L(e * 36 - t, -20.15, e * 36 + t, 20.15); for (const f of [-1, 1]) L(Math.min(e * 36, e * 52.5), f * 20.15 - t, Math.max(e * 36, e * 52.5), f * 20.15 + t); } L(-t, -34, t, 34); const c = circle(0, 0, 9.15, 28); q.strip([...c, c[0]], 1.1, 0.34, w, { kind: 0 }); });
}
/** one step per plot, so that a phone never stops for long */
const parts = (state) => [(k) => pitch(k, ...PITCH[state]), ...KEYS.map((slug) => (k) => slab(k, slug, ...LAY[state][slug]))];

export const HOME = {
  table: true, PLOT: { center: [0, 0], R, lat: 14, lon: 100, gate: [0, 0], dir: [1, 0] }, outline: outlineAt('wide', 'phetchabun'), context: table, traffic: [], keys: ['wide', 'tall'],
  states: [(k) => parts('wide').forEach((f) => f(k)), (k) => parts('tall').forEach((f) => f(k))], parts, slugs: KEYS, at, outlineAt, spot: (st) => PITCH[st], lift: LIFT,
  aoRect: [-R - 2, -R - 2, 2 * R + 4], aoFile: (k) => `home-ao-${k}.webp`,
  views: [{ wide: { th: 0.16, ph: 0.8 }, tall: { th: 0.1, ph: 0.62 } }, { wide: { th: 0.16, ph: 0.8 }, tall: { th: 0.1, ph: 0.62 } }],
  /** how each plot is looked at when it is chosen: from its own road */
  look: { phetchabun: [-0.2, 0.74], farm3: [-0.5, 0.8], salaya: [1.62, 0.84], kanchanaburi: [0.6, 0.84], farm1: [0.4, 0.84] },
};
