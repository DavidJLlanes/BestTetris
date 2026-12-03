import { guardianFor } from './guardianFor.js';

/** Sale de la tienda hacia la ronda siguiente (tras el guardián, a la sala siguiente). */
export function nextRound(run) {
  if (run.ronda === 2) { run.sala++; run.ronda = 0; } else run.ronda++;
  guardianFor(run, run.sala);
  run.shop = null;
  run.phase = 'intro';
}

/** Tras ganar la última sala: seguir sin fin (las salas siguen subiendo). */
export function goEndless(run) {
  run.endless = true;
  run.phase = 'shop';
}
