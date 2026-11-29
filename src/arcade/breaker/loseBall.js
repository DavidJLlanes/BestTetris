import { raiseGarbage } from '../../core/game/raiseGarbage.js';
import { RELAUNCH } from './launchBall.js';

/** Una bola ha tocado el suelo: si era la última, sube una fila de roca y se prepara otra. */
export function loseBall(g, b) {
  const c = g.custom;
  c.balls.splice(c.balls.indexOf(b), 1);
  g.stats.ballsLost = (g.stats.ballsLost || 0) + 1;
  g.emit('ballLost', { x: b.x, last: !c.balls.length });
  if (c.balls.length) return;
  c.relaunch = RELAUNCH;
  c.launchCol = 3 + Math.floor(g.random() * 4);
  if (!g.clearing) raiseGarbage(g, 1, g.random);
  else c.owedRows = (c.owedRows || 0) + 1; // durante una limpieza se sube al acabar
}
