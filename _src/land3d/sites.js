/* one entry per plot that has a model */
import { car } from './pieces.js';
import { OUTLINE, PLOT, context, family, farm, holiday, now } from './salaya.js';
import * as F1 from './farm1.js';
import * as F3 from './farm3.js';
import * as KB from './kanchanaburi.js';
import * as PB from './phetchabun.js';
import { HOME } from './home.js';

export const SITES = {
  salaya: {
    PLOT, outline: OUTLINE, frontEdge: 6, context, car, traffic: [{ path: PLOT.hwy, off: [3.1, 6.8, -3.1, -6.8], n: 10, v: [15, 21] }, { path: PLOT.front, off: [2, -2], n: 3, v: [8, 11] }], keys: ['now', 'family', 'farm', 'holiday'], states: [now, family, farm, holiday],
    aoRect: [-172, -172, 344], aoFile: (k) => `salaya-ao-${k}.webp`, splat: 'salaya-soil.webp', splatRect: [-8 - 117, -(146 - 70), 254, 154],
    views: [
      { wide: { th: 2.12, ph: 0.92 }, tall: { th: 1.66, ph: 0.8 } }, { wide: { th: 1.98, ph: 0.92 }, tall: { th: 1.6, ph: 0.8 } },
      { wide: { th: 2.02, ph: 0.9 }, tall: { th: 1.62, ph: 0.78 } }, { wide: { th: 2.2, ph: 0.92 }, tall: { th: 1.72, ph: 0.8 } },
    ],
  },
  farm1: {
    PLOT: F1.PLOT, outline: F1.OUTLINE, frontEdge: 5, wallTop: 2, context: F1.context, car, traffic: [{ path: F1.ROAD, off: [2.1, -2.1], n: 6, v: [11, 15] }], keys: ['now', 'renewed', 'town'], states: [F1.now, F1.renewed, F1.town],
    aoRect: [-144, -144, 288], aoFile: (k) => `farm1-ao-${k}.webp`,
    views: [{ wide: { th: 0.52, ph: 0.9 }, tall: { th: 0.34, ph: 0.78 } }, { wide: { th: 0.5, ph: 0.9 }, tall: { th: 0.34, ph: 0.78 } }, { wide: { th: 0.34, ph: 0.92 }, tall: { th: 0.3, ph: 0.8 } }],
  },
  farm3: {
    PLOT: F3.PLOT, outline: F3.OUTLINE, frontEdge: 2, wallTop: 2, context: F3.context, car, traffic: [{ path: F3.ROAD, off: [1.6, -1.6], n: 4, v: [9, 13] }], keys: ['now', 'renewed', 'complete'], states: [F3.now, F3.renewed, F3.complete],
    aoRect: [-210, -210, 420], aoFile: (k) => `farm3-ao-${k}.webp`,
    views: [{ wide: { th: -0.62, ph: 0.9 }, tall: { th: -0.36, ph: 0.72 } }, { wide: { th: -0.55, ph: 0.9 }, tall: { th: -0.36, ph: 0.72 } }, { wide: { th: -0.8, ph: 0.9 }, tall: { th: -0.42, ph: 0.72 } }],
  },
  kanchanaburi: {
    PLOT: KB.PLOT, outline: KB.OUTLINE, frontEdge: 1, wallTop: 1.7, context: KB.context, car, traffic: [{ path: KB.ROAD, off: [1.4, -1.4], n: 3, v: [7, 10] }], keys: ['now', 'lodge', 'retreat', 'mixed'], states: [KB.now, KB.lodge, KB.retreat, KB.mixed],
    aoRect: [-158, -158, 316], aoFile: (k) => `kanchanaburi-ao-${k}.webp`,
    views: [{ wide: { th: 0.95, ph: 0.88 }, tall: { th: 0.32, ph: 0.76 } }, { wide: { th: 0.95, ph: 0.88 }, tall: { th: 0.32, ph: 0.76 } }, { wide: { th: 0.9, ph: 0.88 }, tall: { th: 0.3, ph: 0.76 } }, { wide: { th: 1.0, ph: 0.86 }, tall: { th: 0.32, ph: 0.74 } }],
  },
  phetchabun: {
    PLOT: PB.PLOT, outline: PB.OUTLINE, frontEdge: 10, wallTop: 2, context: PB.context, car, traffic: [{ path: PB.ROAD, off: [4.6, -4.6, 8.4, -8.4], n: 12, v: [17, 23] }], keys: ['now', 'orchard', 'farmstay', 'hub'], states: [PB.now, PB.orchard, PB.farmstay, PB.hub],
    aoRect: [-432, -432, 864], aoFile: (k) => `phetchabun-ao-${k}.webp`,
    views: [{ wide: { th: -0.5, ph: 0.86 }, tall: { th: -1.36, ph: 0.74 } }, { wide: { th: -0.5, ph: 0.86 }, tall: { th: -1.36, ph: 0.74 } }, { wide: { th: -0.7, ph: 0.86 }, tall: { th: -1.36, ph: 0.74 } }, { wide: { th: -0.7, ph: 0.86 }, tall: { th: -1.36, ph: 0.74 } }],
  },
  home: HOME,
};
