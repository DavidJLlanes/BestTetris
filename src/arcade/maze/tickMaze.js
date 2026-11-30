import { linesDelta } from '../shared/linesDelta.js';
import { mazeStep, maxGhosts, MAZE } from './config.js';
import { burstGhosts } from './burstGhosts.js';
import { settleExplorer } from './settleExplorer.js';
import { stepExplorer } from './stepExplorer.js';
import { reachGate } from './reachGate.js';
import { spawnGhost } from './spawnGhost.js';
import { moveGhosts } from './moveGhosts.js';
import { hitGhosts } from './hitGhosts.js';
import { easeExplorer } from './easeExplorer.js';
import { exitSealed } from './exitSealed.js';
import { placeExit } from './placeExit.js';

/** Un paso de Laberinto: las líneas disuelven fantasmas, el explorador avanza y los fantasmas le persiguen. */
export function tickMaze(g, dt) {
  const c = g.custom, e = c.explorer, step = mazeStep(g);
  if (linesDelta(g) > 0) burstGhosts(g, 'line');
  if (c.exit) c.exit.age += dt;
  e.hurt = Math.max(0, e.hurt - dt);
  easeExplorer(e, dt, step);
  if (g.clearing) return;
  settleExplorer(g);
  if (c.rest > 0) { c.rest -= dt; return; }
  c.stepT += dt;
  if (c.stepT >= step) {
    c.stepT -= step;
    if (stepExplorer(g)) { reachGate(g); return; }
    // Salida encerrada por huecos tapados: tras un respiro se abre en otro sitio (si no, el explorador esperaría para siempre)
    c.sealedT = !c.reachable && exitSealed(g) ? (c.sealedT || 0) + step : 0;
    if (c.sealedT >= MAZE.sealedMove) { placeExit(g); g.emit('exitMove', {}); }
  }
  c.ghostTimer -= dt;
  if (c.ghostTimer <= 0) {
    c.ghostTimer = Math.max(MAZE.ghostEveryMin, MAZE.ghostEvery - (g.stats.gates || 0) * 0.6);
    if (c.ghosts.length < maxGhosts(g.stats.gates || 0)) spawnGhost(g);
  }
  moveGhosts(g, dt);
  hitGhosts(g);
}
