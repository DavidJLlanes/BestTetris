import { BREAKER } from './config.js';

/** Si la bola va casi en horizontal, la endereza un poco sin cambiar su velocidad. */
export function keepVertical(b) {
  const s = Math.hypot(b.vx, b.vy), min = s * BREAKER.minVertical;
  if (Math.abs(b.vy) >= min) return;
  b.vy = (b.vy < 0 ? -1 : 1) * min;
  b.vx = Math.sign(b.vx || 1) * Math.sqrt(s * s - min * min);
}
