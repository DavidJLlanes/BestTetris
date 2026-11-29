import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/**
 * Capas que entran al subir de nivel (intensidad 0.2 en el 1 … 1 en el 8):
 * nivel 3: sub-bajo profundo · nivel 4: palmas · nivel 6: contramelodía en eco · nivel 8: bombo doble.
 */
export const LEVEL_LAYERS = [
  ({ bus, t, inBar, chord, sixteenth, intensity }) => {
    if (intensity >= 0.43 && inBar % 8 === 0) tone(bus, { freq: mtof(chord[0] - 24), type: 'sine', t, dur: sixteenth * 7, vol: 0.09, a: 0.02, r: 0.2 });
  },
  ({ bus, t, inBar, intensity }) => {
    if (intensity >= 0.55 && (inBar === 4 || inBar === 12)) for (const d of [0, 0.012, 0.024]) noise(bus, { t: t + d, dur: 0.05, vol: 0.05, type: 'bandpass', freq: 1300, q: 1.4, pan: -0.15 });
  },
  ({ bus, t, inBar, chord, sixteenth, intensity }) => {
    if (intensity >= 0.79 && inBar % 4 === 2) tone(bus, { freq: mtof(chord[(inBar / 4 | 0) % 3] + 19), type: 'triangle', t, dur: sixteenth * 1.5, vol: 0.022, r: 0.15, pan: 0.45 });
  },
  ({ bus, t, inBar, intensity }) => {
    if (intensity >= 0.99 && (inBar === 6 || inBar === 14)) tone(bus, { freq: 120, glideTo: 40, type: 'sine', t, dur: 0.14, vol: 0.22, r: 0.08 });
  },
];
