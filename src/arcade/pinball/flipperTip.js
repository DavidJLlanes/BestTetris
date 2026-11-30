import { PINBALL } from './config.js';

/** Punta del flipper según su ángulo (los dos apuntan hacia el centro del tablero). */
export function flipperTip(f) {
  const L = PINBALL.flipLength;
  return { x: f.hx - f.side * Math.cos(f.a) * L, y: f.hy + Math.sin(f.a) * L };
}
