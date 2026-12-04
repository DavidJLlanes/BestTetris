/**
 * Familias de modos del menú principal. Cada modo del registro pertenece a una; un modo nuevo
 * que no esté en ninguna lista cae en «Raros». Cada familia tiene un número par de modos para
 * que la rejilla de dos columnas quede siempre llena, sin huecos (si es impar, la primera tarjeta
 * se pone a lo ancho).
 */
export const FAMILIES = [
  { id: 'aventura', name: 'Aventura', hint: 'Viaje, Fortuna, Mosaico y retos', color: '#46e6ff', modes: ['journey', 'fortuna', 'mosaico', 'daily', 'puzzles', 'tutorial'], wide: ['journey', 'tutorial'] },
  { id: 'clasicos', name: 'Clásicos', hint: 'Los de siempre, a fondo', color: '#c07bff', modes: ['marathon', 'sprint', 'ultra', 'master', 'purist', 'zen'] },
  { id: 'raros', name: 'Raros', hint: 'Reglas que lo cambian todo', color: '#ff9d4f', modes: ['dig', 'tide', 'shadow', 'seasons', 'sway', 'chaos', 'powers', 'drift'] },
  // Arcade: bloques mezclados con géneros de recreativa. Con número impar, la primera tarjeta ocupa las dos columnas
  { id: 'arcade', name: 'Arcade', hint: 'Recreativa con bloques', color: '#ff3fd2', icon: 'joystick', modes: ['breaker', 'invasion', 'gems', 'snake', 'maze', 'climb', 'meteor', 'pinball', 'frog'] },
];

/** Familia de un modo (por su id). Un modo que no esté en ninguna lista va a «Raros». */
export const familyOf = (id) => (FAMILIES.find((f) => f.modes.includes(id)) || FAMILIES.find((f) => f.id === 'raros')).id;
