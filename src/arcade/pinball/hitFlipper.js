import { PINBALL } from './config.js';
import { flipperTip } from './flipperTip.js';
import { flipping } from './tickFlippers.js';

/**
 * Choque de la bola con un flipper (círculo contra segmento). Si el flipper está golpeando, la lanza
 * hacia arriba y hacia el centro; si no, rebota en él como en una rampa. Devuelve true si la tocó.
 */
export function hitFlipper(g, b, f) {
  const tip = flipperTip(f), dx = tip.x - f.hx, dy = tip.y - f.hy;
  const k = Math.max(0, Math.min(1, ((b.x - f.hx) * dx + (b.y - f.hy) * dy) / (dx * dx + dy * dy)));
  const px = f.hx + dx * k, py = f.hy + dy * k, d = Math.hypot(b.x - px, b.y - py), reach = PINBALL.radius + PINBALL.flipThick;
  if (d >= reach) return false;
  const nx = d ? (b.x - px) / d : 0, ny = d ? (b.y - py) / d : -1;
  b.x = px + nx * reach;
  b.y = py + ny * reach;
  if (flipping(f) && ny < 0.3) {
    const aim = -f.side * (0.1 + 0.12 * k), n = Math.hypot(aim, 1);
    b.vx = (aim / n) * PINBALL.flipSpeed;
    b.vy = (-1 / n) * PINBALL.flipSpeed;
    g.emit('flipHit', { x: b.x, y: b.y, side: f.side });
    return true;
  }
  const vn = b.vx * nx + b.vy * ny;
  if (vn < 0) { b.vx -= (1 + 0.55) * vn * nx; b.vy -= (1 + 0.55) * vn * ny; }
  return true;
}
