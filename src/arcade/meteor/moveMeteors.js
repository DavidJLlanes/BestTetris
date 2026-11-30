import { COLS } from '../../config/board.js';
import { METEOR, fallSpeed } from './config.js';
import { touchesStack } from './touchesStack.js';
import { impactMeteor } from './impactMeteor.js';

/** Los meteoritos caen (rebotando de lado en las paredes) y los que llegan a la pila chocan. */
export function moveMeteors(g, dt) {
  const r = METEOR.radius, speed = fallSpeed(g.level);
  for (const m of [...g.custom.meteors]) {
    m.age += dt;
    m.vy = speed;
    m.x += m.vx * dt;
    m.y += m.vy * dt;
    if (m.x < r) { m.x = r; m.vx = Math.abs(m.vx); }
    if (m.x > COLS - r) { m.x = COLS - r; m.vx = -Math.abs(m.vx); }
    m.trail.unshift([m.x, m.y]);
    if (m.trail.length > METEOR.trail) m.trail.pop();
    const col = touchesStack(g, m);
    if (col >= 0) { impactMeteor(g, m, col); if (g.over) return; }
  }
}
