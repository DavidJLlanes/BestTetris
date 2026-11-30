import { setupSnake } from '../../arcade/snake/setupSnake.js';
import { tickSnake } from '../../arcade/snake/tickSnake.js';
import { cutSnake } from '../../arcade/snake/cutSnake.js';
import { clearSnake } from '../../arcade/snake/clearSnake.js';
import { drawSnake } from '../../arcade/snake/drawSnake.js';

/**
 * Serpiente estelar (Arcade): una serpiente de luz recorre el tablero comiendo astros.
 * Las piezas le hacen de paredes, cada línea la alarga y cuanto más larga, más puntos da cada astro.
 * Si la encierras o la aplastas, se apaga y sube una fila de roca.
 */
export default {
  id: 'snake',
  order: 23,
  name: 'Serpiente estelar',
  description: 'Tus piezas son sus paredes',
  intro: 'Que coma astros · el que se apaga cae como roca · no la encierres',
  icon: '∿',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupSnake,
  onTick: tickSnake,
  onLock: cutSnake,
  resolveClear: clearSnake,
  drawLayer: drawSnake,
  progressLabel: 'Largo',
  progress: (g) => String(g.custom.snake ? g.custom.snake.body.length : 0),
};
