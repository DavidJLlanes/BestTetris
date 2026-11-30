import { setupMaze } from '../../arcade/maze/setupMaze.js';
import { tickMaze } from '../../arcade/maze/tickMaze.js';
import { clearMaze } from '../../arcade/maze/clearMaze.js';
import { drawMaze } from '../../arcade/maze/drawMaze.js';

/**
 * Laberinto (Arcade): un explorador camina por encima de los bloques buscando la salida.
 * Tus piezas le construyen el camino; los fantasmas de energía le persiguen, tu pieza los
 * deshace al tocarlos y cada línea los disuelve todos.
 */
export default {
  id: 'maze',
  order: 24,
  name: 'Laberinto',
  description: 'Construye el camino a la salida',
  intro: 'Construye camino hasta la salida · las líneas disuelven fantasmas',
  icon: '⌘',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupMaze,
  onTick: tickMaze,
  resolveClear: clearMaze,
  drawLayer: drawMaze,
  progressLabel: 'Salidas',
  progress: (g) => String(g.stats.gates || 0),
};
