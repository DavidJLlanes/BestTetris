import { deepMax } from './deepMax.js';
import { runAhead } from './fortunaRunOrder.js';
import { mosaicoDaily } from './mosaicoDaily.js';

/**
 * Fortuna: las marcas y contadores entre partidas (meta) se quedan con el mayor de cada lado; la
 * partida en curso es la más nueva y, si es la misma, la más avanzada (ver fortunaRunOrder). El
 * reto diario (último día jugado y racha) se fusiona como el de Mosaico: gana el día más reciente.
 */
export function mergeFortuna(a, b) {
  if (!a || !b) return a || b;
  const meta = deepMax(a.meta || {}, b.meta || {});
  meta.fast = (a.meta || {}).fast ?? (b.meta || {}).fast ?? false;
  for (const k of ['used', 'beaten', 'challenges', 'eventsSeen', 'fused', 'contractKinds']) meta[k] = [...new Set([...((a.meta || {})[k] || []), ...((b.meta || {})[k] || [])])]; // colecciones: la unión
  const hist = [...((a.meta || {}).history || []), ...((b.meta || {}).history || [])]; // historial: el de los dos, sin repetir
  meta.history = [...new Map(hist.sort((x, y) => (x.end || 0) - (y.end || 0)).map((e) => [e.at, e])).values()].sort((x, y) => y.end - x.end).slice(0, 12);
  mosaicoDaily(a.meta || {}, b.meta || {}, meta);
  const run = runAhead(a.run, b.run) ? a.run : b.run;
  return { run: run || null, meta };
}
