import { dropBlock } from '../shared/dropBlock.js';
import { cutSnake } from './cutSnake.js';
import { spawnAstro } from './spawnAstro.js';

/**
 * Astros que se apagan sin que la serpiente llegue (encerrados o lejos): caen como un bloque de
 * roca en su columna y sale otro. Así no basta con ignorarla: hay que dejarle camino.
 */
export function expireAstros(g) {
  const c = g.custom;
  for (const a of c.astros.filter((o) => o.age >= o.life)) {
    c.astros = c.astros.filter((o) => o !== a);
    const y = dropBlock(g, a.x, 'G');
    g.stats.astrosLost = (g.stats.astrosLost || 0) + 1;
    g.emit('astroExpire', { x: a.x, y: a.y, at: y });
    if (g.over) return;
    if (y >= 0) cutSnake(g, null, [[a.x, y]]); // si cae sobre la serpiente, la corta (o la apaga)
    if (g.over) return;
    spawnAstro(g);
  }
}
