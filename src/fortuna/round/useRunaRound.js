import { runaById } from '../runas/index.js';

/** Usa la runa del hueco `slot` jugando. Solo valen las de ronda; se gasta si hace efecto. */
export function useRunaRound(g, slot) {
  const c = g.custom, id = c.run.runas && c.run.runas[slot], r = id && runaById(id);
  if (!r || r.when !== 'round' || c.noRunas || !g.cur || g.clearing || g.over) return false;
  if (!r.use(g)) return false;
  c.run.runas.splice(slot, 1);
  c.runasUsed++;
  g.emit('fortunaRuna', { id, slot, practice: !!c.run.tutorial });
  return true;
}
