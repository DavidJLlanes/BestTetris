/**
 * Desbloqueo progresivo de los modos Arcade: Rompemuros está abierto desde el principio y
 * cada uno de los demás se abre con una marca en el anterior.
 */
export const UNLOCK_RULES = {
  invasion: { after: 'breaker', score: 3000 },
  gems: { after: 'invasion', score: 3000 },
  snake: { after: 'gems', score: 3000 },
  maze: { after: 'snake', score: 3000 },
  climb: { after: 'maze', score: 3000 },
  meteor: { after: 'climb', score: 3000 },
  pinball: { after: 'meteor', score: 3000 },
  frog: { after: 'pinball', score: 3000 },
};
