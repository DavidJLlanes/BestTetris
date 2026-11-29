import { fx } from './state.js';

/**
 * Pausa de impacto: el juego y sus efectos se congelan un instante (unas centésimas) en las
 * grandes jugadas, para que pesen. La música sigue; luego entra la cámara lenta si toca.
 */
export function hitStop(secs) { fx.hitStop = Math.max(fx.hitStop || 0, secs); }

/** Consume la pausa: devuelve true mientras el juego debe estar quieto este fotograma. */
export function hitStopped(dt) {
  if (!(fx.hitStop > 0)) return false;
  fx.hitStop -= dt;
  return true;
}
