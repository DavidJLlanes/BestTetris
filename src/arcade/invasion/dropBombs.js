import { INVASION } from './config.js';
import { aliveDrones } from './aliveDrones.js';
import { invaderPos } from './invaderPos.js';

/** De vez en cuando, un dron de la primera línea suelta una bomba. */
export function dropBombs(g, dt) {
  const c = g.custom, f = c.fleet;
  if (!f || f.y < INVASION.startY) return;
  c.bombTimer -= dt;
  if (c.bombTimer > 0) return;
  c.bombTimer = Math.max(INVASION.bombMin, INVASION.bombEvery - INVASION.bombPerWave * (c.wave - 1)) * (0.7 + g.random() * 0.6);
  const alive = aliveDrones(f);
  if (!alive.length) return;
  const front = alive.filter((d) => !alive.some((o) => o.c === d.c && o.r > d.r)); // los de abajo de cada columna
  const d = front[Math.floor(g.random() * front.length)], p = invaderPos(f, d);
  c.bombs.push({ x: p.x, y: p.y + 0.4, t: 0 });
  g.emit('bombDrop', { x: p.x, y: p.y });
}
