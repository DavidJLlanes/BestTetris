import { getRun } from '../run/fortunaStore.js';
import { openShop } from './openShop.js';
import { openSala } from './openSala.js';
import { playSfx } from '../../audio/index.js';

/** Continúa la partida guardada donde se quedó: en la tienda o ante la ronda que toca. */
export function resumeRun() {
  const run = getRun();
  if (!run) return;
  playSfx('ui');
  if (run.phase === 'shop') openShop(); else openSala();
}
