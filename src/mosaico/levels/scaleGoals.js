const FIXED = new Set(['combo']);                          // un combo no se alarga multiplicando
const ON_BOARD = new Set(['ice', 'locks', 'bombs', 'gems']); // no se puede pedir más de los que hay

/** Objetivos con su cantidad multiplicada por `scale` (redondeada, sin bajar de 1). */
export function scaleGoals(goals, scale) {
  if (scale === 1) return goals;
  return goals.map((o) => {
    if (FIXED.has(o.kind)) return o;
    const k = ON_BOARD.has(o.kind) ? Math.min(1, scale) : scale;
    const step = o.kind === 'score' ? 50 : 1;
    return { ...o, need: Math.max(step, Math.round((o.need * k) / step) * step) };
  });
}
