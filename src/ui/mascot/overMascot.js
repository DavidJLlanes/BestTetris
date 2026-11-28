import { $ } from '../../util/dom.js';
import { mountMascot, say, hop } from './bindMascot.js';

const CHEER = ['¡Nuevo récord! ¡Brillas como un prisma!', '¡Récord! Esto hay que contarlo.', '¡Toma ya! Nadie lo había hecho mejor.'];
const KIND = ['¡Buena partida! La siguiente es la buena.', 'Casi, casi. ¿Otra?', 'Cada línea cuenta. ¡A por más!', 'Respira, coloca y rompe. ¡Vamos otra vez!'];
const pick = (list) => list[Math.floor(Math.random() * list.length)];
let host = null;

/** Pris en la pantalla de fin de partida: celebra los récords y anima si no salió. */
export function reactOverMascot(isBest) {
  if (!host) host = mountMascot($('over-pris'));
  host.classList.toggle('cheer', isBest);
  setTimeout(() => { say(host, pick(isBest ? CHEER : KIND)); hop(host); }, 1100);
}
