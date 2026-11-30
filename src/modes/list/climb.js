import { setupClimb } from '../../arcade/climb/setupClimb.js';
import { tickClimb } from '../../arcade/climb/tickClimb.js';
import { clearClimb } from '../../arcade/climb/clearClimb.js';
import { drawClimb } from '../../arcade/climb/drawClimb.js';

/**
 * Plataformas (Arcade): un héroe salta sobre lo que construyes para llegar a una estrella fija
 * en el cielo. Puede subir dos filas de un salto. Las líneas que haces le quitan el suelo, y si la
 * estrella se apaga antes de que llegue, sube una fila de roca.
 */
export default {
  id: 'climb',
  order: 25,
  name: 'Plataformas',
  description: 'Hazle escaleras hasta la estrella',
  intro: 'Construye escalones hasta la estrella · salta dos filas',
  icon: '★',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupClimb,
  onTick: tickClimb,
  resolveClear: clearClimb,
  drawLayer: drawClimb,
  progressLabel: 'Estrellas',
  progress: (g) => String(g.stats.stars || 0),
};
