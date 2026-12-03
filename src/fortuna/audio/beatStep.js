import { songs } from '../../audio/songs/state.js';
import { STEP } from '../config/balance.js';

/**
 * Paso de la cascada al compás de la canción: una corchea (medio tiempo), entre 0,16 y 0,3 s, y
 * cuánto falta para la próxima. Sin canción con tempo, el paso de serie y sin espera.
 */
export function beatStep() {
  const d = songs.decks[songs.active];
  if (!d || !d.track || d.el.paused || !d.track.bpm) return { step: STEP, wait: 0 };
  let step = 60 / d.track.bpm / 2;
  while (step < 0.16) step *= 2;
  while (step > 0.3) step /= 2;
  const pos = d.el.currentTime - (d.track.beat || 0);
  const wait = pos > 0 ? step - (pos % step) : 0;
  return { step, wait: wait > step * 0.9 ? 0 : wait };
}
