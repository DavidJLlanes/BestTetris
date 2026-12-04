import { masteryLevel } from './masteryLevel.js';

/** Suma una ronda ganada a cada talismán que llevas; devuelve los que ganan estrella ({ id, stars }). */
export function addMastery(meta, run) {
  meta.mastery = { ...(meta.mastery || {}) };
  const up = [];
  for (const id of new Set(run.talismans.map((t) => t.id))) {
    const before = masteryLevel(meta.mastery[id]);
    meta.mastery[id] = (meta.mastery[id] || 0) + 1;
    const after = masteryLevel(meta.mastery[id]);
    if (after > before) up.push({ id, stars: after });
  }
  return up;
}

/** Las estrellas de cada talismán al empezar la partida (las rebajas de la tienda salen de aquí). */
export function masterySnapshot(meta) {
  return Object.fromEntries(Object.entries(meta.mastery || {}).map(([id, n]) => [id, masteryLevel(n)]).filter(([, l]) => l > 0));
}
