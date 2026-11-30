import { setupGems } from '../../arcade/gems/setupGems.js';
import { holdGems } from '../../arcade/gems/holdGems.js';
import { tickGems } from '../../arcade/gems/tickGems.js';
import { drawGems } from '../../arcade/gems/drawGems.js';
import { twinPiece } from '../../arcade/gems/twinPiece.js';

/**
 * Gemas a juego (Arcade): si dos piezas del mismo color se tocan, el grupo estalla.
 * Lo de encima cae y puede formar otro grupo: las cadenas multiplican los puntos.
 * Cada poco sube desde abajo una fila de gemas sueltas: hay que juntarlas para que no te ahoguen.
 */
export default {
  id: 'gems',
  order: 22,
  name: 'Gemas a juego',
  description: 'Junta dos piezas del mismo color',
  intro: 'Junta dos piezas del mismo color y estallan · desde abajo suben gemas',
  icon: '◆',
  record: 'score',
  arcade: true,
  rules: {},
  setup: setupGems,
  holdLock: holdGems,
  onTick: tickGems,
  nextPiece: twinPiece,
  drawLayer: drawGems,
  progressLabel: 'Grupos',
  progress: (g) => String(g.stats.gemPops || 0),
};
