import { app } from '../../app/state.js';
import { decor } from '../state.js';

let els = null, last = '';
const PLAYING = new Set(['play', 'countdown']);

/**
 * Profundidad real del tablero en PC: se inclina un poco hacia el ratón con perspectiva,
 * siguiendo el mismo paralaje suavizado del fondo. Se inclinan el lienzo y su marco, nunca el
 * contenedor: un transform ahí encerraría dentro del tablero las pantallas fijas (menú, pausa).
 * En táctil no: el fondo ya sigue la inclinación del móvil y la tablet no recompone el tablero.
 */
export function updateBoardTilt() {
  if (!els) els = [document.getElementById('board'), document.querySelector('#board-wrap > .board-frame')].filter(Boolean);
  const s = app.settings;
  const on = PLAYING.has(app.screen) && !app.device.touch && s.decor.tilt && !s.calm && !s.focus && decor.quality !== 'low';
  const tf = on ? `perspective(1400px) rotateX(${(-decor.py * 1.1).toFixed(2)}deg) rotateY(${(decor.px * 1.6).toFixed(2)}deg)` : '';
  if (tf === last) return;
  last = tf;
  for (const el of els) el.style.transform = tf;
}
