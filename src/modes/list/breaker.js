import { setupBreaker } from '../../arcade/breaker/setupBreaker.js';
import { tickBreaker } from '../../arcade/breaker/tickBreaker.js';
import { drawBreaker } from '../../arcade/breaker/drawBreaker.js';

/**
 * Rompemuros (Arcade): una bola de luz rebota por el tablero y rompe los bloques que toca.
 * Tu pieza hace de pala. El muro avanza: cada poco sube una fila de ladrillos que solo la bola y tus
 * líneas quitan. Si la bola llega al suelo, sube una fila de roca. Un cuádruple saca otra bola.
 */
export default {
  id: 'breaker',
  order: 20,
  name: 'Rompemuros',
  description: 'Tu pieza hace de pala',
  icon: '●',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupBreaker,
  onTick: tickBreaker,
  drawLayer: drawBreaker,
  intro: 'Tu pieza es la pala · el muro sube: la bola lo rompe',
  progress: (g) => String(g.stats.bricks || 0),
  progressLabel: 'Bloques',
};
