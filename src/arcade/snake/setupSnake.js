import { SNAKE } from './config.js';
import { newSnake } from './newSnake.js';
import { spawnAstro } from './spawnAstro.js';

/** Estado inicial de Serpiente estelar: la serpiente arriba y dos astros esperando. */
export function setupSnake(g) {
  Object.assign(g.custom, { snake: null, astros: [], grow: 0, wait: 0, wreck: null, seenLines: 0, owedRows: 0 });
  Object.assign(g.stats, { astros: 0, snakeMax: SNAKE.startLen, crashes: 0 });
  g.custom.snake = newSnake(g);
  for (let i = 0; i < SNAKE.astros; i++) spawnAstro(g);
}
