/**
 * Niveles de riesgo: cada uno suma su regla a las de los anteriores. Se abren ganando una
 * partida con el riesgo anterior.
 */
export const RISKS = [
  { n: 1, name: 'Riesgo 1', rule: 'La partida normal' },
  { n: 2, name: 'Riesgo 2', rule: 'Los guardianes no dan monedas de recompensa' },
  { n: 3, name: 'Riesgo 3', rule: 'Los objetivos suben un 25 %' },
  { n: 4, name: 'Riesgo 4', rule: '3 piezas menos en cada ronda' },
  { n: 5, name: 'Riesgo 5', rule: 'Las piezas caen más rápido y los talismanes cuestan 1 más' },
];

/** Reglas efectivas para un riesgo (acumuladas). */
export function riskRules(n) {
  return {
    bossNoReward: n >= 2,
    targetMult: n >= 3 ? 1.25 : 1,
    piecesDelta: n >= 4 ? -3 : 0,
    gravity: n >= 5 ? 0.7 : 1,
    priceDelta: n >= 5 ? 1 : 0,
  };
}
