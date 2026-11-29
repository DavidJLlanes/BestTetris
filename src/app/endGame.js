import { app } from './state.js';
import { finish } from '../core/game/finish.js';
import { hideOverlays } from '../ui/overlays.js';
import { isEndless } from './isEndless.js';

/**
 * Termina por decisión del jugador una partida sin final (Zen, Deriva): cuenta como partida
 * jugada, guarda el récord, da la experiencia y enseña el resumen, como cualquier otro modo.
 * Antes solo se podía salir al menú y esas partidas no contaban para nada.
 */
export function endGame() {
  const g = app.game;
  if (app.screen !== 'pause' || !isEndless(g) || g.over) return;
  hideOverlays();
  document.body.classList.remove('is-paused');
  finish(g, false); // sin objetivo no hay victoria (ni su experiencia extra): solo se cierra y cuenta
}
