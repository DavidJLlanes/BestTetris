import { app } from '../state.js';
import { forfeits } from './forfeits.js';

const ASK_MS = 3000;

/**
 * Doble toque en un botón de la pausa cuando salir cuesta la partida: el primero cambia el texto
 * para avisar y devuelve false; el segundo (antes de 3 s) devuelve true. Sin precio, siempre true.
 */
export function askForfeit(btn) {
  if (!forfeits(app.game)) return true;
  if (btn.dataset.asking) { delete btn.dataset.asking; btn.textContent = btn.dataset.label; return true; }
  btn.dataset.label = btn.textContent;
  btn.dataset.asking = '1';
  btn.textContent = '¿Seguro? Cuenta como derrota';
  setTimeout(() => { if (btn.dataset.asking) { delete btn.dataset.asking; btn.textContent = btn.dataset.label; } }, ASK_MS);
  return false;
}
