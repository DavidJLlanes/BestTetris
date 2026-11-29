import { setupGems } from '../../arcade/gems/setupGems.js';
import { holdGems } from '../../arcade/gems/holdGems.js';
import { tickCascade } from '../../arcade/gems/tickCascade.js';
import { drawCascade } from '../../arcade/gems/drawCascade.js';
import { twinPiece } from '../../arcade/gems/twinPiece.js';

/**
 * Gemas a juego (Arcade): si dos piezas del mismo color se tocan, el grupo estalla.
 * Lo de encima cae y puede formar otro grupo: las cadenas multiplican los puntos.
 */
export default {
  id: 'gems',
  order: 22,
  name: 'Gemas a juego',
  description: 'Junta dos piezas del mismo color',
  intro: 'Junta dos piezas del mismo color y estallan',
  icon: '◆',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupGems,
  holdLock: holdGems,
  onTick: tickCascade,
  nextPiece: twinPiece,
  drawLayer: drawCascade,
  progressLabel: 'Grupos',
  progress: (g) => String(g.stats.gemPops || 0),
};
