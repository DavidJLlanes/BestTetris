import { view } from '../../render/view.js';

/** Barra fina al pie del tablero que se va llenando hasta que sube la fila siguiente; parpadea al final. */
export function drawRiseBar(ctx, g, color, now, calm) {
  const c = g.custom;
  if (c.riseT == null || g.over) return;
  const cell = view.cell, w = cell * 10, k = 1 - Math.max(0, c.riseT) / c.riseEvery;
  const hurry = c.riseT < 1.5, blink = hurry && !calm ? 0.55 + 0.45 * Math.sin(now / 70) : 1;
  const y = cell * 20 - cell * 0.1;
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = color;
  ctx.fillRect(0, y, w, cell * 0.1);
  ctx.globalAlpha = 0.9 * blink;
  ctx.fillStyle = hurry ? '#ff5c7a' : color;
  ctx.shadowColor = ctx.fillStyle;
  ctx.shadowBlur = calm ? 0 : cell * 0.3;
  ctx.fillRect(0, y, w * k, cell * 0.1);
  ctx.restore();
}
