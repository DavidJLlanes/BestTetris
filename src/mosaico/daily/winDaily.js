import { dailyKey } from '../../fortuna/daily/dailyKey.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';

const COINS = 40, PER_DAY = 10, MAX_DAYS = 6;

/**
 * Reto del día ganado: la primera victoria de cada día paga monedas (más con la racha de días
 * seguidos) y un cromo. Vale el reto de hoy y también el de ayer si se empezó antes de medianoche
 * y se gana después (sin quitar el de hoy). Cada día se cobra una sola vez.
 * Devuelve { first, streak, coins, cards, late }.
 */
export function winDaily(key) {
  const d = getMosaico(), today = dailyKey(), yesterday = dailyKey(-1);
  const inTime = key === today || key === yesterday;
  if (!inTime || (d.dailyLast && d.dailyLast >= key)) return { first: false, late: !inTime, streak: d.dailyStreak || 0, coins: 0, cards: 0 };
  const before = key === today ? yesterday : dailyKey(-2);
  d.dailyStreak = d.dailyLast === before ? (d.dailyStreak || 0) + 1 : 1;
  d.dailyBestStreak = Math.max(d.dailyBestStreak || 0, d.dailyStreak);
  d.dailyLast = key;
  d.dailyWins = (d.dailyWins || 0) + 1;
  saveMosaico();
  return { first: true, late: false, streak: d.dailyStreak, coins: COINS + PER_DAY * Math.min(MAX_DAYS, d.dailyStreak - 1), cards: 1 };
}
