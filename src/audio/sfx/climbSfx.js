import { tone } from '../voices/tone.js';
import { mtof } from '../voices/mtof.js';

/** Plataformas: muelle al saltar, golpecito al caer, chispas de la estrella y aviso cuando se apaga. */
export const CLIMB_SFX = {
  cJump: (bus, t, { pan = 0 }) => tone(bus, { freq: 300, glideTo: 760, type: 'triangle', t, dur: 0.14, vol: 0.07, pan }),
  cLand: (bus, t, { pan = 0 }) => tone(bus, { freq: 150, glideTo: 90, type: 'sine', t, dur: 0.08, vol: 0.09, pan }),
  cStar: (bus, t) => [76, 79, 83, 88, 91].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'sine', t: t + i * 0.05, dur: 0.3, vol: 0.06, r: 0.22 })),
  cTick: (bus, t) => tone(bus, { freq: 1320, type: 'sine', t, dur: 0.03, vol: 0.03 }),
  cFade: (bus, t) => [72, 68, 65, 60].forEach((m, i) => tone(bus, { freq: mtof(m), type: 'triangle', t: t + i * 0.09, dur: 0.2, vol: 0.06 })),
};
