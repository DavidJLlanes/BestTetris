import { hasPerk } from '../../sync/hasPerk.js';

/** Los desafíos se abren al llegar a la sala 5 en una partida normal. */
export const CHALLENGES_AT = 5;
export const challengesOpen = (meta) => (meta.bestSala || 0) >= CHALLENGES_AT || hasPerk('todosLosModos');
