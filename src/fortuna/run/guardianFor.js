import { GUARDIAN_IDS, GUARDIANS, GRAND_IDS, isGrandSala } from '../config/guardians.js';
import { runPick } from './runRandom.js';

/** Guardián de una sala (se elige una vez y se guarda; no repite el de la sala anterior). La 8 y cada 8 salas, un gran guardián. */
export function guardianFor(run, sala) {
  if (!run.bosses[sala]) {
    const prev = run.bosses[sala - 1];
    run.bosses[sala] = isGrandSala(sala) ? runPick(run, GRAND_IDS)
      : runPick(run, GUARDIAN_IDS.filter((id) => id !== prev && !GUARDIANS[id].grand && (GUARDIANS[id].minSala || 1) <= sala));
  }
  return run.bosses[sala];
}
