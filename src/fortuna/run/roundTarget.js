import { BASE_TARGETS, ROUND_FACTOR, ENDLESS_GROWTH } from '../config/balance.js';
import { riskRules } from '../config/risks.js';
import { GUARDIANS } from '../config/guardians.js';

/** Puntos de la sala para la primera ronda (las salas sin fin crecen sin tope). */
function salaBase(sala) {
  if (sala <= BASE_TARGETS.length) return BASE_TARGETS[sala - 1];
  return BASE_TARGETS.at(-1) * ENDLESS_GROWTH ** (sala - BASE_TARGETS.length);
}

/** Redondea a una cifra bonita: 1.500, 12.000, 85.000… */
const nice = (v) => { const p = 10 ** Math.max(1, Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; };

/** Puntos que pide una ronda (ronda 0, 1 o 2 = guardián) de una sala con el riesgo de la partida. */
export function roundTarget(run, sala = run.sala, ronda = run.ronda) {
  const g = ronda === 2 && run.bosses && GUARDIANS[run.bosses[sala]];
  return nice(salaBase(sala) * ROUND_FACTOR[ronda] * riskRules(run.risk).targetMult * (run.targetMult || 1) * ((g && g.targetMult) || 1) * (ronda === 2 ? riskRules(run.risk).bossMult : 1) * (run.curse && run.curse.sala === sala ? run.curse.x : 1));
}
