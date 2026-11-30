import { tone } from '../voices/tone.js';
import { noise } from '../voices/noise.js';
import { mtof } from '../voices/mtof.js';

/** Ranita: «boing» al saltar, chapoteo suave al caer, la orilla alcanzada, hojas que se deshacen y que se petrifican. */
export const FROG_SFX = {
  fHop: (bus, t, { pan = 0 }) => tone(bus, { freq: 240, glideTo: 620, type: 'sine', t, dur: 0.13, vol: 0.08, pan }),
  fLand: (bus, t, { pan = 0 }) => { tone(bus, { freq: 190, glideTo: 120, type: 'sine', t, dur: 0.07, vol: 0.07, pan }); noise(bus, { t, dur: 0.06, vol: 0.02, type: 'bandpass', freq: 1200, pan }); },
  fCross: (bus, t) => [72, 76, 79, 84, 88, 91].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + i * 0.06, dur: 0.3, vol: 0.06, r: 0.25 })),
  fPop: (bus, t, { i = 0 }) => tone(bus, { freq: mtof(81 + (i % 5) * 2), glideTo: mtof(88 + (i % 5) * 2), type: 'sine', t: t + i * 0.03, dur: 0.08, vol: 0.045 }),
  fStone: (bus, t, { pan = 0 }) => { tone(bus, { freq: 130, glideTo: 70, type: 'triangle', t, dur: 0.2, vol: 0.1, pan }); noise(bus, { t, dur: 0.15, vol: 0.06, type: 'lowpass', freq: 700, pan }); },
};
