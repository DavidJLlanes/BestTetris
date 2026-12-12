const round = (v, step) => Math.max(step, Math.round(v / step) * step);
const COLORS = ['S', 'I', 'O', 'T', 'Z', 'J', 'L'];

/**
 * Objetivos, obstáculos y piezas de un nivel según su tipo y dificultad d. Las piezas salen de lo
 * que «cuesta» el objetivo en líneas, con unas 3,6 piezas por línea al principio y 2,4 al final
 * (más en tableros grandes). Devuelve { goals, tiles: [{ k, count, n }], pieces, gemRate }.
 */
export function levelTask(plan, d, size, b, rng) {
  const sz = size / 8, ratio = (3.6 - d * 1.2) * sz;
  const L = Math.round((5 + d * 13) * (0.9 + rng() * 0.2));
  const by = (eq) => Math.round(eq * ratio) + 4;
  const extra = plan.boss ? Math.round(L * 0.6) : 0; // el jefe pide además líneas
  const withBoss = (t) => (extra ? { ...t, goals: [...t.goals, { kind: 'lines', need: extra }], pieces: t.pieces + Math.round(extra * ratio * 0.8) } : t);
  switch (plan.type) {
    case 'score': return { goals: [{ kind: 'score', need: round(L * 210 * (1 + d * 0.8), 50) }], tiles: [], pieces: by(L) };
    case 'color': {
      const need = Math.max(2, Math.round(L * 0.45)), color = COLORS[Math.floor(rng() * COLORS.length)];
      return withBoss({ goals: [{ kind: 'color', color, need }], tiles: [], pieces: by(need * 2) });
    }
    case 'combo': { const need = Math.min(6, 3 + Math.round(d * 4)); /* ×7 solo salía jugando casi perfecto */ return { goals: [{ kind: 'combo', need }], tiles: [], pieces: Math.round((10 + need * 4) * (1.25 - d * 0.3) * sz) }; }
    case 'multi': { const need = 1 + Math.round(d * 3); return { goals: [{ kind: 'multi', need }], tiles: [], pieces: Math.round((8 + need * 9) * (1.35 - d * 0.35) * sz) }; }
    case 'gems': {
      const need = 3 + Math.round(d * (plan.easy ? 4 : 7)), onBoard = b >= 2 ? Math.ceil(need * 0.6) : need;
      return withBoss({ goals: [{ kind: 'gems', need }], tiles: [{ k: 'gem', count: onBoard }], gemRate: onBoard < need ? 0.2 : 0, pieces: by(need * 0.75 + 2) });
    }
    case 'ice': {
      const count = 4 + Math.round(d * 8), two = plan.have.includes('ice2') ? Math.round(count * 0.35) : 0;
      return withBoss({ goals: [{ kind: 'ice', need: count }], tiles: [{ k: 'ice', count, n: (c) => (c < two ? 2 : 1) }], pieces: by(count * 0.55 + two * 0.5 + 2) });
    }
    case 'locks': { const count = 2 + Math.round(d * 4); return withBoss({ goals: [{ kind: 'locks', need: count }], tiles: [{ k: 'lock', count }], pieces: by(count + 2) }); }
    case 'bombs': {
      const count = 1 + (d > 0.55) + (d > 0.85), timer = 12 + Math.round((1 - d) * 6);
      return withBoss({ goals: [{ kind: 'bombs', need: count }], tiles: [{ k: 'bomb', count, n: (c) => timer + c * 4 }], pieces: by(count * 1.5 + 2) });
    }
    default: return withBoss({ goals: [{ kind: 'lines', need: L }], tiles: [], pieces: by(L) });
  }
}
