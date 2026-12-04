import { COLORS } from '../../config/colors.js';
import { fx } from '../fx/state.js';
import { FX_TIME } from '../fx/updateFx.js';

/** Haces de luz que recorren las filas y columnas limpiadas. */
export function drawBands(ctx, layout) {
  const { board, cell } = layout;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const b of fx.bands) {
    const k = b.t / FX_TIME.BAND, a = (1 - k) * 0.85;
    const w = cell * (1 + k * 0.8);
    const g = b.row ? ctx.createLinearGradient(0, board.y + (b.k + 0.5) * cell - w / 2, 0, board.y + (b.k + 0.5) * cell + w / 2)
      : ctx.createLinearGradient(board.x + (b.k + 0.5) * cell - w / 2, 0, board.x + (b.k + 0.5) * cell + w / 2, 0);
    const c = COLORS[b.color][0];
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, c); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = a; ctx.fillStyle = g;
    if (b.row) ctx.fillRect(board.x - cell * 0.3, board.y + (b.k + 0.5) * cell - w / 2, board.s + cell * 0.6, w);
    else ctx.fillRect(board.x + (b.k + 0.5) * cell - w / 2, board.y - cell * 0.3, w, board.s + cell * 0.6);
  }
  ctx.restore();
}
