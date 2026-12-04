import { app } from '../../app/state.js';
import { mz } from './state.js';

const SCREENS = new Set(['mosaico', 'mpause', 'mover']);

/** ¿Está en pantalla Mosaico? (el bucle principal le cede el fotograma) */
export const mosaicoActive = () => SCREENS.has(app.screen) && !!mz.game;
