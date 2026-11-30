import {
  LINE_POINTS, TSPIN_POINTS, MINI_TSPIN_POINTS, COMBO_POINTS, BACK_TO_BACK_MULTIPLIER, CLEAR_NAMES,
} from '../../config/scoring.js';

/**
 * Calcula la puntuación de un bloqueo. Función pura: recibe el estado previo
 * ({ level, combo, b2b }) y devuelve los puntos y el nuevo estado de combo y back-to-back.
 */
export function scoreClear({ lines, tspin, level, combo, b2b }) {
  let base = 0, label = '';
  // Una cascada (Gemas) puede completar 5 filas o más: cuentan como el cuádruple y cada fila extra suma su parte
  const top = LINE_POINTS.length - 1, k = Math.min(lines, top), extra = Math.max(0, lines - top);
  if (tspin === 'full') { base = TSPIN_POINTS[lines] ?? TSPIN_POINTS.at(-1); label = 'GIRO-T'; }
  else if (tspin === 'mini') { base = MINI_TSPIN_POINTS[lines] ?? MINI_TSPIN_POINTS.at(-1); label = 'MINI GIRO-T'; }
  else base = LINE_POINTS[k] + extra * Math.round(LINE_POINTS[top] / top);
  if (lines) label = label ? `${label} ${CLEAR_NAMES[k]}` : CLEAR_NAMES[k];

  if (!lines) {
    return { points: base * level, label, combo: -1, b2b, backToBack: false, comboCount: 0 };
  }
  const difficult = lines >= 4 || !!tspin;
  const backToBack = difficult && b2b;
  const nextCombo = combo + 1;
  const points = Math.round(base * (backToBack ? BACK_TO_BACK_MULTIPLIER : 1) * level)
    + (nextCombo > 0 ? COMBO_POINTS * nextCombo * level : 0);
  return {
    points,
    label: backToBack ? `B2B ${label}` : label,
    combo: nextCombo,
    comboCount: nextCombo,
    b2b: difficult,
    backToBack,
  };
}
