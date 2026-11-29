import { HIDDEN } from '../../config/board.js';
import { INVASION } from './config.js';
import { invaderPos } from './invaderPos.js';
import { killDrone } from './killDrone.js';

/** Los rayos suben; el primero que toca un dron lo derriba y se apaga. */
export function tickShots(g, dt) {
  const c = g.custom, f = c.fleet, reach = INVASION.size / 2 + 0.12;
  c.cooldown = Math.max(0, c.cooldown - dt);
  for (const s of c.shots) {
    s.y -= INVASION.shotSpeed * dt;
    s.t += dt;
    if (!f) continue;
    const hit = f.drones.find((d) => {
      if (!d.alive) return false;
      const p = invaderPos(f, d);
      return Math.abs(p.x - s.x) < reach && s.y < p.y + reach && s.y > p.y - reach - INVASION.shotSpeed * dt;
    });
    if (hit) { killDrone(g, hit); s.dead = true; }
  }
  c.shots = c.shots.filter((s) => !s.dead && s.y > HIDDEN - 1);
}
