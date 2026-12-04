import { getMosaico } from '../store/mosaicoStore.js';
import { tut } from './tutorialState.js';

/** ¿Toca tutorial? En la primera partida (libre o el nivel 1) o si se pidió repetirlo. */
export function needsTutorial(kind, n) {
  if (kind === 'daily' || (kind === 'level' && n !== 1)) return false;
  return tut.again || !getMosaico().tutorial;
}
