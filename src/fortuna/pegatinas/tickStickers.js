import { PEGATINAS } from '../config/pegatinas.js';

/** Al ganar una ronda: los efímeros gastan una ronda (y se agotan) y los de alquiler cobran. Devuelve lo pagado. */
export function tickStickers(run) {
  let rent = 0;
  for (const t of run.talismans) {
    if (t.stk === 'efimero') { t.left = (t.left ?? PEGATINAS.efimero.rounds) - 1; if (t.left <= 0) t.dead = true; }
    if (t.stk === 'alquiler') rent += PEGATINAS.alquiler.fee;
  }
  return rent;
}
