import { getMeta } from '../../fortuna/run/fortunaStore.js';

/**
 * Fortuna: partida por rondas con objetivo de puntos, jugadas que multiplican, talismanes, tu
 * propia bolsa de piezas y guardianes. La tarjeta del menú abre su inicio (src/fortuna); cada
 * ronda es una partida creada con makeRoundMode.
 */
export default {
  id: 'fortuna',
  order: 1.6,
  name: 'Fortuna',
  description: 'Rondas, talismanes y combos',
  icon: '✺',
  record: 'score',
  noRecord: true,
  opensHub: true,
  bestLabel: () => { const m = getMeta(); return m.bestSala ? `Sala ${m.bestSala}` : '—'; },
  rules: {},
};
