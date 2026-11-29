/**
 * ¿Se puede ganar cada constelación del Viaje? El jugador automático lo intenta con varias
 * semillas y dice cuántas veces gana. Uso: node tools/audit/journeyAll.js [intentos]
 */
import { ALL_LEVELS } from '../../src/journey/catalog.js';
import { makeLevelMode } from '../../src/journey/mode/makeLevelMode.js';
import { play } from './simulate.js';

const tries = Number(process.argv[2] || 4);
for (const level of ALL_LEVELS) {
  let wins = 0, errors = 0, best = 0;
  for (let s = 1; s <= tries; s++) {
    try {
      const { g } = play(makeLevelMode(level), { seed: s * 7919, maxTime: 400, maxPieces: 900 });
      if (g.won) wins++;
      best = Math.max(best, g.lines);
    } catch (e) { errors++; console.log(level.id, e.stack.split('\n').slice(0, 2).join(' ')); }
  }
  console.log(`${level.id.padEnd(18)} ${level.spec.goal.type.padEnd(9)} gana ${wins}/${tries}${errors ? ` errores ${errors}` : ''} · mejor ${best} líneas`);
}
