import { boardBase } from './boardBase.js';
import { roundRect } from '../../render/roundRect.js';

/** Fondo del tablero y su marco de luz, que brilla más tras una gran jugada. */
export function drawFrame(ctx, layout, dpr, glow, t) {
  const { board } = layout;
  const base = boardBase(layout, dpr);
  const p = base.pad;
  const hue = (t * 12) % 360;
  ctx.save();
  ctx.shadowColor = `hsla(${hue}, 90%, 65%, ${0.25 + glow * 0.5})`;
  ctx.shadowBlur = 24 + glow * 40;
  ctx.drawImage(base.canvas, board.x - p, board.y - p, board.s + p * 2, board.s + p * 2);
  ctx.restore();
  if (glow > 0.02) {
    ctx.strokeStyle = `hsla(${hue}, 95%, 70%, ${glow * 0.8})`; ctx.lineWidth = 2;
    roundRect(ctx, board.x - p, board.y - p, board.s + p * 2, board.s + p * 2, p * 1.4); ctx.stroke();
  }
}
