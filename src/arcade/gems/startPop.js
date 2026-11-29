import { findGroups } from './findGroups.js';

/** Si hay grupos que estallan, empieza su brillo (fase «pop») y devuelve true. */
export function startPop(g, chain, tspin) {
  const groups = findGroups(g.board);
  if (!groups.length) return false;
  g.custom.cascade = { phase: 'pop', t: 0, groups, chain, tspin, falls: [] };
  g.emit('gemGlow', { groups, chain });
  return true;
}
