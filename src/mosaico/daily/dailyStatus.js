import { dailyKey } from '../../fortuna/daily/dailyKey.js';
import { getMosaico } from '../store/mosaicoStore.js';

/** Estado del reto de hoy: si ya se ganó y la racha que sigue viva (ganado hoy o ayer). */
export function dailyStatus() {
  const d = getMosaico(), today = dailyKey();
  const done = d.dailyLast === today, alive = done || d.dailyLast === dailyKey(-1);
  return { done, streak: alive ? d.dailyStreak || 0 : 0, best: d.dailyBestStreak || 0 };
}
