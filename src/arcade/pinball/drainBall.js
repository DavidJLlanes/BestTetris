import { HIDDEN } from '../../config/board.js';
import { raiseWith } from '../shared/raiseWith.js';
import { PINBALL } from './config.js';

/**
 * La bola cae en el desagüe (o hasta el fondo): se pierde, sube basura (una fila más cada
 * drainRowsEvery niveles) y sale otra al rato por un lado, nunca directa al desagüe.
 */
export function drainBall(g) {
  const c = g.custom, b = c.ball, rows = 1 + Math.floor((g.level - 1) / PINBALL.drainRowsEvery);
  c.ball = null;
  c.relaunch = PINBALL.relaunch;
  c.dropX = g.random() < 0.5 ? 1 + g.random() * 1.6 : 7.4 + g.random() * 1.6;
  g.stats.drains = (g.stats.drains || 0) + 1;
  g.emit('pinDrain', { x: b.x, y: b.y - HIDDEN, rows });
  raiseWith(g, rows, () => {});
}
