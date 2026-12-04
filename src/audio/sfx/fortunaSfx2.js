import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Sonidos de Fortuna de las fases 9 a 12: fusiones, encrucijadas, apuestas, contratos y maestría. */
export const FORTUNA_SFX2 = {
  // Fusión: dos notas que se acercan desde lados opuestos y se funden en un acorde brillante
  fFuse: (bus, t) => {
    tone(bus, { freq: mtof(64), glideTo: mtof(69), type: 'triangle', t, dur: 0.35, vol: 0.06, pan: -0.6 });
    tone(bus, { freq: mtof(76), glideTo: mtof(69), type: 'triangle', t, dur: 0.35, vol: 0.06, pan: 0.6 });
    [69, 76, 81, 88].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sine', t: t + 0.34 + k * 0.03, dur: 1.1, vol: 0.06, r: 0.9 }));
    noise(bus, { t: t + 0.32, dur: 0.4, vol: 0.05, type: 'highpass', freq: 6000 });
  },
  // Encrucijada: campana grave y una quinta en suspenso
  fEvent: (bus, t) => {
    tone(bus, { freq: mtof(45), type: 'sine', t, dur: 1.6, vol: 0.12, r: 1.4 });
    tone(bus, { freq: mtof(45) * 2.76, type: 'sine', t, dur: 0.9, vol: 0.025, r: 0.8 });
    [57, 64, 71].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + 0.25 + k * 0.12, dur: 0.9, vol: 0.04, r: 0.7 }));
  },
  // Apuesta: moneda que gira; won = sube y brilla, si no cae
  fGamble: (bus, t, { won = true }) => {
    for (let k = 0; k < 6; k++) tone(bus, { freq: 1800 + k * 120, type: 'square', t: t + k * 0.06, dur: 0.04, vol: 0.02, cutoff: 5000 });
    if (won) [76, 81, 88].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sine', t: t + 0.4 + k * 0.06, dur: 0.5, vol: 0.07, r: 0.4 }));
    else tone(bus, { freq: 220, glideTo: 70, type: 'sawtooth', t: t + 0.4, dur: 0.5, vol: 0.05, cutoff: 900 });
  },
  // Contrato cumplido: golpe de sello y un timbre
  fContract: (bus, t) => {
    tone(bus, { freq: 140, glideTo: 60, type: 'sine', t, dur: 0.18, vol: 0.16 });
    noise(bus, { t, dur: 0.08, vol: 0.07, type: 'lowpass', freq: 1500 });
    [84, 91].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sine', t: t + 0.1 + k * 0.08, dur: 0.45, vol: 0.06, r: 0.35 }));
  },
  // Estrella de maestría: destello que sube
  fStar: (bus, t) => [81, 85, 88, 93, 97].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sine', t: t + k * 0.05, dur: 0.4, vol: 0.05, r: 0.3, pan: -0.5 + k * 0.25 })),
};
