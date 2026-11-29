import { audio } from '../context.js';
import { tone } from '../voices/tone.js';
import { mtof } from '../voices/mtof.js';
import { menuKey } from './menuKey.js';

const LADDER = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; // pentatónica: nada desafina con el colchón
const ROOT = 62;

/** Campanita al mover el foco por el menú: su altura sigue a la posición (0..1) del elemento. */
export function menuNote(pos = 0.5, soft = false) {
  if (!audio.ctx || audio.muted) return;
  audio.lastUi = performance.now();
  const i = Math.max(0, Math.min(LADDER.length - 1, Math.round(pos * (LADDER.length - 1))));
  const n = ROOT + menuKey.transpose + LADDER[i], t = audio.ctx.currentTime + 0.005;
  tone(audio.sfx, { freq: mtof(n), type: 'sine', t, dur: 0.4, vol: soft ? 0.03 : 0.05, r: 0.34, pan: (pos - 0.5) * 0.6 });
  tone(audio.sfx, { freq: mtof(n + 12), type: 'sine', t, dur: 0.16, vol: soft ? 0.008 : 0.014 });
}

/** Al elegir: el acorde se resuelve en un arpegio que sube. */
export function menuChord() {
  if (!audio.ctx || audio.muted) return;
  audio.lastUi = performance.now();
  const t = audio.ctx.currentTime + 0.005, r = ROOT + menuKey.transpose;
  [0, 4, 7, 12, 16].forEach((d, i) => tone(audio.sfx, { freq: mtof(r + d), type: i % 2 ? 'sine' : 'triangle', t: t + i * 0.045, dur: 0.55, vol: 0.045, r: 0.45, pan: (i / 4 - 0.5) * 0.7 }));
}
