/** Frase corta para cada racha de limpiezas seguidas (el número es el combo mínimo). */
export const COMBO_PHRASES = [
  [10, '¡Legendario!'],
  [7, '¡En llamas!'],
  [5, '¡Imparable!'],
  [3, '¡Encadenado!'],
  [1, '¡Bien!'],
];

export const comboPhrase = (n) => (COMBO_PHRASES.find(([min]) => n >= min) || [0, ''])[1];
