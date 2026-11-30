import { GEMS } from './config.js';
import { collapseColumns } from './collapseColumns.js';

/** Estallan los grupos: puntos por cadena, y lo de encima empieza a caer (fase «fall»). */
export function popGroups(g) {
  const cas = g.custom.cascade;
  let gems = 0;
  const popped = cas.groups.map((gr) => ({ cells: gr, type: g.board[gr[0][1]][gr[0][0]] }));
  for (const group of cas.groups) for (const [x, y] of group) { g.board[y][x] = null; gems++; }
  const points = GEMS.gemPoints * gems * cas.chain * g.level;
  g.score += points;
  g.stats.gemPops = (g.stats.gemPops || 0) + cas.groups.length;
  g.stats.gemChain = Math.max(g.stats.gemChain || 0, cas.chain);
  g.emit('gemPop', { groups: popped, chain: cas.chain, points, gems });
  const { board, falls } = collapseColumns(g.board, cas.groups.flat());
  cas.target = board;
  cas.falls = falls;
  for (const f of falls) g.board[f.from][f.x] = null; // mientras caen, se dibujan aparte
  cas.phase = 'fall';
  cas.t = 0;
}
