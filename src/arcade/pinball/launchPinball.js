import { HIDDEN } from '../../config/board.js';

/** Bola nueva: cae desde arriba por un lado con un empujoncito hacia su pared (nunca directa al desagüe). */
export function launchPinball(g) {
  const c = g.custom, x = c.dropX;
  const vx = (x < 5 ? -1 : 1) * (0.3 + g.random() * 0.8);
  c.ball = { x, y: HIDDEN + 0.6, vx, vy: 1, trail: [], age: 0 };
  g.emit('pinLaunch', { x, y: HIDDEN + 0.6 });
}
