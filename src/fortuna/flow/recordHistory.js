/** Partidas que se guardan en el historial de Récords. */
export const HISTORY_MAX = 12;

/**
 * Apunta la partida en el historial al acabar (victoria final o derrota). Si ya estaba (ganó y
 * siguió sin fin), se actualiza. Cada talismán que llevabas al acabar suma un uso en tus favoritos.
 */
export function recordHistory(meta, run, out) {
  const at = run.started || 0, prev = (meta.history || []).find((e) => e.at === at);
  const entry = {
    at, end: Date.now(), bolsa: run.bolsaId, risk: run.risk, challenge: run.challenge || null,
    sala: run.sala, won: !!(out.final || run.endless || (prev && prev.won)),
    bestPlay: run.stats.bestPlay || 0, bestName: run.stats.bestName || '', tal: run.talismans.slice(0, 6).map((t) => t.id),
  };
  meta.history = [entry, ...(meta.history || []).filter((e) => e.at !== at)].sort((a, b) => b.end - a.end).slice(0, HISTORY_MAX);
  if (!prev) {
    meta.usedCount = meta.usedCount || {};
    for (const t of run.talismans) meta.usedCount[t.id] = (meta.usedCount[t.id] || 0) + 1;
  }
}
