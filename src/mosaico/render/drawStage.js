import { fx } from '../fx/state.js';
import { drawFrame } from './drawFrame.js';
import { drawCells } from './drawCells.js';
import { drawBands } from './drawBands.js';
import { drawTiles } from './drawTiles.js';
import { drawPreview } from './drawPreview.js';
import { drawTray } from './drawTray.js';
import { drawShelf } from './drawShelf.js';
import { drawDragged } from './drawDragged.js';
import { drawParticles } from './drawParticles.js';
import { drawTexts } from './drawTexts.js';
import { drawAim } from './drawAim.js';
import { drawHint } from './drawHint.js';

/** Un fotograma de Mosaico: tablero (con su temblor), avance de la jugada, bandeja, pieza en la mano y efectos. */
export function drawStage(ctx, dpr, mz, t) {
  const { game, layout, drag, cursor } = mz;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, layout.w, layout.h);
  if (!game) return;
  const sh = fx.shake * fx.shake * layout.cell * 0.12;
  ctx.save();
  if (sh > 0.2) ctx.translate((Math.random() - 0.5) * sh, (Math.random() - 0.5) * sh);
  drawFrame(ctx, layout, dpr, fx.glow, t);
  drawCells(ctx, dpr, game, layout, mz.overAt && !game.won ? Math.min(1, (t - mz.overAt) / 0.9) : 0);
  drawTiles(ctx, dpr, game, layout, t);
  drawBands(ctx, layout);
  const hand = drag ? { piece: drag.piece, target: drag.target } : cursor.on && game.tray[cursor.slot] ? { piece: game.tray[cursor.slot], target: cursor.target } : null;
  if (hand && !game.over && !mz.aim) drawPreview(ctx, dpr, game, layout, hand.piece, hand.target, t);
  ctx.restore();
  drawShelf(ctx, layout);
  drawTray(ctx, dpr, game, layout, drag, cursor);
  drawAim(ctx, game, layout, mz.aim, t);
  drawHint(ctx, dpr, game, layout, drag);
  drawDragged(ctx, dpr, layout, drag);
  drawParticles(ctx);
  drawTexts(ctx);
}
