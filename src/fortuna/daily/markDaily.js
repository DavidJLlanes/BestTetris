import { dailyKey } from './dailyKey.js';

/** Al empezar la del día: la racha sube si ayer también jugaste, sigue si ya jugaste hoy y vuelve a 1 si no. */
export function markDaily(meta, key = dailyKey(), yesterday = dailyKey(-1)) {
  if (meta.dailyLast === key) return;
  meta.dailyStreak = meta.dailyLast === yesterday ? (meta.dailyStreak || 0) + 1 : 1;
  meta.dailyBestStreak = Math.max(meta.dailyBestStreak || 0, meta.dailyStreak);
  meta.dailyLast = key;
}

/** Al acabar la del día: se guarda la mejor sala de ese día (los últimos 30 días). */
export function recordDaily(meta, run, won) {
  const best = { ...(meta.dailyBest || {}) };
  const prev = best[run.daily] || { sala: 0, won: false };
  best[run.daily] = { sala: Math.max(prev.sala, run.sala), won: prev.won || won };
  meta.dailyBest = Object.fromEntries(Object.entries(best).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 30));
}
