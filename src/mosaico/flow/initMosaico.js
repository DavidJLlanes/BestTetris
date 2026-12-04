import { bindPointer } from '../input/bindPointer.js';
import { bindKeys } from '../input/bindKeys.js';
import { bindHub } from '../ui/bindHub.js';
import { bindScreens } from '../ui/bindScreens.js';
import { bindLevel } from '../ui/level/bindLevel.js';

/** Conecta Mosaico: inicio, pantallas de pausa y resultado, dedo, ratón, teclado. */
export function initMosaico() {
  bindHub();
  bindScreens();
  bindLevel();
  bindPointer();
  bindKeys();
}
