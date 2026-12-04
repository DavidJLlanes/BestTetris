import { $ } from '../../../util/dom.js';
import { menuChord } from '../../../audio/index.js';
import { startMosaico } from '../../flow/startMosaico.js';
import { levelState } from './levelState.js';

/** Botón Jugar de la ficha de nivel. */
export function bindLevel() {
  $('ml-go').addEventListener('click', () => { menuChord(); startMosaico(levelState.kind, levelState.n); });
}
