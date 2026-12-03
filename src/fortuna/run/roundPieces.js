import { ROUND_PIECES } from '../config/balance.js';
import { GUARDIANS } from '../config/guardians.js';
import { riskRules } from '../config/risks.js';

/** Piezas que tienes en una ronda: las de serie, menos las del riesgo y la bolsa, o las del guardián. */
export function roundPieces(run, guardianId = null) {
  const g = guardianId && GUARDIANS[guardianId];
  const base = g && g.pieces ? g.pieces : ROUND_PIECES;
  return Math.max(8, base + riskRules(run.risk).piecesDelta + (run.piecesDelta || 0));
}
