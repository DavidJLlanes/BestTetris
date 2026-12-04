import { getMeta, saveFortuna, inSandbox } from '../run/fortunaStore.js';
import { recordHistory } from './recordHistory.js';
import { recordDaily } from '../daily/markDaily.js';
import { emit } from '../../app/bus.js';

const LIVE = new Set(['intro', 'shop', 'play']);

/**
 * Abandona una partida en marcha (desde la sala o al empezar otra): cuenta como perdida, así que
 * queda en Récords y en la del día como cualquier derrota. Una ya acabada no se toca.
 */
export function abandonRun(run) {
  if (!run || !LIVE.has(run.phase)) return;
  run.phase = 'over';
  const meta = getMeta();
  if (!inSandbox() && !run.tutorial) {
    recordHistory(meta, run, { final: false });
    if (run.daily) recordDaily(meta, run, false);
  }
  saveFortuna();
  emit('fortuna', { kind: 'quit', run, meta, practice: inSandbox() });
}
