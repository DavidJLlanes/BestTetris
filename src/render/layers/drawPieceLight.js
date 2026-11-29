import { HIDDEN } from '../../config/board.js';
import { SHAPES } from '../../config/shapes.js';
import { COLORS } from '../../config/colors.js';
import { ROTATIONS } from '../../core/pieces/rotations.js';
import { fx } from '../../effects/state.js';
import { decor } from '../../decor/state.js';
import { view } from '../view.js';
import { motion } from '../motion/state.js';

/** Mancha de luz aditiva: el color de la pieza que se apaga hacia fuera. */
function glow(ctx, x, y, r, color, alpha) {
  const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, color); gr.addColorStop(1, '#000');
  ctx.globalAlpha = alpha; ctx.fillStyle = gr;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/**
 * Iluminación de las piezas: la pieza en juego tiñe de su color a las vecinas, proyecta una sombra
 * suave y, al fijarse, suelta un destello de luz que se apaga. Se salta con calidad baja o «Reducir efectos».
 */
export function drawPieceLight(ctx, g, settings) {
  if (settings.calm || decor.quality === 'low') return;
  const cell = view.cell, prev = ctx.globalCompositeOperation;
  const p = g.cur;
  if (p && !g.over) {
    const size = SHAPES[p.type].length, ox = motion.x * cell, oy = (motion.y - HIDDEN) * cell;
    // Sombra suave, un poco abajo a la derecha, como si la luz viniera de arriba
    if (!motion.angle) {
      ctx.globalAlpha = 0.26; ctx.fillStyle = '#000';
      const s = cell * 0.12;
      for (const [x, y] of ROTATIONS[p.type][p.rot]) if (oy + y * cell > -cell) ctx.fillRect(ox + x * cell + s * 0.6, oy + y * cell + s, cell, cell);
    }
    ctx.globalCompositeOperation = 'lighter';
    glow(ctx, ox + size / 2 * cell, oy + size / 2 * cell, cell * 2.8, COLORS[p.type][0], 0.18);
  }
  const L = fx.lockLight;
  if (L) { ctx.globalCompositeOperation = 'lighter'; glow(ctx, L.x * cell, L.y * cell, cell * 3.6, L.color, 0.34 * (L.t / L.life) ** 1.5); }
  ctx.globalCompositeOperation = prev; ctx.globalAlpha = 1;
}
