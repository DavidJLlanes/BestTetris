import { setupFrog } from '../../arcade/frog/setupFrog.js';
import { tickFrogMode } from '../../arcade/frog/tickFrogMode.js';
import { clearFrog } from '../../arcade/frog/clearFrog.js';
import { frogLock } from '../../arcade/frog/frogLock.js';
import { drawFrogMode } from '../../arcade/frog/drawFrogMode.js';

/**
 * Ranita (Arcade): una rana cruza el tablero de abajo arriba saltando sobre piezas flotantes que
 * caen meciéndose (y sobre tu pieza, que la lleva). Al llegar a la orilla se deshacen todas.
 * Las que tocan tu pila se quedan de piedra; cada línea deshace la más baja.
 */
export default {
  id: 'frog',
  order: 28,
  name: 'Ranita',
  description: 'Llévala a la otra orilla',
  intro: 'La rana salta sobre lo que cae · llega arriba antes de que se petrifique',
  icon: '◒',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupFrog,
  onTick: tickFrogMode,
  onLock: frogLock,
  resolveClear: clearFrog,
  drawLayer: drawFrogMode,
  progressLabel: 'Cruces',
  progress: (g) => String(g.stats.crossings || 0),
};
