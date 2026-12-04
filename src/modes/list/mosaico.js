import { getMosaico } from '../../mosaico/store/mosaicoStore.js';
import { openMosaico } from '../../mosaico/flow/openMosaico.js';
import { formatNumber } from '../../util/formatNumber.js';

/**
 * Mosaico: puzle de colocar piezas en un tablero y limpiar filas y columnas, sin caída ni reloj.
 * La tarjeta del menú abre su inicio (src/mosaico), que tiene su propia pantalla de juego.
 */
export default {
  id: 'mosaico',
  order: 1.7,
  name: 'Mosaico',
  description: 'Coloca piezas, limpia filas y columnas',
  icon: '▦',
  record: 'score',
  noRecord: true,
  opens: () => openMosaico(),
  bestLabel: () => { const b = getMosaico().best.free; return b ? formatNumber(b) : '—'; },
  rules: {},
};
