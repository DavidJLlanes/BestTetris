import { roundRect } from '../../render/roundRect.js';
import { drawPieceAt } from './drawPieceAt.js';
import { slotOrigin } from './slotOrigin.js';
import { fitsAnywhere } from '../core/board/fitsAnywhere.js';
import { fx } from '../fx/state.js';
import { FX_TIME } from '../fx/updateFx.js';
import { easeOutCubic } from '../../util/easing.js';
import { COLORS } from '../../config/colors.js';

/** Bandeja: las piezas que quedan; la que no cabe en ningún sitio se apaga; la elegida con teclado o mando lleva aro. */
export function drawTray(ctx, dpr, game, layout, drag, cursor) {
  game.tray.forEach((piece, slot) => {
    const r = layout.slots[slot];
    if (cursor.on && cursor.slot === slot) {
      ctx.save(); ctx.strokeStyle = 'rgba(70, 230, 255, .85)'; ctx.lineWidth = 2; ctx.shadowColor = '#46e6ff'; ctx.shadowBlur = 14;
      roundRect(ctx, r.x + 6, r.y + 6, r.w - 12, r.h - 12, 14); ctx.stroke(); ctx.restore();
    }
    if (!piece || (drag && drag.slot === slot) || (fx.back && fx.back.slot === slot)) return;
    const o = slotOrigin(layout, slot, piece);
    const fits = fitsAnywhere(game.grid, game.size, piece);
    const wanted = fits && game.goals.some((g) => g.kind === 'color' && g.color === piece.color);
    ctx.save();
    if (fx.spin && fx.spin.slot === slot) { // recién girada: llega dando el último cuarto de vuelta
      const k = 1 - easeOutCubic(Math.min(1, fx.spin.t / FX_TIME.SPIN)), mx = o.x + (piece.w * o.s) / 2, my = o.y + (piece.h * o.s) / 2;
      ctx.translate(mx, my); ctx.rotate(-k * Math.PI / 2); ctx.translate(-mx, -my);
    }
    if (wanted) { ctx.shadowColor = COLORS[piece.color][0]; ctx.shadowBlur = o.s * 0.9; }
    drawPieceAt(ctx, dpr, piece, o.x, o.y, o.s, fits ? 1 : 0.28, fits ? piece.color : 'X');
    ctx.restore();
  });
  const b = fx.back;
  if (b && game.tray[b.slot]) {
    const o = slotOrigin(layout, b.slot, b.piece), k = easeOutCubic(Math.min(1, b.t / FX_TIME.BACK));
    drawPieceAt(ctx, dpr, b.piece, b.x + (o.x - b.x) * k, b.y + (o.y - b.y) * k, b.s + (o.s - b.s) * k);
  }
}
