import { COLS, HIDDEN, TOTAL } from '../../config/board.js';
import { BREAKER } from './config.js';
import { touching } from './touching.js';

const STEP = 0.12; // la bola avanza a saltitos de este tamaño: nunca atraviesa un bloque

/**
 * Mueve una bola dt segundos con rebotes en paredes, techo, pila y pieza.
 * onHit(celda, eje) se llama en cada choque con un bloque o la pieza. Devuelve 'lost' si toca el suelo.
 */
export function stepBall(g, b, dt, pieceSet, onHit) {
  const r = BREAKER.radius;
  const n = Math.max(1, Math.ceil((Math.hypot(b.vx, b.vy) * dt) / STEP)), h = dt / n;
  for (let i = 0; i < n; i++) {
    b.x += b.vx * h;
    if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx); onHit(null, 'wall'); }
    if (b.x > COLS - r) { b.x = COLS - r; b.vx = -Math.abs(b.vx); onHit(null, 'wall'); }
    let hit = touching(g, b, pieceSet);
    if (hit) { b.x -= b.vx * h; b.vx = -b.vx; onHit(hit, 'x'); }
    b.y += b.vy * h;
    if (b.y < HIDDEN + r) { b.y = HIDDEN + r; b.vy = Math.abs(b.vy); onHit(null, 'wall'); }
    if (b.y > TOTAL - r) return 'lost';
    hit = touching(g, b, pieceSet);
    if (hit) { const down = b.vy > 0; b.y -= b.vy * h; b.vy = -b.vy; onHit(hit, 'y', down); }
  }
  return null;
}
