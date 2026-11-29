import { HIDDEN } from '../../config/board.js';
import { SHAPES } from '../../config/shapes.js';
import { COLORS } from '../../config/colors.js';
import { ROTATIONS } from '../../core/pieces/rotations.js';
import { fx } from '../../effects/state.js';
import { decor } from '../../decor/state.js';
import { view } from '../view.js';
import { motion } from '../motion/state.js';
import { lightSprite } from '../sprites/lightSprite.js';

/** Dibuja la mancha de luz ya pintada, centrada y con su intensidad. Mezcla normal: igual en todos los navegadores. */
function light(ctx, x, y, r, color, alpha) {
  ctx.globalAlpha = alpha;
  ctx.drawImage(lightSprite(color), x - r, y - r, r * 2, r * 2);
}

/**
 * Iluminación de las piezas: la pieza en juego tiñe de su color a las vecinas, proyecta una sombra
 * suave y, al fijarse, suelta un golpe de luz que se apaga. Solo drawImage, fillRect y globalAlpha
 * (nada de filtros ni modos de mezcla, que Safari pinta distinto). Se salta con calidad baja o «Reducir efectos».
 */
export function drawPieceLight(ctx, g, settings) {
  if (settings.calm || decor.quality === 'low') return;
  const cell = view.cell, p = g.cur;
  if (p && !g.over) {
    const size = SHAPES[p.type].length, ox = motion.x * cell, oy = (motion.y - HIDDEN) * cell;
    if (!motion.angle) { // sombra suave abajo a la derecha, como si la luz viniera de arriba
      ctx.globalAlpha = 0.22; ctx.fillStyle = '#000';
      const s = cell * 0.12;
      for (const [x, y] of ROTATIONS[p.type][p.rot]) if (oy + y * cell > -cell) ctx.fillRect(ox + x * cell + s * 0.6, oy + y * cell + s, cell, cell);
    }
    light(ctx, ox + (size / 2) * cell, oy + (size / 2) * cell, cell * 3, COLORS[p.type][0], 0.3);
  }
  const L = fx.lockLight;
  if (L) light(ctx, L.x * cell, L.y * cell, cell * 3.8, L.color, 0.45 * (L.t / L.life) ** 1.5);
  ctx.globalAlpha = 1;
}
