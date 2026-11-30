import { SNAKE } from './config.js';
import { raiseSnake } from './raiseSnake.js';

/** La serpiente queda encerrada o la aplasta una pieza: se apaga, sube roca (una fila más cada 5 niveles) y nace otra más corta. */
export function crashSnake(g) {
  const c = g.custom, s = c.snake;
  g.stats.crashes = (g.stats.crashes || 0) + 1;
  c.wreck = { cells: s.body.map((p) => p.slice()), t: 0 };
  c.snake = null;
  c.grow = 0;
  c.wait = SNAKE.respawn;
  g.emit('snakeCrash', { cells: c.wreck.cells, len: s.body.length });
  raiseSnake(g, 1 + Math.floor((g.level - 1) / 5)); // más filas en niveles altos
}
