import { getRun, saveFortuna } from '../run/fortunaStore.js';
import { goEndless } from '../run/nextRound.js';
import { openShop } from './openShop.js';
import { openSala } from './openSala.js';
import { playSfx } from '../../audio/index.js';

/** Continúa la partida guardada donde se quedó: en la tienda o ante la ronda que toca (o sin fin, si ya la ganó). */
export function resumeRun() {
  const run = getRun();
  if (!run) return;
  playSfx('ui');
  if (run.phase === 'won') { goEndless(run); saveFortuna(); } // la ganó y salió al menú: sigue sin fin
  if (run.phase === 'shop') openShop(); else openSala();
}
