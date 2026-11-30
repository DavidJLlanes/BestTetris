import { loadMeta } from './syncMeta.js';

/** ¿La cuenta con sesión en este dispositivo tiene esa ventaja? Sin sesión, nunca. */
export function hasPerk(name) {
  const m = loadMeta();
  return Boolean(m.user && m.perks && m.perks[name]);
}
