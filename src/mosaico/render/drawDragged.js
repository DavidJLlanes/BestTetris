import { drawPieceAt } from './drawPieceAt.js';

/** La pieza que se arrastra: crece del tamaño de la bandeja al del tablero y flota con sombra. */
export function drawDragged(ctx, dpr, layout, drag) {
  if (!drag) return;
  const o = dragOrigin(layout, drag);
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, .55)'; ctx.shadowBlur = o.s * 0.6; ctx.shadowOffsetY = o.s * 0.25;
  drawPieceAt(ctx, dpr, drag.piece, o.x, o.y, o.s);
  ctx.restore();
}

/** Esquina y lado de casilla de la pieza arrastrada, según el dedo o el ratón. */
export function dragOrigin(layout, drag) {
  const s = layout.trayCell + (layout.cell - layout.trayCell) * drag.lift;
  const p = drag.piece;
  const lift = drag.touch ? layout.cell * (0.9 + p.h * 0.5) * drag.lift : (p.h * s) / 2; // en táctil la pieza va por encima del dedo
  return { x: drag.x - (p.w * s) / 2, y: drag.y - lift - (drag.touch ? (p.h * s) / 2 : 0), s };
}
