/**
 * Ediciones de talismán: una versión especial que suma su propio efecto, se active o no el
 * talismán. La Negativa no ocupa hueco. odds: probabilidad de salir en la tienda o en un sobre.
 */
export const EDICIONES = {
  brillante: { name: 'Brillante', desc: '+50 puntos', effect: { pts: 50 }, odds: 0.06, price: 2, color: '#bff3ff' },
  holo: { name: 'Holográfica', desc: '+10 mult', effect: { mult: 10 }, odds: 0.04, price: 3, color: '#ff8bf0' },
  policroma: { name: 'Polícroma', desc: '×1,5 mult', effect: { x: 1.5 }, odds: 0.02, price: 5, color: '#ffd34f' },
  negativa: { name: 'Negativa', desc: 'No ocupa hueco', effect: null, odds: 0.012, price: 5, color: '#c9c3ff' },
};
export const EDICION_IDS = Object.keys(EDICIONES);
