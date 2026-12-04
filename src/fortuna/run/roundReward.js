import { ROUND_REWARD, PIECES_PER_COIN, INTEREST_EVERY, INTEREST_MAX } from '../config/balance.js';
import { riskRules } from '../config/risks.js';
import { countOf } from '../talismans/passive.js';
import { PEGATINAS } from '../config/pegatinas.js';

/**
 * Monedas por ganar una ronda, desglosadas: recompensa de la ronda, piezas sin usar, intereses por
 * lo que tienes ahorrado y extras de talismanes. coinsNow: monedas antes de cobrar.
 */
export function roundReward(run, { left = 0, coinsNow = run.coins, bonus = 0, contract = 0 } = {}) {
  const risk = riskRules(run.risk);
  const base = run.ronda === 2 && risk.bossNoReward ? 0 : Math.max(0, ROUND_REWARD[run.ronda] + risk.rewardDelta);
  const pieces = Math.floor(left / PIECES_PER_COIN);
  const every = countOf(run, 'tesorero') ? 3 : INTEREST_EVERY;
  const cap = (run.interestMax ?? INTEREST_MAX) + 2 * countOf(run, 'banquero');
  const interest = Math.min(cap, Math.floor(Math.max(0, coinsNow) / every));
  const rows = [['Recompensa de la ronda', base], ['Piezas sin usar', pieces], ['Intereses', interest]];
  if (bonus) rows.push(['Talismanes', bonus]);
  if (contract) rows.push(['Contrato cumplido', contract]);
  const rent = -PEGATINAS.alquiler.fee * run.talismans.filter((t) => t.stk === 'alquiler' && !t.dead).length;
  if (rent) rows.push(['Alquiler de talismanes', rent]);
  return { rows: rows.filter(([, v], i) => i === 0 || v !== 0), total: base + pieces + interest + bonus + contract + rent };
}
