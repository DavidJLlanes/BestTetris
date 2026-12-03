import { HIDDEN, TOTAL, COLS } from '../../config/board.js';
import { fx } from '../../effects/state.js';
import { view } from '../../render/view.js';
import { modSprite } from './modSprite.js';

const modOf = (g) => { const m = new Map(); for (const c of g.custom.run.deck) if (c.mod) m.set(c.u, c.mod); return m; };

/** Mejoras de los bloques ya fijados (cristal, oro, brillo, neón), con las filas que bajan. */
export function drawMods(ctx, g) {
  const c = g.custom;
  if (!c.grid) return;
  const mods = modOf(g);
  if (!mods.size) return;
  const cell = view.cell, px = Math.round(cell * view.dpr);
  for (let y = HIDDEN; y < TOTAL; y++) {
    const py = (y - HIDDEN - (fx.rowOffsets[y] || 0)) * cell;
    for (let x = 0; x < COLS; x++) {
      const m = mods.get(c.grid[y][x]);
      if (m && g.board[y][x]) ctx.drawImage(modSprite(m, px), x * cell, py, cell, cell);
    }
  }
}

/** Dibujo de la mejora de la pieza que cae (gancho pieceOverlay de drawActive), o null. */
export function activeModSprite(g, px) {
  const card = g.custom.curCard;
  return card && card.mod ? modSprite(card.mod, px) : null;
}
