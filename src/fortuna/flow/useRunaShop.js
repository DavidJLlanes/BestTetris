import { runaById } from '../runas/index.js';

/** Usa entre rondas la runa del hueco `slot`. Devuelve { ok, reason } ('round' si se usa jugando). */
export function useRunaShop(run, slot) {
  const id = run.runas && run.runas[slot], r = id && runaById(id);
  if (!r) return { ok: false, reason: 'none' };
  if (r.when !== 'shop') return { ok: false, reason: 'round' };
  if (!r.use(run)) return { ok: false, reason: 'useless' };
  run.runas.splice(slot, 1);
  run.stats.runas = (run.stats.runas || 0) + 1;
  if (r.arcane) run.stats.arcane = (run.stats.arcane || 0) + 1;
  return { ok: true, id };
}
