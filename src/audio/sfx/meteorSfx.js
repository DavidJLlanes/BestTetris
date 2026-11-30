import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Lluvia de meteoritos: silbido al entrar, rayo del cañón, estallido de roca, ráfaga y choque grave. */
export const METEOR_SFX = {
  mWhistle: (bus, t, { pan = 0 }) => tone(bus, { freq: 1800, glideTo: 700, type: 'sine', t, dur: 0.5, vol: 0.02, pan }),
  mShot: (bus, t, { pan = 0 }) => { tone(bus, { freq: 2200, glideTo: 900, type: 'square', t, dur: 0.07, vol: 0.03, cutoff: 5000, pan }); noise(bus, { t, dur: 0.05, vol: 0.03, type: 'highpass', freq: 5000, pan }); },
  mBreak: (bus, t, { pan = 0, i = 0 }) => { tone(bus, { freq: mtof(67 + (i % 6) * 2), type: 'triangle', t, dur: 0.12, vol: 0.06, pan }); noise(bus, { t, dur: 0.18, vol: 0.08, type: 'bandpass', freq: 1400, pan }); },
  mSalvo: (bus, t) => [79, 83, 86, 91].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'square', t: t + i * 0.04, dur: 0.1, vol: 0.04, cutoff: 4000 })),
  mImpact: (bus, t, { pan = 0 }) => { tone(bus, { freq: 110, glideTo: 35, type: 'sine', t, dur: 0.5, vol: 0.3, pan }); noise(bus, { t, dur: 0.45, vol: 0.14, type: 'lowpass', freq: 900, pan }); },
};
