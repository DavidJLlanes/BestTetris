import { on } from '../bus.js';
import { duckMusic } from '../../audio/index.js';

const starOn = () => document.body.classList.contains('star-active');
let timer = 0;

/**
 * Mezcla dinámica: en las grandes jugadas la música se aparta un instante (como en la radio
 * cuando habla el locutor) para que el golpe se oiga limpio, y vuelve sola con un fundido.
 */
function duckFor(level, ms) {
  if (starOn()) return; // el momento estelar ya lleva su propia mezcla
  duckMusic(level, 0.06);
  clearTimeout(timer);
  timer = setTimeout(() => { if (!starOn()) duckMusic(1, 0.9); }, ms);
}

export function mixReactions() {
  on('clear', ({ rows }) => { if (rows.length >= 4) duckFor(0.5, 650); else if (rows.length >= 2) duckFor(0.78, 350); });
  on('perfectClear', () => duckFor(0.4, 900));
  on('levelUp', () => duckFor(0.65, 600));
  on('finish', () => clearTimeout(timer));
}
