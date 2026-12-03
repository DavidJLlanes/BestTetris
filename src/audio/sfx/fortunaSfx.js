import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Escala de la cascada de Fortuna (pentatónica menor de la): cada paso sube una nota. */
const SCALE = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86, 88, 91, 93, 96];
const at = (i) => SCALE[Math.max(0, Math.min(SCALE.length - 1, i))];

/** Sonidos de Fortuna: la cascada que cuenta al ritmo, monedas, cristal roto y los remates. */
export const FORTUNA_SFX = {
  // Paso de la cascada: pulsación con su octava; i = altura (sube con el multiplicador)
  fNote: (bus, t, { i = 0 }) => {
    const f = mtof(at(i));
    tone(bus, { freq: f, type: 'triangle', t, dur: 0.22, vol: 0.09, r: 0.18 });
    tone(bus, { freq: f * 2, type: 'sine', t, dur: 0.14, vol: 0.035, r: 0.12 });
  },
  // Un talismán que se activa: campanilla con un brillo por encima
  fTal: (bus, t, { i = 0 }) => {
    const f = mtof(at(i) + 12);
    tone(bus, { freq: f, type: 'sine', t, dur: 0.5, vol: 0.07, r: 0.42 });
    tone(bus, { freq: f * 2.76, type: 'sine', t, dur: 0.25, vol: 0.02, r: 0.2 });
    tone(bus, { freq: f / 2, type: 'triangle', t, dur: 0.18, vol: 0.05, r: 0.15 });
  },
  // El total: acorde que se abre
  fTotal: (bus, t, { i = 6 }) => {
    [0, 4, 7, 12].forEach((s, k) => tone(bus, { freq: mtof(at(i) + s), type: k ? 'triangle' : 'sawtooth', t: t + k * 0.035, dur: 0.9, vol: k ? 0.05 : 0.035, r: 0.7, cutoff: k ? 0 : 2400 }));
    noise(bus, { t, dur: 0.35, vol: 0.04, type: 'highpass', freq: 7000 });
  },
  fCoin: (bus, t) => { tone(bus, { freq: 1568, type: 'square', t, dur: 0.07, vol: 0.03, cutoff: 5000 }); tone(bus, { freq: 2093, type: 'square', t: t + 0.06, dur: 0.18, vol: 0.03, cutoff: 5000 }); },
  fBreak: (bus, t) => {
    noise(bus, { t, dur: 0.25, vol: 0.12, type: 'highpass', freq: 4000 });
    [2637, 3520, 4186].forEach((f, k) => tone(bus, { freq: f, type: 'sine', t: t + k * 0.03, dur: 0.3, vol: 0.03 }));
  },
  // Remates del final de ronda
  fWin: (bus, t) => [69, 72, 76, 81, 84].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + k * 0.07, dur: 0.7 - k * 0.05, vol: 0.07, r: 0.5 })),
  fLose: (bus, t) => {
    [64, 60, 57, 52].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sawtooth', t: t + k * 0.16, dur: 0.4, vol: 0.05, cutoff: 900 }));
    tone(bus, { freq: 110, glideTo: 40, type: 'sine', t: t + 0.6, dur: 0.8, vol: 0.12 });
  },
  fBoss: (bus, t) => { [45, 45, 52].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'square', t: t + k * 0.18, dur: 0.16, vol: 0.06, cutoff: 1100 })); noise(bus, { t: t + 0.36, dur: 0.5, vol: 0.06, type: 'lowpass', freq: 800 }); },
};
