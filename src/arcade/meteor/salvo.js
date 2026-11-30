import { linesDelta } from '../shared/linesDelta.js';
import { METEOR } from './config.js';
import { shootMeteor } from './shootMeteor.js';

/** Cada línea hecha es una ráfaga: derriba un meteorito por línea, empezando por los más bajos. */
export function salvo(g) {
  const n = linesDelta(g);
  if (n <= 0) return;
  const c = g.custom, targets = [...c.meteors].sort((a, b) => b.y - a.y).slice(0, n);
  if (!targets.length) return;
  for (const m of targets) shootMeteor(g, m, c.cannon.x, METEOR.salvoPoints * g.level * n, true);
  c.cannon.kick = 1;
  g.emit('meteorSalvo', { count: targets.length });
}
