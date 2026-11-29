/**
 * Desbloqueo progresivo de los modos Arcade: Rompemuros está abierto desde el principio y
 * cada uno de los demás se abre con una marca en el anterior.
 */
export const UNLOCK_RULES = {
  invasion: { after: 'breaker', score: 3000 },
  gems: { after: 'invasion', score: 3000 },
};
