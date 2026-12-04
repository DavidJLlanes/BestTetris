const round = (v, step) => Math.max(step, Math.round(v / step) * step);

/**
 * Objetivos y piezas de un nivel según su dificultad d. Ciclo de 5 dentro del barrio: líneas,
 * puntos, líneas, combo o dobles (alternos) y líneas sobre un tablero empezado. El jefe pide dos
 * cosas a la vez. Las piezas que da bajan con la dificultad (de unas 3,6 a 2,4 por línea).
 */
export function levelGoals(n, d, size, boss, rng) {
  const sz = size / 8;
  const lines = Math.round((5 + d * 13) * (0.9 + rng() * 0.2));
  const ratio = (3.6 - d * 1.2) * sz;
  const i = (n - 1) % 25, slot = i % 5;
  if (boss) {
    const need = Math.round(lines * 0.85);
    return { goals: [{ kind: 'lines', need }, { kind: 'score', need: round(need * 230 * (1 + d), 50) }], pieces: Math.round(need * ratio * 1.08) + 4 };
  }
  if (slot === 1) return { goals: [{ kind: 'score', need: round(lines * 210 * (1 + d * 0.8), 50) }], pieces: Math.round(lines * ratio) + 4 };
  if (slot === 3 && Math.floor(i / 5) % 2 === 0) {
    const need = 3 + Math.round(d * 4);
    return { goals: [{ kind: 'combo', need }], pieces: Math.round((10 + need * 4) * (1.25 - d * 0.3) * sz) };
  }
  if (slot === 3) {
    const need = 1 + Math.round(d * 3);
    return { goals: [{ kind: 'multi', need }], pieces: Math.round((8 + need * 9) * (1.35 - d * 0.35) * sz) };
  }
  return { goals: [{ kind: 'lines', need: lines }], pieces: Math.round(lines * ratio) + 4 };
}
