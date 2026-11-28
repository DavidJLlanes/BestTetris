/**
 * Familias de modos del menú principal. Cada modo del registro pertenece a una; un modo nuevo
 * que no esté en ninguna lista cae en «Raros». Cada familia tiene un número par de modos para
 * que la rejilla de dos columnas quede siempre llena, sin huecos.
 */
export const FAMILIES = [
  { id: 'aventura', name: 'Aventura', hint: 'Viaje, retos y puzles', color: '#46e6ff', modes: ['journey', 'daily', 'puzzles', 'tutorial'] },
  { id: 'clasicos', name: 'Clásicos', hint: 'Los de siempre, a fondo', color: '#c07bff', modes: ['marathon', 'sprint', 'ultra', 'master', 'purist', 'zen'] },
  { id: 'raros', name: 'Raros', hint: 'Reglas que lo cambian todo', color: '#ff9d4f', modes: ['dig', 'tide', 'shadow', 'seasons', 'sway', 'chaos', 'powers', 'drift'] },
];

/** Familia de un modo (por su id). */
export const familyOf = (id) => (FAMILIES.find((f) => f.modes.includes(id)) || FAMILIES[FAMILIES.length - 1]).id;
