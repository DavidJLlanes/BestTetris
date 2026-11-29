import { HIDDEN } from '../../config/board.js';
import { view } from '../../render/view.js';
import { INVASION } from './config.js';
import { invaderPos } from './invaderPos.js';
import { droneSprite } from './droneSprite.js';
import { drawOrb } from '../render/drawOrb.js';
import { FONT } from '../../config/font.js';

/** La flota (con su aleteo a dos fotogramas), los rayos que suben y las bombas que caen. */
export function drawInvasion(ctx, g, now, settings = {}) {
  const c = g.custom, f = c.fleet, cell = view.cell;
  if (!f) return;
  const px = Math.round(INVASION.size * cell * view.dpr), frame = Math.floor(f.t * 2.2) % 2;
  for (const d of f.drones) {
    if (!d.alive) continue;
    const p = invaderPos(f, d), sprite = droneSprite(d.kind, frame, px), s = sprite.width / view.dpr;
    const bob = settings.calm ? 0 : Math.sin(now / 260 + d.c * 0.9) * cell * 0.04;
    ctx.drawImage(sprite, p.x * cell - s / 2, (p.y - HIDDEN) * cell - s / 2 + bob, s, s);
  }
  for (const s of c.shots) {
    const x = s.x * cell, y = (s.y - HIDDEN) * cell, len = cell * 1.1;
    const grad = ctx.createLinearGradient(0, y, 0, y + len);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, 'rgba(70,230,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - cell * 0.06, y, cell * 0.12, len);
    drawOrb(ctx, s.x, s.y, 0.12, '#46e6ff', 0.9);
  }
  for (const b of c.bombs) {
    const pulse = 0.5 + 0.5 * Math.sin(now / 70 + b.x);
    drawOrb(ctx, b.x, b.y, 0.16 + pulse * 0.04, '#ff3355', 1);
  }
  if (c.pause > 0 && !g.over) { // rótulo de oleada nueva
    ctx.globalAlpha = Math.min(1, c.pause * 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(cell * 0.7)}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(`OLEADA ${c.wave + 1}`, cell * 5, cell * 6);
    ctx.globalAlpha = 1;
  }
}
