import { deepMax } from './deepMax.js';

/**
 * Fortuna: las marcas y contadores entre partidas (meta) se quedan con el mayor de cada lado; la
 * partida en curso es la que se jugó más tarde (la que empezó o avanzó después).
 */
export function mergeFortuna(a, b) {
  if (!a || !b) return a || b;
  const meta = deepMax(a.meta || {}, b.meta || {});
  meta.fast = (a.meta || {}).fast ?? (b.meta || {}).fast ?? false;
  for (const k of ['used', 'beaten', 'challenges', 'eventsSeen', 'fused', 'contractKinds']) meta[k] = [...new Set([...((a.meta || {})[k] || []), ...((b.meta || {})[k] || [])])]; // colecciones: la unión
  const hist = [...((a.meta || {}).history || []), ...((b.meta || {}).history || [])]; // historial: el de los dos, sin repetir
  meta.history = [...new Map(hist.sort((x, y) => (x.end || 0) - (y.end || 0)).map((e) => [e.at, e])).values()].sort((x, y) => y.end - x.end).slice(0, 12);
  const stamp = (r) => (r ? (r.saved || r.started || 0) : -1);
  const run = stamp(a.run) >= stamp(b.run) ? a.run : b.run;
  return { run: run || null, meta };
}
