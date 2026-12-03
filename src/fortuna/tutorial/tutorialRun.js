import { newRun } from '../run/newRun.js';

/** Carta de oro que se entrega en el paso de las mejoras (se añade a la bolsa de práctica). */
export const GOLD_CARD = { u: 900, t: 'O', mod: 'oro' };

/**
 * Partida de práctica del tutorial: bolsa clásica, Rubí puesto y monedas para probar la tienda.
 * No se guarda (ver fortunaStore.setSandbox) ni da logros.
 */
export function tutorialRun() {
  const run = newRun({ bolsaId: 'clasica', risk: 1, seed: 7 });
  run.tutorial = true;
  run.talismans = [{ id: 'rubi', v: 0 }];
  run.deck.push({ ...GOLD_CARD });
  run.coins = 4;
  return run;
}
