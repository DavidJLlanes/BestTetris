import { routeDots } from '../shared/routeDots.js';
import { drawExit } from './drawExit.js';
import { drawExplorer } from './drawExplorer.js';
import { drawGhosts } from './drawGhosts.js';
import { drawLives } from './drawLives.js';

/** Capa de Laberinto: camino previsto, salida, explorador, fantasmas y vidas. */
export function drawMaze(ctx, g, now, settings = {}) {
  const c = g.custom;
  if (!c.explorer) return;
  if (!g.over) routeDots(ctx, c.route, c.reachable ? '#3dffb0' : '#ffd34f', now, 16);
  drawExit(ctx, c.exit, now, settings.calm, c.reachable);
  drawExplorer(ctx, c.explorer, now, settings.calm);
  drawGhosts(ctx, c.ghosts, c.explorer, now, settings.calm);
  drawLives(ctx, c.lives);
}
