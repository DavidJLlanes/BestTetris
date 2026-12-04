import { dailyKey } from '../../fortuna/daily/dailyKey.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';

const COINS = 40, PER_DAY = 10, MAX_DAYS = 6;

/**
 * Reto del día ganado: la primera victoria de cada día paga monedas (más con la racha de días
 * seguidos) y un cromo. Devuelve { first, streak, coins, cards }.
 */
export function winDaily(key) {
  const d = getMosaico();
  if (key !== dailyKey() || d.dailyLast === key) return { first: false, streak: d.dailyStreak || 0, coins: 0, cards: 0 };
  d.dailyStreak = d.dailyLast === dailyKey(-1) ? (d.dailyStreak || 0) + 1 : 1;
  d.dailyBestStreak = Math.max(d.dailyBestStreak || 0, d.dailyStreak);
  d.dailyLast = key;
  d.dailyWins = (d.dailyWins || 0) + 1;
  saveMosaico();
  return { first: true, streak: d.dailyStreak, coins: COINS + PER_DAY * Math.min(MAX_DAYS, d.dailyStreak - 1), cards: 1 };
}
