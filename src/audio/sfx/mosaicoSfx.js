import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Escala de Mosaico (mayor pentatónica en re): cada combo sube un peldaño. */
const SCALE = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88, 90, 93];
const at = (i) => SCALE[Math.max(0, Math.min(SCALE.length - 1, i))];

/** Sonidos de Mosaico: coger, posar, limpiar (sube con el combo), devolver, tablero limpio y final. */
export const MOSAICO_SFX = {
  mPick: (bus, t) => { tone(bus, { freq: 880, glideTo: 1320, type: 'sine', t, dur: 0.07, vol: 0.035 }); },
  mPlace: (bus, t, { cells = 4 }) => {
    tone(bus, { freq: 150 - cells * 6, glideTo: 70, type: 'sine', t, dur: 0.12, vol: 0.16 });
    noise(bus, { t, dur: 0.05, vol: 0.05, type: 'bandpass', freq: 1800 });
    tone(bus, { freq: 1100, type: 'triangle', t, dur: 0.05, vol: 0.02 });
  },
  mBack: (bus, t) => { tone(bus, { freq: 520, glideTo: 300, type: 'triangle', t, dur: 0.12, vol: 0.04 }); },
  mClear: (bus, t, { n = 1, combo = 1 }) => {
    const base = Math.min(combo - 1, 8);
    for (let k = 0; k < Math.min(n + 1, 5); k++) {
      const f = mtof(at(base + k * 2));
      tone(bus, { freq: f, type: 'triangle', t: t + k * 0.05, dur: 0.38, vol: 0.075, r: 0.3 });
      tone(bus, { freq: f * 2, type: 'sine', t: t + k * 0.05, dur: 0.22, vol: 0.03, r: 0.18 });
    }
    noise(bus, { t, dur: 0.3 + n * 0.05, vol: 0.05 + n * 0.012, type: 'highpass', freq: 5000 });
    tone(bus, { freq: 90, glideTo: 45, type: 'sine', t, dur: 0.22, vol: 0.1 + n * 0.02 });
  },
  mPerfect: (bus, t) => {
    [74, 78, 81, 86, 90, 93].forEach((m, k) => tone(bus, { freq: mtof(m), type: k % 2 ? 'sine' : 'triangle', t: t + k * 0.06, dur: 1.1 - k * 0.08, vol: 0.06, r: 0.8 }));
    noise(bus, { t, dur: 0.8, vol: 0.05, type: 'highpass', freq: 7000 });
  },
  mWin: (bus, t) => {
    [62, 66, 69, 74, 78, 81, 86].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + k * 0.07, dur: 0.9 - k * 0.06, vol: 0.07, r: 0.6 }));
    [74, 78, 81].forEach((m) => tone(bus, { freq: mtof(m), type: 'sine', t: t + 0.55, dur: 1.4, vol: 0.05, r: 1.1 }));
    noise(bus, { t: t + 0.5, dur: 0.9, vol: 0.05, type: 'highpass', freq: 6000 });
  },
  mStar: (bus, t, { i = 0 }) => { const f = mtof(at(5 + i * 2)); tone(bus, { freq: f, type: 'triangle', t, dur: 0.5, vol: 0.08, r: 0.4 }); tone(bus, { freq: f * 2, type: 'sine', t, dur: 0.3, vol: 0.04, r: 0.25 }); },
  mGem: (bus, t) => { [88, 93, 100].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'sine', t: t + k * 0.05, dur: 0.3, vol: 0.05, r: 0.25 })); },
  mIce: (bus, t) => { noise(bus, { t, dur: 0.18, vol: 0.1, type: 'highpass', freq: 3500 }); tone(bus, { freq: 2400, glideTo: 1600, type: 'sine', t, dur: 0.12, vol: 0.03 }); },
  mUnlock: (bus, t) => { tone(bus, { freq: 1320, type: 'square', t, dur: 0.05, vol: 0.025, cutoff: 4000 }); tone(bus, { freq: 1760, type: 'triangle', t: t + 0.06, dur: 0.25, vol: 0.05, r: 0.2 }); noise(bus, { t, dur: 0.06, vol: 0.06, type: 'bandpass', freq: 2500 }); },
  mBoom: (bus, t) => { noise(bus, { t, dur: 0.9, vol: 0.25, type: 'lowpass', freq: 600 }); tone(bus, { freq: 80, glideTo: 30, type: 'sine', t, dur: 0.8, vol: 0.3 }); },
  mOver: (bus, t) => {
    [69, 66, 62, 57].forEach((m, k) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + k * 0.14, dur: 0.45, vol: 0.06, r: 0.35 }));
    tone(bus, { freq: 98, glideTo: 49, type: 'sine', t: t + 0.5, dur: 0.9, vol: 0.12 });
  },
};
