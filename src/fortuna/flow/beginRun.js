import { newRun } from '../run/newRun.js';
import { setRun, getMeta, saveFortuna } from '../run/fortunaStore.js';
import { unlockedTalismans } from '../unlock/unlockedTalismans.js';
import { emit } from '../../app/bus.js';

/** Partida nueva con la bolsa y el riesgo elegidos (la anterior, si la había, se abandona). */
export function beginRun(bolsaId, risk) {
  const meta = getMeta();
  meta.runs++;
  const run = newRun({ bolsaId, risk, unlocked: unlockedTalismans() });
  setRun(run);
  saveFortuna();
  emit('fortuna', { kind: 'start', run, meta });
  return run;
}
