import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';

/** Guarda el resultado de un nivel (se queda con lo mejor). Devuelve las estrellas que tenía antes. */
export function saveLevel(n, stars, score) {
  const data = getMosaico();
  data.levels = data.levels || {};
  data.levelBest = data.levelBest || {};
  const before = data.levels[n] || 0;
  if (stars > before) data.levels[n] = stars;
  if (stars) data.levelBest[n] = Math.max(data.levelBest[n] || 0, score);
  saveMosaico();
  return before;
}
