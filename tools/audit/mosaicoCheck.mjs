/**
 * Comprobación de la curva de Mosaico con las piezas ya calibradas: juega cada nivel con semillas
 * distintas de las de calibrar y resume por barrio la victoria del bot, las estrellas y el tiempo
 * de juego estimado (segundos por pieza y reintentos hasta ganar).
 *   node tools/audit/mosaicoCheck.mjs [intentos=30] [segundos por pieza=4]
 */
import { buildLevel } from '../../src/mosaico/levels/buildLevel.js';
import { createGame } from '../../src/mosaico/core/game/createGame.js';
import { playPiece } from '../../src/mosaico/core/game/playPiece.js';
import { starsFor } from '../../src/mosaico/core/level/starsFor.js';
import { targetRate } from '../../src/mosaico/levels/targetRate.js';
import { BARRIOS, LEVELS_PER_BARRIO } from '../../src/mosaico/config/barrios.js';
import { goalBotMove } from './mosaicoGoalBot.js';

const [T = 30, SPP = 4] = process.argv.slice(2).map(Number);
let hours = 0;
console.log('barrio                 victoria  objetivo  ★1    ★2    ★3    piezas/nivel  horas');
BARRIOS.forEach((B, b) => {
  let win = 0, target = 0, pieces = 0, time = 0; const st = [0, 0, 0, 0];
  for (let i = 0; i < LEVELS_PER_BARRIO; i++) {
    const n = b * LEVELS_PER_BARRIO + i + 1, L = buildLevel(n);
    let w = 0, used = 0;
    for (let t = 0; t < T; t++) {
      const g = createGame({ ...L, seed: L.seed + 1000003 + t * 31 });
      while (!g.over) { const m = goalBotMove(g); if (!m) break; playPiece(g, m.slot, m.x, m.y); }
      if (g.won) { w++; st[starsFor(g)]++; }
      used += g.placed;
    }
    const rate = w / T;
    win += rate; target += targetRate(n); pieces += L.pieces;
    time += (used / T) * SPP / Math.max(0.2, rate); // intentos medios hasta ganar
  }
  hours += time / 3600;
  const tot = st[1] + st[2] + st[3] || 1, pct = (k) => `${String(Math.round((st[k] / tot) * 100)).padStart(3)} %`;
  console.log(`${B.name.padEnd(22)} ${String(Math.round((win / LEVELS_PER_BARRIO) * 100)).padStart(5)} %  ${String(Math.round((target / LEVELS_PER_BARRIO) * 100)).padStart(5)} %  ${pct(1)} ${pct(2)} ${pct(3)}  ${String(Math.round(pieces / LEVELS_PER_BARRIO)).padStart(8)}      ${(time / 3600).toFixed(2)}`);
});
console.log(`Tiempo estimado para superar los 300 niveles una vez: ${hours.toFixed(1)} h (sin buscar 3 estrellas ni partidas libres)`);
