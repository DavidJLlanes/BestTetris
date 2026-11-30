const key = (n) => `${n.x},${n.y}`;

/** Recorre los padres desde n hasta el origen y devuelve el camino (sin el origen). */
function trace(from, n) {
  const path = [];
  for (let p = n; from.get(key(p)); p = from.get(key(p))) path.unshift(p);
  return path;
}

/**
 * Búsqueda en anchura desde start (nodos { x, y, ... }). next(n) da los vecinos y goal(n) dice si
 * ya se ha llegado. Devuelve { path, reached }: el camino hasta la meta más cercana o, si no hay
 * ninguna alcanzable, hasta el nodo de menor score(n) (vacío si ninguno mejora el de partida).
 */
export function findPath(start, next, goal, score = null, limit = 500) {
  if (goal(start)) return { path: [], reached: true };
  const from = new Map([[key(start), null]]), queue = [start];
  let best = start, bestScore = score ? score(start) : Infinity;
  for (let i = 0; i < queue.length && i < limit; i++) {
    const n = queue[i];
    if (i && goal(n)) return { path: trace(from, n), reached: true };
    if (score) { const s = score(n); if (s < bestScore - 1e-6) { bestScore = s; best = n; } }
    for (const m of next(n)) {
      if (from.has(key(m))) continue;
      from.set(key(m), n);
      queue.push(m);
    }
  }
  return { path: best === start ? [] : trace(from, best), reached: false };
}
