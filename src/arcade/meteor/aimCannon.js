import { COLS } from '../../config/board.js';
import { pieceCenter } from '../shared/pieceCenter.js';
import { stackTop } from '../shared/stackTop.js';
import { METEOR } from './config.js';

/** El cañón corre por encima de la pila siguiendo el centro de la pieza: moverla es apuntar. */
export function aimCannon(g, dt) {
  const k = g.custom.cannon;
  if (g.cur) k.aim = pieceCenter(g.cur).x;
  if (k.aim == null) return;
  k.x += (k.aim - k.x) * Math.min(1, dt * METEOR.follow);
  const top = stackTop(g.board, Math.max(0, Math.min(COLS - 1, Math.floor(k.x))));
  k.y += (top - k.y) * Math.min(1, dt * METEOR.follow);
  k.cool = Math.max(0, k.cool - dt);
  k.kick = Math.max(0, k.kick - dt * 6);
}
