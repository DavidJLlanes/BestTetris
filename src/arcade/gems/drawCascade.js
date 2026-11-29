import { HIDDEN } from '../../config/board.js';
import { view } from '../../render/view.js';
import { gemSprite } from '../../render/sprites/gemSprite.js';
import { roundRect } from '../../render/roundRect.js';
import { GEMS } from './config.js';

/** Brillo de los grupos a punto de estallar y gemas cayendo en la cascada. */
export function drawCascade(ctx, g, now, settings = {}) {
  const cas = g.custom.cascade;
  if (!cas) return;
  const cell = view.cell;
  if (cas.phase === 'pop') {
    const k = cas.t / GEMS.popTime;
    const flash = settings.calm ? 0.35 : 0.25 + 0.45 * Math.abs(Math.sin(k * Math.PI * 3));
    ctx.fillStyle = '#ffffff';
    for (const group of cas.groups) for (const [x, y] of group) {
      if (y < HIDDEN) continue;
      const grow = settings.calm ? 0 : k * cell * 0.08;
      ctx.globalAlpha = flash;
      roundRect(ctx, x * cell + 2 - grow, (y - HIDDEN) * cell + 2 - grow, cell - 4 + grow * 2, cell - 4 + grow * 2, cell * 0.2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return;
  }
  const k = Math.min(1, cas.t / GEMS.fallTime), ease = k * k; // cae acelerando, como con gravedad
  const px = Math.round(cell * view.dpr);
  for (const f of cas.falls) {
    const y = f.from + (f.to - f.from) * ease;
    if (y < HIDDEN - 1) continue;
    ctx.drawImage(gemSprite(f.type, px), f.x * cell, (y - HIDDEN) * cell, cell, cell);
  }
}
