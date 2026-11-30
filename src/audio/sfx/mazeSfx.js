import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Laberinto: pasos suaves, fantasmas que llegan, se disuelven o golpean, y la fanfarria de la salida. */
export const MAZE_SFX = {
  mStep: (bus, t, { n = 0, pan = 0 }) => tone(bus, { freq: n % 2 ? 196 : 220, type: 'sine', t, dur: 0.05, vol: 0.035, pan }),
  mGhost: (bus, t, { pan = 0 }) => tone(bus, { freq: 180, glideTo: 520, type: 'sine', t, dur: 0.5, vol: 0.05, a: 0.2, r: 0.25, detune: 14, pan }),
  mBurst: (bus, t, { n = 1 }) => { [0, 5, 9].forEach((iv, i) => tone(bus, { freq: mtof(81 + iv + Math.min(n, 4)), type: 'sine', t: t + i * 0.03, dur: 0.2, vol: 0.05 })); noise(bus, { t, dur: 0.18, vol: 0.05, type: 'highpass', freq: 5000 }); },
  mHit: (bus, t) => { tone(bus, { freq: 330, glideTo: 110, type: 'square', t, dur: 0.35, vol: 0.06, cutoff: 1500 }); noise(bus, { t, dur: 0.2, vol: 0.06, type: 'lowpass', freq: 900 }); },
  mGate: (bus, t) => [67, 71, 74, 79, 83].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + i * 0.07, dur: 0.28, vol: 0.07, r: 0.18 })),
  mFall: (bus, t) => tone(bus, { freq: 600, glideTo: 200, type: 'sine', t, dur: 0.22, vol: 0.04 }),
};
