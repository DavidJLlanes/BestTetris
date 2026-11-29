import { INVASION } from './config.js';
import { invaderPos } from './invaderPos.js';

/** Derriba un dron: puntos (más arriba, más valen) y aviso para la explosión. */
export function killDrone(g, d, by = 'shot') {
  const f = g.custom.fleet, p = invaderPos(f, d);
  d.alive = false;
  const points = INVASION.killPoints * (3 - d.kind) * g.level;
  g.score += points;
  g.stats.drones = (g.stats.drones || 0) + 1;
  g.emit('droneDown', { x: p.x, y: p.y, kind: d.kind, points, by });
}
