import { MAZE } from './config.js';
import { seedMaze } from './seedMaze.js';

/** Estado inicial de Laberinto: pasarelas al fondo, explorador, salida, vidas y ningún fantasma aún. */
export function setupMaze(g) {
  Object.assign(g.custom, { ghosts: [], lives: MAZE.lives, ghostTimer: MAZE.ghostFirst, route: null, reachable: false, stepT: 0, rest: 0, seenLines: 0 });
  Object.assign(g.stats, { gates: 0, ghosts: 0 });
  seedMaze(g);
}
