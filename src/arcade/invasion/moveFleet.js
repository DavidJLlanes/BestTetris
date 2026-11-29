import { INVASION } from './config.js';
import { aliveDrones } from './aliveDrones.js';

/** La flota avanza de lado; al tocar un borde baja un poco y cambia de sentido. Va más rápida con menos drones. */
export function moveFleet(g, dt) {
  const f = g.custom.fleet, alive = aliveDrones(f);
  if (!alive.length) return;
  f.t += dt;
  if (f.y < INVASION.startY) { f.y = Math.min(INVASION.startY, f.y + dt * 2.2); return; } // entrada desde arriba
  const thin = 1 + (1 - alive.length / f.drones.length) * 1.2;
  const speed = (INVASION.speed + INVASION.speedPerWave * (g.custom.wave - 1)) * thin;
  f.x += f.dir * speed * dt;
  const minC = Math.min(...alive.map((d) => d.c)), maxC = Math.max(...alive.map((d) => d.c));
  const left = f.x + minC * INVASION.gapX, right = f.x + maxC * INVASION.gapX + 1;
  if ((f.dir < 0 && left <= 0) || (f.dir > 0 && right >= 10)) {
    f.x += f.dir < 0 ? -left : 10 - right;
    f.dir = -f.dir;
    f.y += INVASION.stepDown;
    g.emit('fleetStep', {});
  }
}
