import { formatNumber } from '../../util/formatNumber.js';

/**
 * Marcador de Fortuna en las casillas de siempre: objetivo con su barra, piezas que quedan,
 * monedas y sala. labels cambia los títulos; values da cada cifra.
 */
export const roundHud = {
  labels: { score: 'Puntos', level: 'Objetivo', lines: 'Piezas', time: 'Monedas', best: 'Sala' },
  level: (g) => formatNumber(g.custom.target),
  fill: (g) => Math.min(1, g.score / g.custom.target),
  time: (g) => String(g.custom.run.coins + g.custom.coins),
  best: (g) => `${g.custom.run.sala} · ${g.custom.run.ronda + 1}/3`,
};
