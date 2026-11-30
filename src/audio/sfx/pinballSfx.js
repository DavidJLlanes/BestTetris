import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

const BELL = [72, 76, 79, 84, 88, 91];

/** Pinball: campanita de parachoques (más aguda con el multiplicador), golpe de flipper, subida de multiplicador y bola perdida. */
export const PINBALL_SFX = {
  pBump: (bus, t, { mult = 1, pan = 0, i = 0 }) => tone(bus, { freq: mtof(BELL[(i + mult) % BELL.length] + Math.min(mult - 1, 4)), type: 'sine', t, dur: 0.12, vol: 0.05, r: 0.1, pan }),
  pFlip: (bus, t, { pan = 0 }) => { tone(bus, { freq: 140, glideTo: 260, type: 'triangle', t, dur: 0.05, vol: 0.08, pan }); noise(bus, { t, dur: 0.03, vol: 0.04, type: 'bandpass', freq: 2500, pan }); },
  pKick: (bus, t, { pan = 0 }) => tone(bus, { freq: 420, glideTo: 880, type: 'square', t, dur: 0.08, vol: 0.04, cutoff: 3000, pan }),
  pMult: (bus, t, { mult = 2 }) => [0, 4, 7, 12].forEach((iv, i) => tone(bus, { freq: mtof(72 + mult * 2 + iv), type: 'square', t: t + i * 0.06, dur: 0.14, vol: 0.05, cutoff: 3500 })),
  pDown: (bus, t) => tone(bus, { freq: 660, glideTo: 440, type: 'triangle', t, dur: 0.12, vol: 0.04 }),
  pDrain: (bus, t) => { [67, 63, 60, 55].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'square', t: t + i * 0.1, dur: 0.16, vol: 0.05, cutoff: 1500 })); noise(bus, { t, dur: 0.4, vol: 0.05, type: 'lowpass', freq: 600 }); },
  pLaunch: (bus, t) => tone(bus, { freq: 300, glideTo: 1200, type: 'triangle', t, dur: 0.18, vol: 0.06 }),
};
