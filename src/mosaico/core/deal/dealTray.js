import { TRAY_SLOTS } from '../../config/board.js';
import { randomPiece } from './randomPiece.js';
import { fitsAnywhere } from '../board/fitsAnywhere.js';

const TRIES = 24;

/**
 * Llena la bandeja con piezas nuevas. Prueba varias tandas y se queda con la primera en la que
 * caben al menos `need` piezas (o con la mejor encontrada): así la partida no acaba por mala suerte
 * pura, pero un tablero mal cuidado sí termina.
 */
export function dealTray(game) {
  const count = game.budget ? Math.min(TRAY_SLOTS, game.piecesLeft) : TRAY_SLOTS; // al final del nivel, solo las que quedan
  const need = Math.min(count, game.mercy ?? 2);
  let best = null, bestFit = -1;
  for (let t = 0; t < TRIES; t++) {
    const tray = Array.from({ length: TRAY_SLOTS }, (_, i) => (i < count ? randomPiece(game.set, game.rng, game.gemRate) : null));
    const fit = tray.filter((p) => p && fitsAnywhere(game.grid, game.size, p)).length;
    if (fit > bestFit) { best = tray; bestFit = fit; }
    if (fit >= need) break;
  }
  game.tray = best;
}
