import { drawRiseBar } from '../shared/drawRiseBar.js';
import { drawCascade } from './drawCascade.js';

/** Capa de Gemas a juego: la cuenta atrás de la próxima fila y la cascada. */
export function drawGems(ctx, g, now, settings = {}) {
  drawRiseBar(ctx, g, '#ffd34f', now, settings.calm);
  drawCascade(ctx, g, now, settings);
}
