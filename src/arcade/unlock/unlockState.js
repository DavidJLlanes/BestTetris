import { UNLOCK_RULES } from './unlockRules.js';
import { bestScore } from './bestScore.js';
import { hasPerk } from '../../sync/hasPerk.js';

/**
 * ¿Está abierto el modo? Devuelve { open, have, need, after } (after = id del modo que lo abre).
 * Se calcula con los récords, así que viaja solo con la cuenta y con la copia de seguridad.
 */
export function unlockState(id) {
  const rule = UNLOCK_RULES[id];
  if (!rule) return { open: true };
  if (hasPerk('todosLosModos')) return { open: true, perk: true }; // cuenta con todo abierto (lo decide el servidor)
  const have = bestScore(rule.after);
  return { open: have >= rule.score, have, need: rule.score, after: rule.after };
}
