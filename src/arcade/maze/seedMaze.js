import { TOTAL } from '../../config/board.js';
import { findPath } from '../shared/findPath.js';
import { stackTop } from '../shared/stackTop.js';
import { MAZE } from './config.js';
import { carveMaze } from './carveMaze.js';
import { routeTo, walkSteps } from './routeTo.js';

/**
 * Primer laberinto: pasarelas al fondo, el explorador en una esquina y la salida en el punto más
 * lejano. Se rompen un par de tramos del camino que tengan el cielo libre encima, para que los
 * arregles con tus piezas.
 */
export function seedMaze(g) {
  carveMaze(g, MAZE.mazeRows);
  const c = g.custom, start = { x: 0, y: TOTAL - 1 };
  const far = findPath(start, walkSteps(g), () => false, (n) => -(Math.abs(n.x - start.x) * 1.2 + Math.abs(n.y - start.y)), 400);
  const end = far.path[far.path.length - 1] || { x: 8, y: TOTAL - MAZE.mazeRows };
  c.explorer = { x: start.x, y: start.y, rx: start.x, ry: start.y, face: 1, hurt: 0, idle: 0 };
  c.exit = { x: end.x, y: end.y, age: 0 };
  const route = routeTo(g, start, c.exit).path;
  const open = route.filter((p, i) => i > 1 && i < route.length - 2 && stackTop(g.board, p.x) === p.y);
  for (let i = 0; i < MAZE.gaps && open.length; i++) {
    const p = open.splice(Math.floor(g.random() * open.length), 1)[0];
    g.board[p.y][p.x] = null;
  }
}
