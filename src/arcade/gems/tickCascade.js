import { settleLock } from '../../core/game/settleLock.js';
import { GEMS } from './config.js';
import { popGroups } from './popGroups.js';
import { startPop } from './startPop.js';

/** Avanza la cascada: brillo → estallido → caída → ¿otro grupo? (cadena) → líneas y pieza siguiente. */
export function tickCascade(g, dt) {
  const cas = g.custom.cascade;
  if (!cas) return;
  cas.t += dt;
  if (cas.phase === 'pop' && cas.t >= GEMS.popTime) { popGroups(g); return; }
  if (cas.phase !== 'fall') return;
  const longest = cas.falls.length ? GEMS.fallTime : 0.08;
  if (cas.t < longest) return;
  g.board = cas.target;
  if (cas.falls.length) g.emit('gemLand', { falls: cas.falls.length });
  g.custom.cascade = null;
  if (startPop(g, cas.chain + 1, cas.tspin)) return;
  settleLock(g, cas.tspin);
}
