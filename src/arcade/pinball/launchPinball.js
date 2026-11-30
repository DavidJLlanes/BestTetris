import { HIDDEN } from '../../config/board.js';

/** Bola nueva: cae desde arriba con un empujoncito de lado, como si entrara por el lanzador. */
export function launchPinball(g) {
  const c = g.custom, x = c.dropX;
  c.ball = { x, y: HIDDEN + 0.6, vx: (g.random() - 0.5) * 4, vy: 1, trail: [], age: 0 };
  g.emit('pinLaunch', { x, y: HIDDEN + 0.6 });
}
