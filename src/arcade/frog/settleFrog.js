import { standOn } from './standOn.js';
import { startHop } from './startHop.js';

/**
 * La rana parada sigue a lo que pisa. Si se queda sin apoyo cae a la pila; si un bloque cae
 * donde estaba, se sube encima. Devuelve true si ha empezado a caer.
 */
export function settleFrog(g) {
  const f = g.custom.frog;
  let s = standOn(g, f);
  if (!s) { f.on = { kind: 'ground' }; s = standOn(g, f); }
  if (f.on.kind === 'ground' && s.y > f.y + 0.01) { startHop(g, { kind: 'fall', x: s.x, y: s.y }); return true; }
  if (f.on.kind === 'ground' && s.y < f.y - 0.01) g.emit('frogBump', { x: s.x, y: s.y });
  f.x = s.x; f.y = s.y;
  return false;
}
