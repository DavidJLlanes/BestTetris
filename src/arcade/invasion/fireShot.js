import { INVASION } from './config.js';
import { pieceCenter } from '../shared/pieceCenter.js';

/** Al girar, la pieza dispara un rayo hacia arriba desde su centro (aunque no quepa para girar). */
export function fireShot(g, p) {
  const c = g.custom;
  if (c.cooldown > 0 || !c.fleet) return;
  c.cooldown = INVASION.shotCooldown;
  const at = pieceCenter(p);
  c.shots.push({ x: at.x, y: at.top, t: 0 });
  g.stats.shots = (g.stats.shots || 0) + 1;
  g.emit('shot', { x: at.x, y: at.top });
}
