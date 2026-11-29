import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

const PENTA = [72, 74, 76, 79, 81, 84, 86, 88, 91];

/** Sonidos de los modos Arcade: chips de recreativa, suaves, que no tapan la música. */
export const ARCADE_SFX = {
  // Rompemuros: cada bloque roto sube por la escala; la pala suena grave y redonda
  aBrick: (bus, t, { i = 0, pan = 0 }) => tone(bus, { freq: mtof(PENTA[i % PENTA.length]), type: 'square', t, dur: 0.07, vol: 0.045, cutoff: 3200, pan }),
  aPaddle: (bus, t, { pan = 0 }) => tone(bus, { freq: 330, glideTo: 520, type: 'triangle', t, dur: 0.09, vol: 0.1, pan }),
  aWall: (bus, t, { pan = 0 }) => tone(bus, { freq: 880, type: 'sine', t, dur: 0.025, vol: 0.025, pan }),
  aLost: (bus, t) => { tone(bus, { freq: 520, glideTo: 90, type: 'square', t, dur: 0.45, vol: 0.06, cutoff: 1400 }); noise(bus, { t: t + 0.1, dur: 0.3, vol: 0.06, type: 'lowpass', freq: 600 }); },
  aLaunch: (bus, t) => [76, 83].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + i * 0.06, dur: 0.12, vol: 0.06 })),
  // Invasión
  aShot: (bus, t, { pan = 0 }) => tone(bus, { freq: 1500, glideTo: 2600, type: 'square', t, dur: 0.06, vol: 0.03, cutoff: 5000, pan }),
  aDrone: (bus, t, { pan = 0, kind = 0 }) => { tone(bus, { freq: 220 + kind * 70, glideTo: 70, type: 'sawtooth', t, dur: 0.18, vol: 0.06, cutoff: 1800, pan }); noise(bus, { t, dur: 0.14, vol: 0.06, type: 'bandpass', freq: 1800, pan }); },
  aStep: (bus, t, { n = 0 }) => tone(bus, { freq: [98, 87, 82, 73][n % 4], type: 'square', t, dur: 0.07, vol: 0.04, cutoff: 700 }),
  aBombDrop: (bus, t, { pan = 0 }) => tone(bus, { freq: 900, glideTo: 500, type: 'sine', t, dur: 0.12, vol: 0.025, pan }),
  aShield: (bus, t, { pan = 0 }) => [88, 95].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'sine', t: t + i * 0.04, dur: 0.1, vol: 0.06, pan })),
  aSweep: (bus, t) => { tone(bus, { freq: 300, glideTo: 1800, type: 'sawtooth', t, dur: 0.35, vol: 0.06, cutoff: 3000 }); noise(bus, { t, dur: 0.35, vol: 0.06, type: 'highpass', freq: 3000 }); },
  aWave: (bus, t) => [64, 67, 71, 76].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'square', t: t + i * 0.08, dur: 0.16, vol: 0.05, cutoff: 2600 })),
  // Gemas a juego: el brillo sube y la cadena va subiendo de tono
  aGlow: (bus, t, { chain = 1 }) => tone(bus, { freq: mtof(76 + chain * 3), type: 'sine', t, dur: 0.3, vol: 0.06, a: 0.1, r: 0.15 }),
  aPop: (bus, t, { chain = 1 }) => {
    [0, 4, 7, 12].forEach((iv, i) => tone(bus, { freq: mtof(72 + (chain - 1) * 3 + iv), type: 'triangle', t: t + i * 0.035, dur: 0.3, vol: 0.08, r: 0.2 }));
    noise(bus, { t, dur: 0.2, vol: 0.07, type: 'highpass', freq: 4000 });
  },
  aLand: (bus, t) => tone(bus, { freq: 160, glideTo: 90, type: 'sine', t, dur: 0.1, vol: 0.12 }),
};
