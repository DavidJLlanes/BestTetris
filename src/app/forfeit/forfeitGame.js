import { app } from '../state.js';
import { finish } from '../../core/game/finish.js';
import { hideOverlays } from '../../ui/overlays.js';
import { forfeits } from './forfeits.js';

/**
 * Se rinde la partida en curso si el modo lo pide (Fortuna): se cierra como perdida y cuenta
 * como tal. Con { show } enseña su resultado; sin él solo la apunta (se sale al menú después).
 * Devuelve true si la ha cerrado.
 */
export function forfeitGame({ show = false } = {}) {
  const g = app.game;
  if (!forfeits(g)) return false;
  if (show) { hideOverlays(); document.body.classList.remove('is-paused'); }
  finish(g, false);
  return true;
}
