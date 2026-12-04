import { newRun } from '../run/newRun.js';
import { setRun, getRun, getMeta, saveFortuna } from '../run/fortunaStore.js';
import { abandonRun } from './abandonRun.js';
import { unlockedTalismans } from '../unlock/unlockedTalismans.js';
import { emit } from '../../app/bus.js';
import { markDaily } from '../daily/markDaily.js';
import { masterySnapshot } from '../mastery/addMastery.js';

/**
 * Partida nueva con la bolsa y el riesgo elegidos, o un desafío (la anterior, si la había, se
 * abandona). seed fija la partida; daily ('AAAA-MM-DD') la marca como la del día; seeded, como retada.
 */
export function beginRun(bolsaId, risk, challenge = null, { seed, daily = null, seeded = false } = {}) {
  abandonRun(getRun()); // la que estaba en marcha cuenta como perdida
  const meta = getMeta();
  meta.runs++;
  const run = newRun({ bolsaId, risk, challenge, unlocked: unlockedTalismans(), ...(seed !== undefined ? { seed } : {}) });
  if (daily) { run.daily = daily; markDaily(meta, daily); }
  if (seeded) run.seeded = true;
  run.masteryLv = masterySnapshot(meta); // rebajas por maestría en esta partida
  setRun(run);
  saveFortuna();
  emit('fortuna', { kind: 'start', run, meta });
  return run;
}
