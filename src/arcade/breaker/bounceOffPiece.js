import { pieceCenter } from '../shared/pieceCenter.js';
import { ballSpeed } from './ballSpeed.js';
import { aimBall } from './aimBall.js';

/** La pieza hace de pala: según dónde la toque, la bola sale más o menos inclinada (como una raqueta). */
export function bounceOffPiece(g, b) {
  const c = pieceCenter(g.cur);
  const off = Math.max(-1, Math.min(1, (b.x - c.x) / 2));
  aimBall(b, ballSpeed(g) * 1.04, off * 1.05, true);
}
