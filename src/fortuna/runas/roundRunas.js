import { createPiece } from '../../core/pieces/createPiece.js';
import { collides } from '../../core/pieces/collides.js';
import { removeRows } from '../../core/board/removeRows.js';
import { extendRound } from './extendRound.js';
import { drawRaw } from './drawRaw.js';

/** Runas que se usan durante la ronda: use(g) devuelve true si se ha podido. */
export default [
  { id: 'varita', name: 'Varita', desc: 'La pieza que cae se convierte en una barra', icon: 'column', color: '#46e6ff',
    use: (g) => {
      if (!g.cur || g.cur.type === 'I') return false;
      const p = createPiece('I');
      p.y = Math.max(p.y, g.cur.y - 1);
      if (collides(g.board, p)) return false;
      g.cur = p; g.lockTimer = 0;
      return true;
    } },
  { id: 'reloj', name: 'Reloj rúnico', desc: '+4 piezas en esta ronda', icon: 'hourglass', color: '#ffd34f',
    use: (g) => { extendRound(g, 4, drawRaw); return true; } },
  { id: 'derribo', name: 'Derribo', desc: 'Borra las 2 filas de abajo del todo (sin puntos)', icon: 'rubble', color: '#ff9d4f',
    use: (g) => {
      const last = g.board.length - 1, rows = [last - 1, last];
      if (!g.board[last].some(Boolean)) return false;
      g.board = removeRows(g.board, rows).board;
      g.custom.grid = removeRows(g.custom.grid, rows).board;
      return true;
    } },
  { id: 'eco', name: 'Eco rúnico', desc: 'Tu próxima jugada: ×3 mult', icon: 'echo', color: '#9fe8ff',
    use: (g) => { g.custom.boost.x *= 3; return true; } },
  { id: 'hoguera', name: 'Hoguera', desc: '+10 mult en todas las jugadas de esta ronda', icon: 'flame', color: '#ff5c7a',
    use: (g) => { g.custom.boost.round += 10; return true; } },
].map((r) => ({ ...r, when: 'round' }));
