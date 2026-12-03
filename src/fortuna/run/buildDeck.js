import { PIECE_TYPES } from '../config/pieces.js';

/**
 * Cartas de la bolsa a partir de una bolsa inicial: { u (id único), t (pieza), mod (mejora o null) }.
 * Las mejoras y sellos iniciales se ponen en la primera copia de su pieza que no tenga ya uno.
 */
export function buildDeck(bolsa) {
  const deck = [];
  let u = 1;
  for (const t of PIECE_TYPES) for (let i = 0; i < (bolsa.counts[t] || 0); i++) deck.push({ u: u++, t, mod: null });
  for (const [t, mod] of bolsa.mods || []) {
    const card = deck.find((c) => c.t === t && !c.mod);
    if (card) card.mod = mod;
  }
  for (const [t, seal] of bolsa.seals || []) {
    const card = deck.find((c) => c.t === t && !c.seal);
    if (card) card.seal = seal;
  }
  return deck;
}
