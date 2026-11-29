import { loadRecords } from '../../storage/records.js';

/** Mejor puntuación guardada de un modo (0 si no hay). */
export function bestScore(id) {
  const list = loadRecords()[id] || [];
  return list.length ? list[0].score || list[0].value || 0 : 0;
}
