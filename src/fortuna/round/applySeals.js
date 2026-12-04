import { RUNAS, RUNA_SLOTS } from '../runas/index.js';
import { roundRng } from './roundRng.js';

/** Lo que dejan los sellos azul (runas nuevas si caben) y violeta (niveles) en la ronda. */
export function applySeals(g, cascade) {
  const run = g.custom.run;
  for (const k of cascade.levelUps || []) run.levels[k] = (run.levels[k] || 1) + 1;
  run.runas = run.runas || [];
  for (let i = 0; i < (cascade.runas || 0); i++) {
    if (run.runas.length >= (run.runaSlots || RUNA_SLOTS)) break;
    run.runas.push(RUNAS[Math.floor(roundRng(g)() * RUNAS.length)].id);
  }
}
