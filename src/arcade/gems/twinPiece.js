import { GEMS } from './config.js';

/** A veces la siguiente pieza repite la última de la cola: así es más fácil juntar parejas. */
export function twinPiece(g) {
  if (g.random() >= GEMS.twinChance || !g.queue.length) return undefined;
  return g.queue[g.queue.length - 1];
}
