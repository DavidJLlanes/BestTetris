import { LINE_PLAYS, EXTRA_PLAYS } from '../config/plays.js';

/** Nombre de la jugada, por ejemplo «Cuádruple de color · Giro final · Escalera ×3». */
export function describePlay(play) {
  let name = LINE_PLAYS[play.kind].name;
  if (play.color) name += ` ${EXTRA_PLAYS.color.short}`;
  const tail = [];
  if (play.spin) tail.push(EXTRA_PLAYS.giro.short);
  if (play.streak > 0) tail.push(`${EXTRA_PLAYS.escalera.short} ×${play.streak}`);
  if (play.clean) tail.push(EXTRA_PLAYS.limpio.short);
  return [name, ...tail].join(' · ');
}
