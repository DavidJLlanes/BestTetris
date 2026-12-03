import { VALES } from '../config/vales.js';
import { runPick } from './runRandom.js';

/** Vale que da saltarse la ronda actual (se elige una vez por ronda y se guarda). null en el guardián. */
export function valeFor(run) {
  if (run.ronda === 2) return null;
  run.vales = run.vales || {};
  const key = `${run.sala}-${run.ronda}`;
  if (!run.vales[key]) run.vales[key] = runPick(run, VALES).id;
  return run.vales[key];
}
