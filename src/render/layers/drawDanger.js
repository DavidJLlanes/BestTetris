import { HIDDEN } from '../../config/board.js';
import { highestRow } from '../../core/board/highestRow.js';
import { view } from '../view.js';
import { fx } from '../../effects/state.js';
import { app } from '../../app/state.js';

const DANGER_ROWS = 6;

/** Tinte rojo que late cuando la pila se acerca al techo. */
export function drawDanger(ctx, g, now) {
  const level = Math.max(0, (HIDDEN + DANGER_ROWS - highestRow(g.board)) / DANGER_ROWS);
  // Peligro 0..1 para que la pieza en juego tiemble levemente (no con «Reducir efectos» ni sin temblor)
  fx.danger = g.over || app.settings.calm || !app.settings.shake ? 0 : Math.min(1, level);
  if (!level || g.over) return;
  ctx.fillStyle = `rgba(255,40,90,${0.09 * level * (0.6 + 0.4 * Math.sin(now / 160))})`;
  ctx.fillRect(0, 0, view.width, view.height);
}
