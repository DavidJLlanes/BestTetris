import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Sonidos de Mosaico (3): local encendido, cromo, entrada del jefe, objetivo cumplido, giro ganado y bomba a punto. */
export const MOSAICO_SFX3 = {
  // un neón que parpadea y se queda encendido: zumbido, chispazo y acorde que se abre
  mLight: (bus, t) => {
    [0, 0.07, 0.16].forEach((d) => noise(bus, { t: t + d, dur: 0.04, vol: 0.05, type: 'bandpass', freq: 2400 }));
    tone(bus, { freq: 110, type: 'sawtooth', t, dur: 0.5, vol: 0.03, cutoff: 600 });
    [62, 69, 74, 78, 81].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + 0.22 + k * 0.05, dur: 0.9 - k * 0.08, vol: 0.05, r: 0.6, pan: (k - 2) * 0.2 }));
  },
  // cromo nuevo: papel que se da la vuelta y un brillo
  mCard: (bus, t) => {
    noise(bus, { t, dur: 0.09, vol: 0.06, type: 'bandpass', freq: 1400 });
    noise(bus, { t: t + 0.08, dur: 0.07, vol: 0.05, type: 'bandpass', freq: 2200 });
    [86, 90, 93].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sine', t: t + 0.14 + k * 0.06, dur: 0.45, vol: 0.04, r: 0.35 }));
  },
  // nivel jefe: golpe grave y subida que avisa de que este va en serio
  mBossIn: (bus, t) => {
    tone(bus, { freq: 70, glideTo: 40, type: 'sine', t, dur: 0.6, vol: 0.2 });
    noise(bus, { t, dur: 0.5, vol: 0.06, type: 'lowpass', freq: 600 });
    tone(bus, { freq: mtof(50), glideTo: mtof(62), type: 'sawtooth', t: t + 0.1, dur: 0.7, vol: 0.035, cutoff: 1400 });
    [62, 65, 69].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'square', t: t + 0.55 + k * 0.09, dur: 0.22, vol: 0.025, cutoff: 2500 }));
  },
  // un objetivo del nivel cumplido (quedan otros)
  mGoal: (bus, t) => { [81, 86].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + 0.12 + k * 0.08, dur: 0.35, vol: 0.05, r: 0.28 })); },
  // la partida libre regala un giro
  mSpin: (bus, t) => { tone(bus, { freq: 700, glideTo: 1400, type: 'sine', t: t + 0.1, dur: 0.18, vol: 0.04 }); tone(bus, { freq: 1760, type: 'triangle', t: t + 0.26, dur: 0.2, vol: 0.03, r: 0.15 }); },
  // a una bomba le queda una pieza: tictac doble
  mTick: (bus, t) => {
    [0.15, 0.32].forEach((d) => { tone(bus, { freq: 1900, type: 'square', t: t + d, dur: 0.03, vol: 0.03, cutoff: 4000 }); noise(bus, { t: t + d, dur: 0.02, vol: 0.04, type: 'highpass', freq: 6000 }); });
  },
};
