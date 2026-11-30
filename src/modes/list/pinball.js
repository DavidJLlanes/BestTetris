import { setupPinball } from '../../arcade/pinball/setupPinball.js';
import { tickPinball } from '../../arcade/pinball/tickPinball.js';
import { drawPinball } from '../../arcade/pinball/drawPinball.js';

/**
 * Pinball (Arcade): una bola con gravedad rebota por el tablero. Cada bloque de tu pila es un
 * parachoques que la devuelve hacia arriba y suma puntos; dos flippers en las paredes la salvan
 * por los lados. Cada línea sube el multiplicador. Si la bola se cuela hasta el fondo, sube una fila.
 */
export default {
  id: 'pinball',
  order: 27,
  name: 'Pinball',
  description: 'Tus bloques son parachoques',
  intro: 'Cada bloque que toca la bola suma · no la dejes caer en el centro',
  icon: '◉',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupPinball,
  onTick: tickPinball,
  drawLayer: drawPinball,
  progressLabel: 'Golpes',
  progress: (g) => String(g.stats.hits || 0),
};
