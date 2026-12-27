/* one entry per plot that has a model */
import { OUTLINE, PLOT, car, context, family, farm, holiday, now } from './salaya.js';
export const SITES = {
  salaya: {
    PLOT, outline: OUTLINE, frontEdge: 6, context, car, keys: ['now', 'family', 'farm', 'holiday'], states: [now, family, farm, holiday],
    aoRect: [-172, -172, 344], aoFile: (k) => `salaya-ao-${k}.webp`, splat: 'salaya-soil.webp', splatRect: [-8 - 117, -(146 - 70), 254, 154],
    views: [
      { wide: { th: 2.12, ph: 0.92 }, tall: { th: 1.66, ph: 0.8 } }, { wide: { th: 1.98, ph: 0.92 }, tall: { th: 1.6, ph: 0.8 } },
      { wide: { th: 2.02, ph: 0.9 }, tall: { th: 1.62, ph: 0.78 } }, { wide: { th: 2.2, ph: 0.92 }, tall: { th: 1.72, ph: 0.8 } },
    ],
  },
};
