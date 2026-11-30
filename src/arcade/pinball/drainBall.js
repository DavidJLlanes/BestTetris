import { raiseWith } from '../shared/raiseWith.js';
import { PINBALL } from './config.js';

/** La bola se cuela hasta el fondo: se pierde, sube una fila de basura y sale otra al rato. */
export function drainBall(g) {
  const c = g.custom, b = c.ball;
  c.ball = null;
  c.relaunch = PINBALL.relaunch;
  c.dropX = 2.5 + g.random() * 5;
  g.stats.drains = (g.stats.drains || 0) + 1;
  g.emit('pinDrain', { x: b.x });
  raiseWith(g, 1, () => {});
}
