import { talismanById } from '../../talismans/index.js';
import { runaById } from '../../runas/index.js';
import { relicById } from '../../reliquias/index.js';
import { EDICIONES } from '../../config/ediciones.js';
import { PEGATINAS } from '../../config/pegatinas.js';

const opt = (v, table) => v == null || (typeof v === 'string' && Object.hasOwn(table, v));

/** ¿Es válida una carta del escaparate o de un sobre? (talismán, runa o reliquia conocidos, con precio numérico). */
export function validOffer(it) {
  if (!it || typeof it !== 'object') return false;
  if (it.price !== undefined && !Number.isFinite(it.price)) return false;
  if (it.k === 'talisman') return !!talismanById(it.id) && opt(it.ed, EDICIONES) && opt(it.stk, PEGATINAS);
  if (it.k === 'runa') return !!runaById(it.id);
  if (it.k === 'reliquia') return !!relicById(it.id);
  return true;
}
