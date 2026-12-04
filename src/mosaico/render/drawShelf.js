import { roundRect } from '../../render/roundRect.js';

/** Repisa de la bandeja: un cristal tenue detrás de cada hueco, para que la bandeja se lea como tal. */
export function drawShelf(ctx, layout) {
  ctx.save();
  layout.slots.forEach((r) => {
    const m = Math.min(r.w, r.h) * 0.06, x = r.x + m, y = r.y + m, w = r.w - m * 2, h = r.h - m * 2;
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, 'rgba(40, 30, 96, .45)'); g.addColorStop(1, 'rgba(14, 10, 40, .55)');
    ctx.fillStyle = g; roundRect(ctx, x, y, w, h, Math.min(22, h * 0.16)); ctx.fill();
    ctx.strokeStyle = 'rgba(190, 180, 255, .12)'; ctx.lineWidth = 1; ctx.stroke();
  });
  ctx.restore();
}
