import { audio } from '../context.js';
import { songs } from './state.js';

/** Pausa: la canción sigue de fondo, más baja y apagada (como oída desde otra sala). */
export function setDucked(on) {
  if (!songs.filter || songs.ducked === on) { songs.ducked = on; return; }
  songs.ducked = on;
  const t = audio.ctx.currentTime;
  songs.filter.frequency.setTargetAtTime(on ? 650 : 20000, t, 0.25);
  songs.bus.gain.setTargetAtTime(on ? 0.9 : 1.6, t, 0.25);
}
