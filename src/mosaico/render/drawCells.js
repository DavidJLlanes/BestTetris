import { drawGem } from './drawGem.js';
import { fx } from '../fx/state.js';
import { FX_TIME } from '../fx/updateFx.js';
import { tileSprite } from './tileSprite.js';

/** Bloques del tablero: los recién puestos rebotan y los limpiados se encogen girando. */
export function drawCells(ctx, dpr, game, layout, dim = 0) {
  const { size, cell, board } = layout;
  for (let i = 0; i < game.grid.length; i++) {
    const c = game.grid[i];
    if (!c) continue;
    const x = board.x + (i % size) * cell, y = board.y + Math.floor(i / size) * cell;
    const pt = fx.pops.get(i);
    const scale = pt === undefined ? 1 : 1 + Math.sin((pt / FX_TIME.POP) * Math.PI) * 0.12;
    drawGem(ctx, dpr, dim > 0 && ((i * 7) % 10) / 10 < dim ? 'X' : c, x, y, cell, scale);
  }
  for (const v of fx.vanish) {
    const k = Math.max(0, (v.t - v.delay) / FX_TIME.VANISH);
    const x = board.x + (v.i % size) * cell, y = board.y + Math.floor(v.i / size) * cell;
    if (k <= 0) { drawGem(ctx, dpr, v.color, x, y, cell); continue; }
    ctx.save();
    ctx.translate(x + cell / 2, y + cell / 2); ctx.rotate(k * 0.9);
    drawGem(ctx, dpr, v.color, -cell / 2, -cell / 2, cell, 1 + k * 0.25 - k * k * 1.25, 1 - k);
    if (v.tile && v.tile.k === 'gem') { const g = 1 + k * 1.2; ctx.globalAlpha = 1 - k; ctx.drawImage(tileSprite('gem', 0, Math.max(4, Math.round(cell * dpr))), -cell * g / 2, -cell * g / 2 - k * cell, cell * g, cell * g); ctx.globalAlpha = 1; }
    if (k < 0.35) { ctx.globalAlpha = (0.35 - k) * 2.4; ctx.fillStyle = '#fff'; ctx.fillRect(-cell / 2, -cell / 2, cell, cell); ctx.globalAlpha = 1; }
    ctx.restore();
  }
}
