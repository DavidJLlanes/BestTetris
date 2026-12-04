import { bindPointer } from '../input/bindPointer.js';
import { bindKeys } from '../input/bindKeys.js';
import { bindHub } from '../ui/bindHub.js';
import { bindScreens } from '../ui/bindScreens.js';
import { bindLevel } from '../ui/level/bindLevel.js';
import { bindBar } from '../ui/boost/bindBar.js';
import { bindShop } from '../ui/shop/bindShop.js';
import { bindCity } from '../ui/city/bindCity.js';
import { bindAlbum } from '../ui/album/bindAlbum.js';
import { bindCoach } from '../tutorial/bindCoach.js';

/** Conecta Mosaico: inicio, pantallas de pausa y resultado, dedo, ratón, teclado. */
export function initMosaico() {
  bindHub();
  bindScreens();
  bindLevel();
  bindPointer();
  bindKeys();
  bindBar();
  bindShop();
  bindCity();
  bindAlbum();
  bindCoach();
}
