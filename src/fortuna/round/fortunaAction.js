import { discardPiece } from './discardPiece.js';
import { useRunaRound } from './useRunaRound.js';
import { playSfx } from '../../audio/index.js';

/**
 * Acciones propias de Fortuna jugando: descartar (D, V o el clic del stick) y usar runas (1 y 2;
 * el botón Vista del mando usa la primera). Devuelve true si la acción era suya.
 */
export function fortunaAction(g, act) {
  let ok;
  if (act === 'discard' || act === 'power') ok = discardPiece(g);
  else if (act === 'runa1' || act === 'undo') ok = useRunaRound(g, 0);
  else if (act === 'runa2') ok = useRunaRound(g, 1);
  else return false;
  playSfx(ok ? (act === 'discard' || act === 'power' ? 'jWhoosh' : 'fTal') : 'denied', ok ? { i: 6 } : undefined);
  return true;
}
