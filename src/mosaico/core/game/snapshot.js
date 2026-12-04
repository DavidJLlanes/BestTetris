const SKIP = new Set(['rng', 'set', 'goals', 'snap']);

/** Copia de la partida para poder deshacer la última pieza (sin el azar ni lo que no cambia). */
export function takeSnap(game) {
  const out = {};
  for (const [k, v] of Object.entries(game)) if (!SKIP.has(k)) out[k] = structuredClone(v);
  return out;
}

/** Vuelve la partida a una copia hecha con takeSnap. */
export function restoreSnap(game, snap) {
  for (const [k, v] of Object.entries(snap)) game[k] = structuredClone(v);
}
