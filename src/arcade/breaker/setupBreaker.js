import { seedWall } from './seedWall.js';
import { BREAKER } from './config.js';

/** Estado inicial de Rompemuros: el muro de colores y la primera bola esperando a salir. */
export function setupBreaker(g) {
  seedWall(g);
  Object.assign(g.custom, { balls: [], relaunch: BREAKER.relaunch * 0.6, owedRows: 0, seenLines: 0, launchCol: 4 });
}
