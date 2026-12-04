import { boosterById } from '../config/boosters.js';
import { boostReady } from './boostReady.js';

const SAVERS = ['hammer', 'rocket', 'blast', 'shuffle', 'wild', 'undo'];

/**
 * Antes de cada jugada, le dice a la partida con qué puede salir el jugador si se queda sin sitio
 * o sin piezas, y si hay que guardar la jugada para poder deshacerla.
 */
export function setRescue(game, kind) {
  game.undoable = boostReady(boosterById('undo'));
  game.rescue = SAVERS.some((id) => boostReady(boosterById(id)));
  game.rescueMore = kind === 'level' && boostReady(boosterById('more'));
}
