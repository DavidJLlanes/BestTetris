import { HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { ballSpeed } from './ballSpeed.js';
import { aimBall } from './aimBall.js';
import { BREAKER } from './config.js';

/** Saca una bola nueva desde encima de la pila, por el centro, hacia arriba con algo de ángulo. */
export function launchBall(g, x = null) {
  const col = x ?? 3 + Math.floor(g.random() * 4);
  const y = Math.max(HIDDEN + 2, stackTop(g.board, col) - 1.5);
  const b = { x: col + 0.5, y, vx: 0, vy: 0, trail: [], age: 0 };
  aimBall(b, ballSpeed(g), (g.random() - 0.5) * 1.2, true);
  g.custom.balls.push(b);
  g.emit('ballLaunch', { x: b.x, y: b.y });
  return b;
}

export const RELAUNCH = BREAKER.relaunch;
