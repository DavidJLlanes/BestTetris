import { COLS, HIDDEN, TOTAL } from '../../config/board.js';
import { PINBALL, gravityFor, drainWidth } from './config.js';
import { touchCell } from './touchCell.js';
import { hitFlipper } from './hitFlipper.js';

const STEP = 0.1; // la bola avanza a saltitos de este tamaño: nunca atraviesa un bloque

/** Rebote contra un bloque o la pieza en un eje: conserva parte de la velocidad y nunca se queda muerta. */
function bounce(v, kick, side) {
  const out = -v * PINBALL.bounce;
  return Math.sign(out || -Math.sign(v) || -1) * Math.max(Math.abs(out), side ? PINBALL.sideKick : kick);
}

/**
 * Mueve la bola dt segundos con gravedad, paredes, techo, flippers, bloques y pieza.
 * onHit(celda) se llama al chocar con un bloque de la pila o de la pieza en juego. Devuelve 'lost' si toca
 * el fondo o si cae sobre la pila en el desagüe del centro.
 */
export function stepPinball(g, b, dt, pieceSet, onHit) {
  const r = PINBALL.radius, grav = gravityFor(g.level), drain = drainWidth(g.level) / 2;
  b.vy += grav * dt;
  const s = Math.hypot(b.vx, b.vy);
  if (s > PINBALL.maxSpeed) { b.vx *= PINBALL.maxSpeed / s; b.vy *= PINBALL.maxSpeed / s; }
  const n = Math.max(1, Math.ceil((Math.hypot(b.vx, b.vy) * dt) / STEP)), h = dt / n;
  for (let i = 0; i < n; i++) {
    b.x += b.vx * h;
    if (b.x < r) { b.x = r; b.vx = Math.abs(b.vx) * 0.9; }
    if (b.x > COLS - r) { b.x = COLS - r; b.vx = -Math.abs(b.vx) * 0.9; }
    let hit = touchCell(g, b, pieceSet);
    if (hit) { b.x -= b.vx * h; b.vx = bounce(b.vx, 0, true); onHit(hit); }
    b.y += b.vy * h;
    if (b.y < HIDDEN + r) { b.y = HIDDEN + r; b.vy = Math.abs(b.vy) * 0.9; }
    if (b.y > TOTAL - r) return 'lost';
    hit = touchCell(g, b, pieceSet);
    if (hit) {
      const down = b.vy > 0;
      if (down && !hit.piece && Math.abs(b.x - COLS / 2) < drain) return 'lost';
      b.y -= b.vy * h;
      b.vy = down ? -Math.max(Math.abs(b.vy) * PINBALL.bounce, hit.piece ? PINBALL.pieceKick : PINBALL.bumperKick) : Math.abs(b.vy) * PINBALL.bounce;
      if (down) b.vx += (g.random() - 0.5) * PINBALL.nudge; // cada golpe la desvía un poco: recorre la mesa
      onHit(hit);
    }
    for (const f of g.custom.flippers) hitFlipper(g, b, f);
  }
  return null;
}
