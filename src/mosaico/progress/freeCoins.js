import { COINS } from '../config/economy.js';

/** Monedas por una partida libre, según los puntos y con tope. */
export const freeCoins = (score) => Math.min(COINS.freeMax, Math.floor(score / COINS.freePer));
