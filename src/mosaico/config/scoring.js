/** Puntuación de Mosaico. */
export const SCORE = {
  perCell: 1,                                   // cada bloque colocado
  lines: [0, 100, 300, 600, 1000, 1500, 2100],  // filas y columnas limpiadas a la vez (más allá, +700 cada una)
  comboStep: 0.5,                               // cada combo seguido suma ×0,5 al multiplicador
  comboGrace: 3,                                // el combo se pierde tras 3 piezas seguidas sin limpiar
  perfect: 2000,                                // tablero vacío
};
