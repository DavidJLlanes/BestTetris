import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

const SCALE = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];

/** Serpiente estelar: cada astro suena más agudo cuanto más larga es; crecer, cortarse y chocar. */
export const SNAKE_SFX = {
  sAstro: (bus, t, { len = 4, pan = 0 }) => {
    const n = SCALE[Math.min(SCALE.length - 1, Math.floor(len / 4))];
    [0, 7, 12].forEach((iv, i) => tone(bus, { freq: mtof(n + iv), type: 'triangle', t: t + i * 0.045, dur: 0.16, vol: 0.06, r: 0.1, pan }));
  },
  sGrow: (bus, t) => tone(bus, { freq: 260, glideTo: 780, type: 'sine', t, dur: 0.32, vol: 0.08, a: 0.04 }),
  sCut: (bus, t, { pan = 0 }) => { tone(bus, { freq: 700, glideTo: 240, type: 'square', t, dur: 0.16, vol: 0.04, cutoff: 1800, pan }); noise(bus, { t, dur: 0.1, vol: 0.05, type: 'bandpass', freq: 2400, pan }); },
  sCrash: (bus, t) => { tone(bus, { freq: 440, glideTo: 60, type: 'sawtooth', t, dur: 0.6, vol: 0.06, cutoff: 1200 }); noise(bus, { t, dur: 0.4, vol: 0.07, type: 'lowpass', freq: 800 }); },
  sSpawn: (bus, t) => [79, 84, 88].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'sine', t: t + i * 0.06, dur: 0.14, vol: 0.05 })),
};
