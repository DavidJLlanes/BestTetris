import { MAZE } from './config.js';
import { placeExit } from './placeExit.js';

/** El explorador encuentra la salida: puntos, recupera una vida, los fantasmas se disuelven y se abre otra. */
export function reachGate(g) {
  const c = g.custom, gate = (g.stats.gates || 0) + 1, at = c.exit;
  const points = MAZE.gatePoints * gate * g.level;
  g.score += points;
  g.stats.gates = gate;
  c.lives = Math.min(MAZE.lives, c.lives + 1);
  g.emit('gateReach', { x: at.x, y: at.y, points, gate, ghosts: c.ghosts.map((h) => ({ x: h.x, y: h.y })) });
  c.ghosts = [];
  c.ghostTimer = Math.max(MAZE.ghostEveryMin, MAZE.ghostEvery - gate * 0.6);
  c.rest = 0.9;
  placeExit(g);
}
