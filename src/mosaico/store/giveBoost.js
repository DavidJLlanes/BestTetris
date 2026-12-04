import { getMosaico, saveMosaico } from './mosaicoStore.js';

/** Añade unidades de un potenciador (compradas o regaladas) y guarda. */
export function giveBoost(id, n = 1) {
  const d = getMosaico();
  d.got = d.got || {};
  d.got[id] = (d.got[id] || 0) + n;
  saveMosaico();
}
