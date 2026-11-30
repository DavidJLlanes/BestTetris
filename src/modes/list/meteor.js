import { setupMeteor } from '../../arcade/meteor/setupMeteor.js';
import { tickMeteor } from '../../arcade/meteor/tickMeteor.js';
import { drawMeteor } from '../../arcade/meteor/drawMeteor.js';

/**
 * Lluvia de meteoritos (Arcade): caen rocas sobre tu pila. Un cañón corre por el fondo siguiendo a tu
 * pieza y dispara solo a lo que tiene encima; cada línea es una ráfaga que derriba un meteorito más.
 * El que llega abajo rompe la pila, se queda de roca y sube una fila de basura.
 */
export default {
  id: 'meteor',
  order: 26,
  name: 'Lluvia de meteoritos',
  short: 'Meteoritos', // en las tarjetas estrechas del móvil
  description: 'Tu pieza apunta el cañón',
  intro: 'Mueve la pieza para apuntar · cada línea es una ráfaga',
  icon: '☄',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupMeteor,
  onTick: tickMeteor,
  drawLayer: drawMeteor,
  progressLabel: 'Meteoritos',
  progress: (g) => String(g.stats.meteors || 0),
};
