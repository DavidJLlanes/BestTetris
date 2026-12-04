import { formatNumber } from '../../util/formatNumber.js';

/**
 * Contratos: un encargo para cada ronda que, si lo cumples y ganas la ronda, paga monedas extra.
 * met(s) mira el resumen de la ronda (contratos/roundSummary); end: solo se sabe al acabar.
 */
export const CONTRATOS = [
  { id: 'dobles', reward: 4, text: () => 'Haz 3 dobles', short: () => '3 dobles', met: (s) => (s.kinds.doble || 0) >= 3 },
  { id: 'triple', reward: 3, text: () => 'Haz un triple', short: () => '1 triple', met: (s) => (s.kinds.triple || 0) >= 1 },
  { id: 'cuadruple', reward: 5, text: () => 'Haz un cuádruple', short: () => '1 cuádruple', met: (s) => (s.kinds.cuadruple || 0) >= 1 },
  { id: 'limpio', reward: 3, end: true, text: () => 'Gana la ronda sin descartar', short: () => 'Sin descartar', met: (s) => s.discarded === 0 },
  { id: 'sobra', reward: 4, end: true, text: () => 'Gana con 4 piezas de sobra o más', short: () => '4 de sobra', met: (s) => s.left >= 4 },
  { id: 'golpe', reward: 4, text: (t) => `Haz una jugada de ${formatNumber(golpe(t))} puntos`, short: (t) => `Jugada de ${formatNumber(golpe(t))}`, met: (s) => s.bestPlay >= golpe(s.target) },
  { id: 'lineas', reward: 3, text: () => 'Limpia 12 líneas', short: () => '12 líneas', met: (s) => s.lines >= 12 },
  { id: 'jugadas', reward: 3, text: () => 'Haz 7 jugadas', short: () => '7 jugadas', met: (s) => s.plays >= 7 },
  { id: 'escalera', reward: 4, text: () => 'Haz una escalera de 3 jugadas seguidas', short: () => 'Escalera de 3', met: (s) => s.maxStreak >= 2 },
  { id: 'color', reward: 4, text: () => 'Haz una línea de color', short: () => 'Línea de color', met: (s) => s.colors >= 1 },
];

/** La jugada que pide el contrato «golpe»: el 40 % del objetivo, redondeado. */
function golpe(target) { return Math.max(100, Math.round((target * 0.4) / 100) * 100); }

export const contratoById = (id) => CONTRATOS.find((k) => k.id === id);
