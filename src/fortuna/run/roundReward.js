import { ROUND_REWARD, PIECES_PER_COIN, INTEREST_EVERY, INTEREST_MAX } from '../config/balance.js';
import { riskRules } from '../config/risks.js';

/**
 * Monedas por ganar una ronda, desglosadas: recompensa de la ronda, piezas sin usar, intereses por
 * lo que tienes ahorrado y extras de talismanes. coinsNow: monedas antes de cobrar.
 */
export function roundReward(run, { left = 0, coinsNow = run.coins, bonus = 0 } = {}) {
  const base = run.ronda === 2 && riskRules(run.risk).bossNoReward ? 0 : ROUND_REWARD[run.ronda];
  const pieces = Math.floor(left / PIECES_PER_COIN);
  const interest = Math.min(run.interestMax ?? INTEREST_MAX, Math.floor(Math.max(0, coinsNow) / INTEREST_EVERY));
  const rows = [['Recompensa de la ronda', base], ['Piezas sin usar', pieces], ['Intereses', interest]];
  if (bonus) rows.push(['Talismanes', bonus]);
  return { rows: rows.filter(([, v], i) => i === 0 || v > 0), total: base + pieces + interest + bonus };
}
