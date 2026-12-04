/**
 * Tipos de objetivo de un nivel: cómo se cuenta lo conseguido y cómo se nombra.
 * Cada objetivo del nivel es { kind, need }.
 */
export const GOAL_KINDS = {
  score: { label: 'Puntos', value: (g) => g.score, text: (n) => `Consigue ${n.toLocaleString('es-ES')} puntos` },
  lines: { label: 'Líneas', value: (g) => g.lines, text: (n) => `Limpia ${n} ${n === 1 ? 'línea' : 'filas o columnas'}` },
  combo: { label: 'Combo', value: (g) => g.bestCombo, text: (n) => `Encadena un combo de ×${n}` },
  multi: { label: 'Dobles', value: (g) => g.multis || 0, text: (n) => `Limpia 2 o más líneas a la vez ${n} ${n === 1 ? 'vez' : 'veces'}` },
};
