import { BREAKER } from './config.js';

/** Da a la bola su velocidad con un ángulo desde la vertical (radianes; negativo = izquierda), hacia arriba o abajo. */
export function aimBall(b, speed, angle, up = true) {
  const max = Math.acos(BREAKER.minVertical);
  const a = Math.max(-max, Math.min(max, angle));
  b.vx = Math.sin(a) * speed;
  b.vy = Math.cos(a) * speed * (up ? -1 : 1);
}
