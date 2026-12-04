/** Catálogo de canciones: una lista por archivo. Para añadir una canción, una entrada en su lista y el MP3 en su carpeta. */
import menu from './menu.js';
import calma from './calma.js';
import flujo from './flujo.js';
import energia from './energia.js';
import intensa from './intensa.js';
import arcade from './arcade.js';
import especiales from './especiales.js';
import fortuna from './fortuna.js';
import mosaico from './mosaico.js';

export const TRACKS = [...menu, ...calma, ...flujo, ...energia, ...intensa, ...arcade, ...especiales, ...fortuna, ...mosaico];
