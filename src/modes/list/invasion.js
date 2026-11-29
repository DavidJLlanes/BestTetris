import { setupInvasion } from '../../arcade/invasion/setupInvasion.js';
import { tickInvasion } from '../../arcade/invasion/tickInvasion.js';
import { drawInvasion } from '../../arcade/invasion/drawInvasion.js';
import { fireShot } from '../../arcade/invasion/fireShot.js';

/**
 * Invasión (Arcade): una flota de drones baja hacia tu pila. Cada giro de la pieza dispara un rayo,
 * cada línea completa barre la fila de drones más baja y la pieza para las bombas como un escudo.
 */
export default {
  id: 'invasion',
  order: 21,
  name: 'Invasión',
  description: 'Gira para disparar a la flota',
  intro: 'Gira para disparar · las líneas barren la flota',
  icon: '▲',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupInvasion,
  onTick: tickInvasion,
  onRotate: fireShot,
  drawLayer: drawInvasion,
  progressLabel: 'Oleada',
  progress: (g) => String(g.custom.wave || 1),
};
