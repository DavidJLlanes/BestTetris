import { talismanById } from '../../talismans/index.js';
import { EDICIONES } from '../../config/ediciones.js';
import { PEGATINAS } from '../../config/pegatinas.js';

const num = (v) => (Number.isFinite(v) ? v : 0);

/** Talismanes de una partida guardada: fuera los desconocidos, y edición y pegatina solo si existen. */
export function cleanTalismans(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((t) => t && typeof t.id === 'string' && talismanById(t.id)).map((t) => {
    const out = { ...t, v: num(t.v) };
    if (!(typeof t.ed === 'string' && Object.hasOwn(EDICIONES, t.ed))) delete out.ed;
    if (!(typeof t.stk === 'string' && Object.hasOwn(PEGATINAS, t.stk))) { delete out.stk; delete out.left; }
    if (out.left !== undefined && !Number.isFinite(out.left)) delete out.left;
    return out;
  });
}
