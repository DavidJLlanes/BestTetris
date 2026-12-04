import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Sonidos de Mosaico (2): potenciadores, giros, monedas y aviso de que no queda sitio. */
export const MOSAICO_SFX2 = {
  mRotate: (bus, t) => { tone(bus, { freq: 600, glideTo: 900, type: 'triangle', t, dur: 0.09, vol: 0.05 }); noise(bus, { t, dur: 0.06, vol: 0.03, type: 'bandpass', freq: 3000 }); },
  mBoost: (bus, t) => {
    [74, 81, 86].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + k * 0.045, dur: 0.3, vol: 0.06, r: 0.25 }));
    noise(bus, { t, dur: 0.35, vol: 0.05, type: 'highpass', freq: 4000 });
  },
  mCoin: (bus, t) => { tone(bus, { freq: 1568, type: 'square', t, dur: 0.06, vol: 0.025, cutoff: 5000 }); tone(bus, { freq: 2093, type: 'triangle', t: t + 0.07, dur: 0.28, vol: 0.05, r: 0.22 }); },
  mStuck: (bus, t) => { [66, 62].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + k * 0.12, dur: 0.3, vol: 0.06, r: 0.2 })); },
};
