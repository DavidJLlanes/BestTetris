import { COINS } from '../config/economy.js';

/**
 * Monedas por un nivel ganado: más la primera vez (y el jefe, más aún) y luego solo las estrellas
 * nuevas, para que repetir niveles fáciles no compense.
 */
export function levelCoins(level, stars, before) {
  if (!stars) return 0;
  const first = before === 0;
  return (first ? COINS.firstWin + (level.boss ? COINS.boss : 0) : COINS.replay) + COINS.perStar * Math.max(0, stars - before);
}
