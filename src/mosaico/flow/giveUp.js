import { afterChange } from './afterChange.js';
import { mz } from './state.js';

/** Terminar la partida cuando no queda sitio (o piezas) y el jugador no quiere usar potenciadores. */
export function giveUp() {
  const g = mz.game;
  if (!g || g.over || !g.stuck) return;
  g.end = g.stuck === 'pieces' ? 'pieces' : 'stuck';
  g.stuck = ''; g.over = true;
  afterChange();
}
