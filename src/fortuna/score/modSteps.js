import { MODS } from '../config/mods.js';

/**
 * Pasos de las piezas mejoradas que entran en la jugada (una vez por pieza; dos con Eco).
 * El sello rojo también la dobla. Devuelve [{ mod, card, effect, breaks }]. El cristal se rompe 1 de cada 4 veces (rng), salvo con Vidriero.
 */
export function modSteps(play, { echo = false, unbreakable = false, rng = Math.random } = {}) {
  const out = [];
  for (const m of play.modCards) {
    if (!m.mod) continue;
    const def = MODS[m.mod];
    const effect = { pts: def.pts || 0, mult: def.mult || 0, x: def.x || 1, coins: def.coins || 0 };
    const times = (echo ? 2 : 1) * (m.seal === 'rojo' ? 2 : 1);
    for (let i = 0; i < times; i++) out.push({ mod: m.mod, card: m.u, effect });
    if (m.mod === 'cristal' && !unbreakable && rng() < def.breakChance) out[out.length - 1].breaks = true;
  }
  return out;
}
