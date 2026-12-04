import { VALES } from '../config/vales.js';
import { runPick } from './runRandom.js';
import { noTalismans } from './noTalismans.js';

/** Vale que da saltarse la ronda actual (se elige una vez por ronda y se guarda). null en el guardián. */
export function valeFor(run) {
  if (run.ronda === 2) return null;
  run.vales = run.vales || {};
  const key = `${run.sala}-${run.ronda}`;
  if (!run.vales[key]) run.vales[key] = runPick(run, noTalismans(run) ? VALES.filter((v) => v.pack !== 'talismanes') : VALES).id;
  return run.vales[key];
}
