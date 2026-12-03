import { GUARDIAN_IDS, GUARDIANS } from '../config/guardians.js';
import { runPick } from './runRandom.js';

/** Guardián de una sala (se elige una vez y se guarda; no repite el de la sala anterior). */
export function guardianFor(run, sala) {
  if (!run.bosses[sala]) {
    const prev = run.bosses[sala - 1];
    run.bosses[sala] = runPick(run, GUARDIAN_IDS.filter((id) => id !== prev && (GUARDIANS[id].minSala || 1) <= sala));
  }
  return run.bosses[sala];
}
