/**
 * Ayuda que el simulador puede dar a un nivel demasiado atascado. Cada grado suma: 1 bandeja más
 * generosa; 2 bandeja en la que cabe todo; 3 menos bloques de salida; 4 menos piedra y bombas más
 * lentas; 5 tablero de salida casi vacío.
 */
export function applyEase(ease, { mercy, presetCells, stones }) {
  return {
    mercy: Math.min(3, mercy + (ease >= 1) + (ease >= 2) * 2),
    presetCells: Math.round(presetCells * (ease >= 5 ? 0.25 : ease >= 3 ? 0.6 : 1)),
    stones: Math.round(stones * (ease >= 4 ? 0.5 : 1)),
    bombTime: ease >= 4 ? 5 + (ease - 4) * 5 : 0,
  };
}
